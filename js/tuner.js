(() => {
      const STORAGE_KEY = 'tuningnow_kits_state_v2';

      const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

      const FILTER_PROFILES = {
        low:      { label: 'Graves', minHz: 35,  maxHz: 190,  hp: 30,  lp: 210  },
        standard: { label: 'Padrão', minHz: 55,  maxHz: 440,  hp: 50,  lp: 470  },
        high:     { label: 'Agudos', minHz: 140, maxHz: 850,  hp: 130, lp: 900  },
        full:     { label: 'Livre',  minHz: 30,  maxHz: 1100, hp: 28,  lp: 1200 }
      };

      // Smart defaults by drum type
      const TYPE_DEFAULTS = {
        Caixa: { inch: 14, lugs: 10, batterHz: 246.9, resonantHz: 329.6, filter: 'high' },
        Tom:   { inch: 10, lugs: 6,  batterHz: 175.0, resonantHz: 196.0, filter: 'standard' },
        Surdo: { inch: 14, lugs: 8,  batterHz: 103.8, resonantHz: 116.5, filter: 'low' },
        Bumbo: { inch: 22, lugs: 10, batterHz: 55.0,  resonantHz: 61.7,  filter: 'low' }
      };

      function uid() {
        return 'id_' + Math.random().toString(36).slice(2, 9);
      }

      function createDefaultState() {
        const defaultKitId = 'kit_default';
        return {
          mode: 'preset', // 'livre' | 'preset'
          livreAutoNote: true,
          livreManualTargetHz: 146.8,
          autoFilterByDrum: true,
          activeKitId: defaultKitId,
          activeDrumId: 'drum_sn',
          activeHead: 'batter', // 'batter' (Top) | 'resonant' (Bot)
          kits: [
            {
              id: defaultKitId,
              name: 'Kit Padrão',
              drums: [
                { id: 'drum_sn', type: 'Caixa', inch: 14, lugs: 10, batterHz: 246.9, resonantHz: 329.6 },
                { id: 'drum_10', type: 'Tom',   inch: 10, lugs: 6,  batterHz: 175.0, resonantHz: 196.0 },
                { id: 'drum_12', type: 'Tom',   inch: 12, lugs: 6,  batterHz: 138.6, resonantHz: 155.6 },
                { id: 'drum_14', type: 'Surdo', inch: 14, lugs: 8,  batterHz: 103.8, resonantHz: 116.5 },
                { id: 'drum_16', type: 'Surdo', inch: 16, lugs: 8,  batterHz: 82.4,  resonantHz: 92.5  },
                { id: 'drum_bd', type: 'Bumbo', inch: 22, lugs: 10, batterHz: 55.0,  resonantHz: 61.7  }
              ]
            }
          ]
        };
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.kits) && parsed.kits.length > 0) {
              if (typeof parsed.autoFilterByDrum !== 'boolean') parsed.autoFilterByDrum = true;
              return parsed;
            }
          }
        } catch (_) {}
        return createDefaultState();
      }

      let state = loadState();

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) {}
      }

      // Runtime Audio & UI state
      let currentFilter = 'standard';
      let fineMode = false;
      let holdMode = true;
      let gateDb = -42;

      let audioCtx = null;
      let mediaStream = null;
      let sourceNode = null;
      let hpFilter = null;
      let lpFilter = null;
      let analyser = null;
      let isListening = false;
      let rafId = null;
      let wakeLock = null;
      let freqDataBuffer = null;

      let lastCapturedHz = null;
      let lastCaptureTime = 0;
      let isCalibrating = false;
      let calibrationSamples = [];

      // Kit Modal Draft State
      let editingKitId = null;
      let draftDrums = [];

      // DOM References
      const statusDot = document.getElementById('statusDot');
      const btnMic = document.getElementById('btnMic');
      const btnMicText = document.getElementById('btnMicText');
      const btnModeLivre = document.getElementById('btnModeLivre');
      const btnModePreset = document.getElementById('btnModePreset');

      const presetPanel = document.getElementById('presetPanel');
      const kitSelect = document.getElementById('kitSelect');
      const btnNewKit = document.getElementById('btnNewKit');
      const btnEditKit = document.getElementById('btnEditKit');
      const btnQuickEditKit = document.getElementById('btnQuickEditKit');
      const drumsStrip = document.getElementById('drumsStrip');
      const emptyKitBox = document.getElementById('emptyKitBox');
      const btnAddFirstDrum = document.getElementById('btnAddFirstDrum');
      const activeDrumControls = document.getElementById('activeDrumControls');
      const activeDrumBadge = document.getElementById('activeDrumBadge');
      const batterHintHz = document.getElementById('batterHintHz');
      const resonantHintHz = document.getElementById('resonantHintHz');

      const heroCard = document.getElementById('heroCard');
      const statusPill = document.getElementById('statusPill');
      const capturedFreqEl = document.getElementById('capturedFreq');
      const targetPrefixLabel = document.getElementById('targetPrefixLabel');
      const targetFreqDisplay = document.getElementById('targetFreqDisplay');
      const targetNoteDisplay = document.getElementById('targetNoteDisplay');
      const btnTargetDown = document.getElementById('btnTargetDown');
      const btnTargetUp = document.getElementById('btnTargetUp');
      const btnTargetEdit = document.getElementById('btnTargetEdit');
      const btnLivreRefMode = document.getElementById('btnLivreRefMode');
      const noteMetaEl = document.getElementById('noteMeta');

      const meterNeedle = document.getElementById('meterNeedle');
      const meterCenterZone = document.getElementById('meterCenterZone');
      const meterMinLabel = document.getElementById('meterMinLabel');
      const meterCenterLabel = document.getElementById('meterCenterLabel');
      const meterMaxLabel = document.getElementById('meterMaxLabel');

      const rtaCanvas = document.getElementById('rtaCanvas');
      const rtaPeakInfo = document.getElementById('rtaPeakInfo');
      const canvasCtx = rtaCanvas.getContext('2d');

      const btnAutoFilter = document.getElementById('btnAutoFilter');
      const btnFineMode = document.getElementById('btnFineMode');
      const btnHoldMode = document.getElementById('btnHoldMode');
      const gateSlider = document.getElementById('gateSlider');
      const gateValueLabel = document.getElementById('gateValueLabel');
      const micSelect = document.getElementById('micSelect');
      const btnCalibrate = document.getElementById('btnCalibrate');
      const btnResetAll = document.getElementById('btnResetAll');

      // Kit Modal Elements
      const kitModal = document.getElementById('kitModal');
      const kitModalTitle = document.getElementById('kitModalTitle');
      const kitNameInput = document.getElementById('kitNameInput');
      const kitDrumsCellsList = document.getElementById('kitDrumsCellsList');
      const cellsCountBadge = document.getElementById('cellsCountBadge');
      const btnDuplicateKitInModal = document.getElementById('btnDuplicateKitInModal');
      const btnDeleteKitInModal = document.getElementById('btnDeleteKitInModal');

      // Musical Math Helpers
      function freqToNoteInfo(freq) {
        if (!freq || freq <= 0 || Number.isNaN(freq)) return { note: '--', cents: 0, nearestHz: 0 };
        const midi = 69 + 12 * Math.log2(freq / 440);
        const rounded = Math.round(midi);
        const cents = Math.round((midi - rounded) * 100);
        const noteName = NOTE_NAMES[((rounded % 12) + 12) % 12];
        const octave = Math.floor(rounded / 12) - 1;
        const nearestHz = 440 * Math.pow(2, (rounded - 69) / 12);
        return { note: `${noteName}${octave}`, cents, nearestHz };
      }

      function computeHeadRelationText(topHz, botHz) {
        if (!topHz || !botHz || topHz <= 0 || botHz <= 0) return 'Defina Top e Bot em Hz';
        const diffHz = botHz - topHz;
        const semitones = 12 * Math.log2(botHz / topHz);
        if (Math.abs(diffHz) < 0.05) {
          return 'Uníssono (Top = Bot · ressonância máxima)';
        }
        const sign = diffHz > 0 ? '+' : '';
        const dir = diffHz > 0 ? 'Bot mais agudo' : 'Bot mais grave';
        return `${dir}: ${sign}${diffHz.toFixed(1)} Hz (${sign}${semitones.toFixed(2)} st)`;
      }

      function getActiveKit() {
        let kit = state.kits.find(k => k.id === state.activeKitId);
        if (!kit) {
          kit = state.kits[0];
          state.activeKitId = kit.id;
        }
        return kit;
      }

      function getActiveDrum() {
        const kit = getActiveKit();
        if (!kit || kit.drums.length === 0) return null;
        let drum = kit.drums.find(d => d.id === state.activeDrumId);
        if (!drum) {
          drum = kit.drums[0];
          state.activeDrumId = drum.id;
        }
        return drum;
      }

      function syncAutoFilterForActiveDrum() {
        if (!state.autoFilterByDrum || state.mode !== 'preset') return;
        const drum = getActiveDrum();
        if (!drum) return;
        const def = TYPE_DEFAULTS[drum.type];
        const targetFilter = def ? def.filter : (drum.inch >= 14 && drum.type !== 'Caixa' ? 'low' : 'standard');
        setFilterProfile(targetFilter, false);
      }

      function setFilterProfile(profileKey, disableAuto = false) {
        if (!FILTER_PROFILES[profileKey]) return;
        currentFilter = profileKey;
        if (disableAuto && state.autoFilterByDrum) {
          state.autoFilterByDrum = false;
          saveState();
        }
        document.querySelectorAll('#filterRow .chip-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.filter === currentFilter);
        });
        btnAutoFilter.classList.toggle('active', state.autoFilterByDrum);
        btnAutoFilter.textContent = `Auto por Tambor: ${state.autoFilterByDrum ? 'ON' : 'OFF'}`;
        applyFilterSettings();
      }

      function getEffectiveTargetHz(capturedHz = lastCapturedHz) {
        if (state.mode === 'livre') {
          if (state.livreAutoNote) {
            if (capturedHz && capturedHz > 0) {
              return freqToNoteInfo(capturedHz).nearestHz;
            }
            return null;
          }
          return state.livreManualTargetHz;
        }
        const drum = getActiveDrum();
        if (!drum) return null;
        return state.activeHead === 'batter' ? drum.batterHz : drum.resonantHz;
      }

      function setEffectiveTargetHz(newHz) {
        const clamped = Math.max(25, Math.min(999, Math.round(newHz * 10) / 10));
        if (state.mode === 'livre') {
          state.livreAutoNote = false;
          state.livreManualTargetHz = clamped;
        } else {
          const drum = getActiveDrum();
          if (!drum) return;
          if (state.activeHead === 'batter') {
            drum.batterHz = clamped;
          } else {
            drum.resonantHz = clamped;
          }
        }
        saveState();
        renderAllUI();
      }

      // Render Complete Interface
      function renderAllUI() {
        btnModeLivre.classList.toggle('active', state.mode === 'livre');
        btnModePreset.classList.toggle('active', state.mode === 'preset');

        btnAutoFilter.classList.toggle('active', state.autoFilterByDrum);
        btnAutoFilter.textContent = `Auto por Tambor: ${state.autoFilterByDrum ? 'ON' : 'OFF'}`;

        if (state.mode === 'livre') {
          presetPanel.classList.add('hidden');
          btnLivreRefMode.classList.remove('hidden');
          btnLivreRefMode.textContent = state.livreAutoNote ? 'Auto Nota' : 'Alvo Fixo';
        } else {
          presetPanel.classList.remove('hidden');
          btnLivreRefMode.classList.add('hidden');
          renderPresetPanel();
          syncAutoFilterForActiveDrum();
        }

        renderTargetAndMeter();
        if (lastCapturedHz !== null) {
          updateReadoutUI(lastCapturedHz);
        } else {
          resetReadoutIdle();
        }
        if (!isListening) drawEmptyRTA();
      }

      function renderPresetPanel() {
        const kit = getActiveKit();

        // Populate Kit Dropdown
        kitSelect.innerHTML = '';
        state.kits.forEach(k => {
          const opt = document.createElement('option');
          opt.value = k.id;
          opt.textContent = `${k.name} (${k.drums.length})`;
          kitSelect.appendChild(opt);
        });
        kitSelect.value = kit.id;

        // Populate Drums Strip
        drumsStrip.innerHTML = '';
        kit.drums.forEach(drum => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'drum-chip' + (drum.id === state.activeDrumId ? ' active' : '');
          const drumTitle = `${drum.type || 'Tambor'} ${drum.inch}"`;
          btn.innerHTML = `
            <span class="drum-chip-main">${escapeHtml(drumTitle)}</span>
            <span class="drum-chip-sub">${drum.lugs} lugs</span>
          `;
          btn.addEventListener('click', () => {
            state.activeDrumId = drum.id;
            lastCapturedHz = null;
            saveState();
            renderAllUI();
          });
          drumsStrip.appendChild(btn);
        });

        // Quick Add button at end of strip opens Kit Editor with a new cell ready
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'drum-add-chip';
        addBtn.textContent = '+ Tambor';
        addBtn.addEventListener('click', () => openKitModal(getActiveKit(), true));
        drumsStrip.appendChild(addBtn);

        const activeDrum = getActiveDrum();
        if (!activeDrum) {
          emptyKitBox.classList.remove('hidden');
          activeDrumControls.classList.add('hidden');
          return;
        }

        emptyKitBox.classList.add('hidden');
        activeDrumControls.classList.remove('hidden');

        const diff = activeDrum.resonantHz - activeDrum.batterHz;
        const diffSign = diff >= 0 ? '+' : '';
        activeDrumBadge.textContent = `${activeDrum.type} ${activeDrum.inch}" · ${activeDrum.lugs} Lugs · Δ ${diffSign}${diff.toFixed(1)}Hz`;

        batterHintHz.textContent = `${activeDrum.batterHz.toFixed(1)} Hz (${freqToNoteInfo(activeDrum.batterHz).note})`;
        resonantHintHz.textContent = `${activeDrum.resonantHz.toFixed(1)} Hz (${freqToNoteInfo(activeDrum.resonantHz).note})`;

        document.querySelectorAll('#headTabs .head-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.head === state.activeHead);
        });
      }

      function renderTargetAndMeter() {
        const span = fineMode ? 5 : 15;
        meterMinLabel.textContent = `-${span} Hz`;
        meterMaxLabel.textContent = `+${span} Hz`;
        meterCenterZone.style.width = fineMode ? '20%' : '16%';

        if (state.mode === 'livre') {
          if (state.livreAutoNote) {
            targetPrefixLabel.textContent = 'Nota Alvo:';
            btnTargetDown.classList.add('hidden');
            btnTargetUp.classList.add('hidden');
            meterCenterLabel.textContent = 'NOTA';
            if (lastCapturedHz !== null) {
              const info = freqToNoteInfo(lastCapturedHz);
              targetFreqDisplay.textContent = info.nearestHz.toFixed(1);
              targetNoteDisplay.textContent = info.note;
            } else {
              targetFreqDisplay.textContent = '--.-';
              targetNoteDisplay.textContent = '--';
            }
          } else {
            targetPrefixLabel.textContent = 'Alvo Fixo:';
            btnTargetDown.classList.remove('hidden');
            btnTargetUp.classList.remove('hidden');
            meterCenterLabel.textContent = 'ALVO';
            const t = state.livreManualTargetHz;
            targetFreqDisplay.textContent = t.toFixed(1);
            targetNoteDisplay.textContent = freqToNoteInfo(t).note;
          }
          return;
        }

        const drum = getActiveDrum();
        btnTargetDown.classList.remove('hidden');
        btnTargetUp.classList.remove('hidden');
        meterCenterLabel.textContent = 'ALVO';
        targetPrefixLabel.textContent = state.activeHead === 'batter' ? 'Alvo Top:' : 'Alvo Bot:';

        if (!drum) {
          targetFreqDisplay.textContent = '--.-';
          targetNoteDisplay.textContent = '--';
          return;
        }

        const target = state.activeHead === 'batter' ? drum.batterHz : drum.resonantHz;
        targetFreqDisplay.textContent = target.toFixed(1);
        targetNoteDisplay.textContent = freqToNoteInfo(target).note;
      }

      function updateReadoutUI(hz) {
        capturedFreqEl.textContent = hz.toFixed(1);
        capturedFreqEl.classList.remove('idle');

        const noteInfo = freqToNoteInfo(hz);
        const target = getEffectiveTargetHz(hz);

        if (state.mode === 'livre' && state.livreAutoNote) {
          targetFreqDisplay.textContent = noteInfo.nearestHz.toFixed(1);
          targetNoteDisplay.textContent = noteInfo.note;
        }

        if (!target) {
          heroCard.classList.remove('in-tune');
          statusPill.textContent = 'FREQUÊNCIA CAPTADA';
          noteMetaEl.textContent = `Nota próxima: ${noteInfo.note} (${noteInfo.cents >= 0 ? '+' : ''}${noteInfo.cents} cents)`;
          meterNeedle.classList.remove('visible');
          return;
        }

        const tolerance = fineMode ? 0.5 : 1.5;
        const deltaHz = hz - target;
        const centsFromTarget = Math.round(1200 * Math.log2(hz / target));

        const signHz = deltaHz >= 0 ? '+' : '';
        const signCents = centsFromTarget >= 0 ? '+' : '';
        noteMetaEl.textContent = `Nota: ${noteInfo.note} · Desvio: ${signHz}${deltaHz.toFixed(1)} Hz (${signCents}${centsFromTarget} cents)`;

        const span = fineMode ? 5 : 15;
        const normalized = Math.max(-1, Math.min(1, deltaHz / span));
        const percent = 50 + normalized * 46;
        meterNeedle.style.left = `${percent}%`;
        meterNeedle.classList.add('visible');

        if (Math.abs(deltaHz) <= tolerance) {
          heroCard.classList.add('in-tune');
          statusPill.textContent = 'NO ALVO ✓';
        } else if (deltaHz < 0) {
          heroCard.classList.remove('in-tune');
          statusPill.textContent = `APERTE ↑ (${Math.abs(deltaHz).toFixed(1)} Hz)`;
        } else {
          heroCard.classList.remove('in-tune');
          statusPill.textContent = `SOLTE ↓ (${deltaHz.toFixed(1)} Hz)`;
        }
      }

      function resetReadoutIdle() {
        heroCard.classList.remove('in-tune');
        capturedFreqEl.textContent = '---.-';
        capturedFreqEl.classList.add('idle');
        meterNeedle.classList.remove('visible');

        if (state.mode === 'livre' && state.livreAutoNote) {
          targetFreqDisplay.textContent = '--.-';
          targetNoteDisplay.textContent = '--';
        }

        if (isListening) {
          statusPill.textContent = 'Aguardando Golpe...';
          noteMetaEl.textContent = state.mode === 'preset'
            ? `Golpeie próximo a um lug (${state.activeHead === 'batter' ? 'Top' : 'Bot'})`
            : 'Golpeie qualquer tambor para leitura livre';
        } else {
          statusPill.textContent = 'Microfone Desativado';
          noteMetaEl.textContent = 'Toque em "Ativar Mic" e golpeie a pele';
        }
      }

      function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, s => ({
          '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[s]));
      }

      // ============================================================
      // KIT MODAL & 2-LEVEL DRUM CELLS ENGINE
      // ============================================================
      function createSmartDrumCell(typeName = 'Tom') {
        const base = TYPE_DEFAULTS[typeName] || TYPE_DEFAULTS.Tom;
        let inch = base.inch;
        let lugs = base.lugs;
        let batterHz = base.batterHz;
        let resonantHz = base.resonantHz;

        // Progressive size/pitch suggestion if that exact size already exists in draftDrums
        if (typeName === 'Tom' && draftDrums.some(d => d.type === 'Tom' && d.inch === 10)) {
          inch = 12; lugs = 6; batterHz = 138.6; resonantHz = 155.6;
        } else if (typeName === 'Surdo' && draftDrums.some(d => d.type === 'Surdo' && d.inch === 14)) {
          inch = 16; lugs = 8; batterHz = 82.4; resonantHz = 92.5;
        }

        return {
          id: uid(),
          type: typeName,
          inch,
          lugs,
          batterHz,
          resonantHz
        };
      }

      function openKitModal(kitToEdit = null, autoAppendCell = false) {
        editingKitId = kitToEdit ? kitToEdit.id : null;

        if (kitToEdit) {
          kitModalTitle.textContent = 'Editar Kit';
          kitNameInput.value = kitToEdit.name;
          draftDrums = kitToEdit.drums.map(d => ({ ...d }));
          btnDuplicateKitInModal.classList.remove('hidden');
          btnDeleteKitInModal.classList.toggle('hidden', state.kits.length <= 1);
        } else {
          kitModalTitle.textContent = 'Novo Kit';
          kitNameInput.value = '';
          draftDrums = [createSmartDrumCell('Tom')];
          btnDuplicateKitInModal.classList.add('hidden');
          btnDeleteKitInModal.classList.add('hidden');
        }

        if (autoAppendCell) {
          draftDrums.push(createSmartDrumCell('Tom'));
        }

        renderKitModalCells();
        kitModal.classList.remove('hidden');

        if (!kitToEdit) {
          setTimeout(() => kitNameInput.focus(), 60);
        } else if (autoAppendCell) {
          setTimeout(() => {
            const scrollBody = kitModal.querySelector('.modal-scroll-body');
            scrollBody.scrollTop = scrollBody.scrollHeight;
          }, 40);
        }
      }

      function closeKitModal() {
        kitModal.classList.add('hidden');
      }

      function renderKitModalCells() {
        cellsCountBadge.textContent = draftDrums.length;
        kitDrumsCellsList.innerHTML = '';

        if (draftDrums.length === 0) {
          const emptyHint = document.createElement('div');
          emptyHint.className = 'empty-kit-box';
          emptyHint.textContent = 'Nenhuma célula de tambor adicionada. Use os botões acima ou "+ Adicionar Célula de Tambor".';
          kitDrumsCellsList.appendChild(emptyHint);
          return;
        }

        draftDrums.forEach((cell, index) => {
          const card = document.createElement('div');
          card.className = 'drum-cell-card';

          const topNote = freqToNoteInfo(cell.batterHz).note;
          const botNote = freqToNoteInfo(cell.resonantHz).note;
          const relationText = computeHeadRelationText(cell.batterHz, cell.resonantHz);

          card.innerHTML = `
            <!-- Nível 1: Tipo | Polegada | Lugs | Duplicar / Excluir -->
            <div class="cell-row-top">
              <div class="cell-field">
                <span class="cell-mini-label">Tambor #${index + 1}</span>
                <select class="cell-select" data-field="type">
                  <option value="Caixa" ${cell.type === 'Caixa' ? 'selected' : ''}>Caixa</option>
                  <option value="Tom"   ${cell.type === 'Tom'   ? 'selected' : ''}>Tom</option>
                  <option value="Surdo" ${cell.type === 'Surdo' ? 'selected' : ''}>Surdo</option>
                  <option value="Bumbo" ${cell.type === 'Bumbo' ? 'selected' : ''}>Bumbo</option>
                </select>
              </div>

              <div class="cell-field">
                <span class="cell-mini-label">Pol (")</span>
                <input class="cell-input mono" data-field="inch" type="number" min="6" max="32" step="1" value="${cell.inch}" />
              </div>

              <div class="cell-field">
                <span class="cell-mini-label">Lugs</span>
                <input class="cell-input mono" data-field="lugs" type="number" min="4" max="20" step="1" value="${cell.lugs}" />
              </div>

              <div class="cell-row-actions">
                <button class="cell-icon-btn" data-action="duplicate" type="button" title="Duplicar tambor">⧉</button>
                <button class="cell-icon-btn" data-action="remove" type="button" title="Remover tambor">✕</button>
              </div>
            </div>

            <!-- Nível 2: Top (Batedeira) | Top->Bot | Bot (Resposta) -->
            <div class="cell-row-bottom">
              <div class="cell-field">
                <span class="cell-mini-label">
                  <span>Top · Batedeira</span>
                  <span class="note-tag" data-role="top-note">${topNote}</span>
                </span>
                <input class="cell-input mono" data-field="batterHz" type="number" min="25" max="999" step="0.1" value="${cell.batterHz.toFixed(1)}" />
              </div>

              <button class="copy-head-btn" data-action="copy-top-to-bot" type="button" title="Copiar frequência do Top para o Bot">Top→Bot</button>

              <div class="cell-field">
                <span class="cell-mini-label">
                  <span>Bot · Resposta</span>
                  <span class="note-tag" data-role="bot-note">${botNote}</span>
                </span>
                <input class="cell-input mono" data-field="resonantHz" type="number" min="25" max="999" step="0.1" value="${cell.resonantHz.toFixed(1)}" />
              </div>
            </div>

            <!-- Nível 3: Relação Top x Bot -->
            <div class="cell-relation-bar">
              <span data-role="relation-text">${escapeHtml(relationText)}</span>
              <span data-role="specs-mini">${cell.inch}" · ${cell.lugs}L</span>
            </div>
          `;

          // Bind events inside cell
          const typeSelect = card.querySelector('[data-field="type"]');
          const inchInput = card.querySelector('[data-field="inch"]');
          const lugsInput = card.querySelector('[data-field="lugs"]');
          const batterInput = card.querySelector('[data-field="batterHz"]');
          const resonantInput = card.querySelector('[data-field="resonantHz"]');
          const topNoteTag = card.querySelector('[data-role="top-note"]');
          const botNoteTag = card.querySelector('[data-role="bot-note"]');
          const relationBarText = card.querySelector('[data-role="relation-text"]');
          const specsMiniEl = card.querySelector('[data-role="specs-mini"]');

          typeSelect.addEventListener('change', () => {
            const newType = typeSelect.value;
            cell.type = newType;
            const def = TYPE_DEFAULTS[newType];
            if (def) {
              cell.inch = def.inch;
              cell.lugs = def.lugs;
              cell.batterHz = def.batterHz;
              cell.resonantHz = def.resonantHz;
            }
            renderKitModalCells();
          });

          function refreshSpecsMini() {
            specsMiniEl.textContent = `${cell.inch}" · ${cell.lugs}L`;
          }

          inchInput.addEventListener('input', () => {
            const v = parseInt(inchInput.value, 10);
            if (!Number.isNaN(v)) {
              cell.inch = v;
              refreshSpecsMini();
            }
          });

          lugsInput.addEventListener('input', () => {
            const v = parseInt(lugsInput.value, 10);
            if (!Number.isNaN(v)) {
              cell.lugs = v;
              refreshSpecsMini();
            }
          });

          function refreshCellLiveNotes() {
            const b = parseFloat(batterInput.value);
            const r = parseFloat(resonantInput.value);
            if (!Number.isNaN(b)) cell.batterHz = b;
            if (!Number.isNaN(r)) cell.resonantHz = r;
            topNoteTag.textContent = freqToNoteInfo(cell.batterHz).note;
            botNoteTag.textContent = freqToNoteInfo(cell.resonantHz).note;
            relationBarText.textContent = computeHeadRelationText(cell.batterHz, cell.resonantHz);
          }

          batterInput.addEventListener('input', refreshCellLiveNotes);
          resonantInput.addEventListener('input', refreshCellLiveNotes);

          card.querySelector('[data-action="copy-top-to-bot"]').addEventListener('click', () => {
            cell.resonantHz = cell.batterHz;
            resonantInput.value = cell.resonantHz.toFixed(1);
            refreshCellLiveNotes();
          });

          card.querySelector('[data-action="duplicate"]').addEventListener('click', () => {
            const copy = { ...cell, id: uid() };
            draftDrums.splice(index + 1, 0, copy);
            renderKitModalCells();
          });

          card.querySelector('[data-action="remove"]').addEventListener('click', () => {
            draftDrums.splice(index, 1);
            renderKitModalCells();
          });

          kitDrumsCellsList.appendChild(card);
        });
      }

      // Quick type buttons inside modal
      document.querySelectorAll('.quick-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const typeName = btn.dataset.addType;
          draftDrums.push(createSmartDrumCell(typeName));
          renderKitModalCells();
          const scrollBody = kitModal.querySelector('.modal-scroll-body');
          scrollBody.scrollTop = scrollBody.scrollHeight;
        });
      });

      document.getElementById('btnAddGenericCell').addEventListener('click', () => {
        draftDrums.push(createSmartDrumCell('Tom'));
        renderKitModalCells();
        const scrollBody = kitModal.querySelector('.modal-scroll-body');
        scrollBody.scrollTop = scrollBody.scrollHeight;
      });

      document.getElementById('btnSaveKitModal').addEventListener('click', () => {
        const name = kitNameInput.value.trim() || `Kit ${state.kits.length + 1}`;
        const sanitizedDrums = draftDrums.map(d => ({
          id: d.id || uid(),
          type: d.type || 'Tom',
          inch: Math.max(6, Math.min(32, parseInt(d.inch, 10) || 10)),
          lugs: Math.max(4, Math.min(20, parseInt(d.lugs, 10) || 6)),
          batterHz: Math.max(25, Math.min(999, Math.round((parseFloat(d.batterHz) || 150) * 10) / 10)),
          resonantHz: Math.max(25, Math.min(999, Math.round((parseFloat(d.resonantHz) || 170) * 10) / 10))
        }));

        if (editingKitId) {
          const kit = state.kits.find(k => k.id === editingKitId);
          if (kit) {
            kit.name = name;
            kit.drums = sanitizedDrums;
            if (!kit.drums.some(d => d.id === state.activeDrumId)) {
              state.activeDrumId = kit.drums[0] ? kit.drums[0].id : null;
            }
          }
        } else {
          const newKit = {
            id: uid(),
            name,
            drums: sanitizedDrums
          };
          state.kits.push(newKit);
          state.activeKitId = newKit.id;
          state.activeDrumId = sanitizedDrums[0] ? sanitizedDrums[0].id : null;
        }

        lastCapturedHz = null;
        saveState();
        closeKitModal();
        renderAllUI();
      });

      btnDuplicateKitInModal.addEventListener('click', () => {
        const baseName = kitNameInput.value.trim() || 'Kit';
        const clonedDrums = draftDrums.map(d => ({ ...d, id: uid() }));
        const clonedKit = {
          id: uid(),
          name: `${baseName} (Cópia)`,
          drums: clonedDrums
        };
        state.kits.push(clonedKit);
        state.activeKitId = clonedKit.id;
        state.activeDrumId = clonedDrums[0] ? clonedDrums[0].id : null;
        saveState();
        closeKitModal();
        renderAllUI();
      });

      btnDeleteKitInModal.addEventListener('click', () => {
        if (!editingKitId || state.kits.length <= 1) return;
        state.kits = state.kits.filter(k => k.id !== editingKitId);
        state.activeKitId = state.kits[0].id;
        state.activeDrumId = state.kits[0].drums[0] ? state.kits[0].drums[0].id : null;
        saveState();
        closeKitModal();
        renderAllUI();
      });

      document.getElementById('btnCloseKitModal').addEventListener('click', closeKitModal);
      document.getElementById('btnCancelKitModal').addEventListener('click', closeKitModal);

      // ============================================================
      // MICROPHONE & WEB AUDIO ENGINE
      // ============================================================
      async function refreshMicrophones() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
        try {
          const devices = await navigator.mediaDevices.enumerateDevices();
          const audioInputs = devices.filter(d => d.kind === 'audioinput');
          const previousValue = micSelect.value;
          micSelect.innerHTML = '';

          if (audioInputs.length === 0) {
            const opt = document.createElement('option');
            opt.value = '';
            opt.textContent = 'Microfone Padrão';
            micSelect.appendChild(opt);
            return;
          }

          audioInputs.forEach((device, idx) => {
            const opt = document.createElement('option');
            opt.value = device.deviceId;
            opt.textContent = device.label || `Microfone ${idx + 1}`;
            micSelect.appendChild(opt);
          });

          if ([...micSelect.options].some(o => o.value === previousValue)) {
            micSelect.value = previousValue;
          }
        } catch (_) {}
      }

      async function requestWakeLock() {
        try {
          if ('wakeLock' in navigator) {
            wakeLock = await navigator.wakeLock.request('screen');
          }
        } catch (_) {}
      }

      function releaseWakeLock() {
        if (wakeLock) {
          wakeLock.release().catch(() => {});
          wakeLock = null;
        }
      }

      async function startAudio() {
        try {
          const selectedDeviceId = micSelect.value;
          const constraints = {
            audio: {
              deviceId: selectedDeviceId ? { exact: selectedDeviceId } : undefined,
              echoCancellation: false,
              noiseSuppression: false,
              autoGainControl: false,
              channelCount: 1
            }
          };

          mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
          await refreshMicrophones();

          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          audioCtx = new AudioContextClass();
          if (audioCtx.state === 'suspended') {
            await audioCtx.resume();
          }

          sourceNode = audioCtx.createMediaStreamSource(mediaStream);

          hpFilter = audioCtx.createBiquadFilter();
          hpFilter.type = 'highpass';
          hpFilter.Q.value = 0.85;

          lpFilter = audioCtx.createBiquadFilter();
          lpFilter.type = 'lowpass';
          lpFilter.Q.value = 0.85;

          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 16384;
          analyser.smoothingTimeConstant = 0.25;

          applyFilterSettings();

          sourceNode.connect(hpFilter);
          hpFilter.connect(lpFilter);
          lpFilter.connect(analyser);

          freqDataBuffer = new Float32Array(analyser.frequencyBinCount);
          isListening = true;
          lastCapturedHz = null;
          btnMic.classList.add('listening');
          btnMicText.textContent = 'Pausar Mic';
          statusDot.classList.add('active');
          resizeCanvas();
          resetReadoutIdle();
          requestWakeLock();
          renderLoop();
        } catch (err) {
          statusPill.textContent = 'Erro de Permissão de Áudio';
          noteMetaEl.textContent = 'Permita o acesso ao microfone no navegador';
        }
      }

      function stopAudio() {
        isListening = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (mediaStream) {
          mediaStream.getTracks().forEach(t => t.stop());
          mediaStream = null;
        }
        if (audioCtx) {
          audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        freqDataBuffer = null;
        btnMic.classList.remove('listening');
        btnMicText.textContent = 'Ativar Mic';
        statusDot.classList.remove('active');
        releaseWakeLock();
        resetReadoutIdle();
        drawEmptyRTA();
      }

      function applyFilterSettings() {
        if (!hpFilter || !lpFilter || !audioCtx) return;
        const profile = FILTER_PROFILES[currentFilter];
        hpFilter.frequency.setValueAtTime(profile.hp, audioCtx.currentTime);
        lpFilter.frequency.setValueAtTime(profile.lp, audioCtx.currentTime);
      }

      function detectFundamentalHz(freqData, sampleRate, fftSize) {
        const profile = FILTER_PROFILES[currentFilter];
        let searchMinHz = profile.minHz;
        let searchMaxHz = profile.maxHz;

        const target = getEffectiveTargetHz(null);
        if (target && state.mode === 'preset') {
          searchMinHz = Math.min(searchMinHz, Math.max(25, target * 0.65));
          searchMaxHz = Math.max(searchMaxHz, Math.min(1150, target * 1.45));
        }

        const binWidth = sampleRate / fftSize;
        const minBin = Math.max(2, Math.floor(searchMinHz / binWidth));
        const maxBin = Math.min(freqData.length - 3, Math.ceil(searchMaxHz / binWidth));

        let peakBin = -1;
        let peakDb = -Infinity;

        for (let i = minBin; i <= maxBin; i++) {
          if (freqData[i] > peakDb) {
            peakDb = freqData[i];
            peakBin = i;
          }
        }

        if (peakBin <= 0 || peakDb < gateDb) {
          return { hz: null, peakDb };
        }

        // Sub-harmonic check (0.5x) to prevent locking onto 2nd overtone
        const halfBin = Math.round(peakBin / 2);
        if (halfBin >= minBin) {
          let bestSubBin = halfBin;
          for (let j = halfBin - 2; j <= halfBin + 2; j++) {
            if (j >= minBin && freqData[j] > freqData[bestSubBin]) {
              bestSubBin = j;
            }
          }
          if (freqData[bestSubBin] >= peakDb - 9 && freqData[bestSubBin] >= gateDb) {
            peakBin = bestSubBin;
            peakDb = freqData[bestSubBin];
          }
        }

        // Parabolic sub-bin interpolation
        const y1 = Math.pow(10, freqData[peakBin - 1] / 20);
        const y2 = Math.pow(10, freqData[peakBin] / 20);
        const y3 = Math.pow(10, freqData[peakBin + 1] / 20);
        const denom = (y1 - 2 * y2 + y3);
        let delta = 0;
        if (Math.abs(denom) > 1e-12) {
          delta = 0.5 * (y1 - y3) / denom;
          delta = Math.max(-0.5, Math.min(0.5, delta));
        }

        const exactHz = (peakBin + delta) * binWidth;
        return { hz: exactHz, peakDb };
      }

      function renderLoop() {
        if (!isListening || !analyser || !audioCtx) return;

        if (!freqDataBuffer || freqDataBuffer.length !== analyser.frequencyBinCount) {
          freqDataBuffer = new Float32Array(analyser.frequencyBinCount);
        }
        const freqData = freqDataBuffer;
        analyser.getFloatFrequencyData(freqData);

        const now = performance.now();
        const { hz, peakDb } = detectFundamentalHz(freqData, audioCtx.sampleRate, analyser.fftSize);

        if (isCalibrating) {
          calibrationSamples.push(peakDb);
          if (calibrationSamples.length >= 45) {
            const valid = calibrationSamples.filter(v => Number.isFinite(v));
            if (valid.length > 0) {
              const maxNoise = Math.max(...valid);
              gateDb = Math.max(-68, Math.min(-18, Math.round(maxNoise + 6)));
              gateSlider.value = gateDb;
              gateValueLabel.textContent = `${gateDb} dB`;
            }
            isCalibrating = false;
            calibrationSamples = [];
            btnCalibrate.textContent = 'Calibrar Ruído';
          }
        }

        if (hz !== null) {
          const isNewStrike = (now - lastCaptureTime > 380) || !holdMode;
          if (isNewStrike || lastCapturedHz === null) {
            lastCapturedHz = hz;
            lastCaptureTime = now;
            updateReadoutUI(hz);
          }
          rtaPeakInfo.textContent = `Pico: ${hz.toFixed(1)} Hz (${Math.round(peakDb)} dB)`;
        } else {
          rtaPeakInfo.textContent = 'Pico: -- Hz';
          if (lastCapturedHz !== null) {
            const holdDuration = holdMode ? 4500 : 450;
            if (now - lastCaptureTime > holdDuration) {
              lastCapturedHz = null;
              resetReadoutIdle();
            }
          }
        }

        drawRTA(freqData, audioCtx.sampleRate, analyser.fftSize, hz || lastCapturedHz);
        rafId = requestAnimationFrame(renderLoop);
      }

      // ============================================================
      // RTA SPECTRUM VISUALIZER
      // ============================================================
      function resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        const rect = rtaCanvas.getBoundingClientRect();
        rtaCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
        rtaCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
        canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function freqToLogX(freq, width, minF = 30, maxF = 1100) {
        const clamped = Math.max(minF, Math.min(maxF, freq));
        const ratio = Math.log(clamped / minF) / Math.log(maxF / minF);
        return ratio * width;
      }

      function drawTargetMarker(width, height) {
        const target = getEffectiveTargetHz(lastCapturedHz);
        if (!target) return;
        const x = freqToLogX(target, width);

        canvasCtx.save();
        canvasCtx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        canvasCtx.lineWidth = 1.2;
        canvasCtx.setLineDash([4, 4]);
        canvasCtx.beginPath();
        canvasCtx.moveTo(x, 0);
        canvasCtx.lineTo(x, height);
        canvasCtx.stroke();

        canvasCtx.fillStyle = '#a1a1aa';
        canvasCtx.font = '600 10px -apple-system, sans-serif';
        const label = `ALVO ${target.toFixed(0)}Hz`;
        const labelX = Math.min(width - 62, Math.max(4, x + 4));
        canvasCtx.fillText(label, labelX, 13);
        canvasCtx.restore();
      }

      function drawEmptyRTA() {
        resizeCanvas();
        const width = rtaCanvas.getBoundingClientRect().width;
        const height = rtaCanvas.getBoundingClientRect().height;
        canvasCtx.clearRect(0, 0, width, height);
        drawTargetMarker(width, height);
      }

      function drawRTA(freqData, sampleRate, fftSize, activeHz) {
        const width = rtaCanvas.getBoundingClientRect().width;
        const height = rtaCanvas.getBoundingClientRect().height;
        canvasCtx.clearRect(0, 0, width, height);

        const gridFreqs = [50, 100, 150, 200, 300, 500, 800];
        canvasCtx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        canvasCtx.lineWidth = 1;
        gridFreqs.forEach(f => {
          const gx = freqToLogX(f, width);
          canvasCtx.beginPath();
          canvasCtx.moveTo(gx, 0);
          canvasCtx.lineTo(gx, height);
          canvasCtx.stroke();
        });

        const binWidth = sampleRate / fftSize;
        const minDb = -95;
        const maxDb = -10;

        canvasCtx.beginPath();
        canvasCtx.moveTo(0, height);

        const steps = 160;
        for (let i = 0; i <= steps; i++) {
          const ratio = i / steps;
          const freq = 30 * Math.pow(1100 / 30, ratio);
          const bin = Math.min(freqData.length - 1, Math.max(0, Math.round(freq / binWidth)));
          const db = freqData[bin];
          const norm = Math.max(0, Math.min(1, (db - minDb) / (maxDb - minDb)));
          const x = ratio * width;
          const y = height - norm * (height - 14);
          canvasCtx.lineTo(x, y);
        }

        canvasCtx.lineTo(width, height);
        canvasCtx.closePath();

        const grad = canvasCtx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
        canvasCtx.fillStyle = grad;
        canvasCtx.fill();

        canvasCtx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
        canvasCtx.lineWidth = 1.4;
        canvasCtx.stroke();

        drawTargetMarker(width, height);

        if (activeHz) {
          const px = freqToLogX(activeHz, width);
          canvasCtx.strokeStyle = '#ffffff';
          canvasCtx.lineWidth = 1.8;
          canvasCtx.beginPath();
          canvasCtx.moveTo(px, 0);
          canvasCtx.lineTo(px, height);
          canvasCtx.stroke();
        }
      }

      // ============================================================
      // MAIN UI EVENT LISTENERS
      // ============================================================
      btnMic.addEventListener('click', () => {
        if (isListening) stopAudio();
        else startAudio();
      });

      btnModeLivre.addEventListener('click', () => {
        state.mode = 'livre';
        lastCapturedHz = null;
        saveState();
        renderAllUI();
      });

      btnModePreset.addEventListener('click', () => {
        state.mode = 'preset';
        lastCapturedHz = null;
        saveState();
        renderAllUI();
      });

      kitSelect.addEventListener('change', () => {
        state.activeKitId = kitSelect.value;
        const kit = getActiveKit();
        state.activeDrumId = kit.drums[0] ? kit.drums[0].id : null;
        lastCapturedHz = null;
        saveState();
        renderAllUI();
      });

      btnNewKit.addEventListener('click', () => openKitModal(null, false));
      btnEditKit.addEventListener('click', () => openKitModal(getActiveKit(), false));
      btnQuickEditKit.addEventListener('click', () => openKitModal(getActiveKit(), false));
      btnAddFirstDrum.addEventListener('click', () => openKitModal(getActiveKit(), true));

      document.getElementById('headTabs').addEventListener('click', (e) => {
        const btn = e.target.closest('.head-btn');
        if (!btn) return;
        state.activeHead = btn.dataset.head;
        lastCapturedHz = null;
        saveState();
        renderAllUI();
      });

      btnTargetDown.addEventListener('click', () => {
        const current = getEffectiveTargetHz();
        if (!current) return;
        const step = fineMode ? 0.5 : 1.0;
        setEffectiveTargetHz(current - step);
      });

      btnTargetUp.addEventListener('click', () => {
        const current = getEffectiveTargetHz();
        if (!current) return;
        const step = fineMode ? 0.5 : 1.0;
        setEffectiveTargetHz(current + step);
      });

      btnTargetEdit.addEventListener('click', () => {
        const current = getEffectiveTargetHz() || state.livreManualTargetHz || 150.0;
        const input = prompt('Digite a frequência alvo desejada em Hz:', current.toFixed(1));
        if (input !== null) {
          const parsed = parseFloat(input.replace(',', '.'));
          if (!Number.isNaN(parsed) && parsed >= 25 && parsed <= 999) {
            setEffectiveTargetHz(parsed);
          }
        }
      });

      btnLivreRefMode.addEventListener('click', () => {
        state.livreAutoNote = !state.livreAutoNote;
        saveState();
        renderAllUI();
      });

      btnAutoFilter.addEventListener('click', () => {
        state.autoFilterByDrum = !state.autoFilterByDrum;
        saveState();
        if (state.autoFilterByDrum) {
          syncAutoFilterForActiveDrum();
        } else {
          setFilterProfile(currentFilter, false);
        }
      });

      document.getElementById('filterRow').addEventListener('click', (e) => {
        const btn = e.target.closest('.chip-btn');
        if (!btn) return;
        setFilterProfile(btn.dataset.filter, true);
      });

      btnFineMode.addEventListener('click', () => {
        fineMode = !fineMode;
        btnFineMode.classList.toggle('active', fineMode);
        renderAllUI();
      });

      btnHoldMode.addEventListener('click', () => {
        holdMode = !holdMode;
        btnHoldMode.classList.toggle('active', holdMode);
      });

      gateSlider.addEventListener('input', (e) => {
        gateDb = parseInt(e.target.value, 10);
        gateValueLabel.textContent = `${gateDb} dB`;
      });

      micSelect.addEventListener('change', () => {
        if (isListening) {
          stopAudio();
          startAudio();
        }
      });

      btnCalibrate.addEventListener('click', () => {
        if (!isListening) {
          alert('Ative o microfone primeiro para calibrar o ruído ambiente.');
          return;
        }
        isCalibrating = true;
        calibrationSamples = [];
        btnCalibrate.textContent = 'Calibrando...';
      });

      btnResetAll.addEventListener('click', () => {
        if (!confirm('Restaurar o Kit Padrão original?')) return;
        state = createDefaultState();
        lastCapturedHz = null;
        saveState();
        renderAllUI();
      });

      window.addEventListener('resize', () => {
        if (!isListening) drawEmptyRTA();
        else resizeCanvas();
      });

      // Re-acquire Wake Lock when returning to the app
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && isListening) {
          requestWakeLock();
        }
      });

      // Register Service Worker for offline PWA usage
      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('./sw.js').catch(() => {});
        });
      }

      // Initial Boot
      renderAllUI();
      refreshMicrophones();
    })();