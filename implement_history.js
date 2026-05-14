const fs = require('fs');
const file = '/Users/jaspersmind/antigrav projects/scratch/ido-frontend-repo/visual-editor.js';
let content = fs.readFileSync(file, 'utf8');

const historyLogic = `
    // --- HISTORY STACK ---
    const historyStack = [];
    let historyIndex = -1;
    let isApplyingHistory = false;

    function captureState() {
        if (isApplyingHistory) return null;
        const state = {};
        document.querySelectorAll('[data-cms-key]').forEach(el => {
            const key = el.getAttribute('data-cms-key');
            const type = el.getAttribute('data-cms-type');
            if (type === 'text') {
                state[key] = el.innerText;
            } else if (type === 'image') {
                state[key] = el.tagName === 'IMG' ? el.getAttribute('src') : (el.style.backgroundImage.replace(/^url\\(["']?/, '').replace(/["']?\\)$/, '') || '');
                state[key] = cleanUrl(state[key]);
            }
        });
        state['accent-1-color'] = document.getElementById('live-accent-1').value;
        state['accent-2-color'] = document.getElementById('live-accent-2').value;
        state['dark-color'] = document.getElementById('live-dark').value;
        state['light-color'] = document.getElementById('live-light').value;
        state['white-color'] = document.getElementById('live-white').value;
        return state;
    }

    function pushState() {
        if (isApplyingHistory) return;
        const newState = captureState();
        if (!newState) return;
        if (historyIndex >= 0) {
            const prev = historyStack[historyIndex];
            let changed = false;
            for (let k in newState) { if (newState[k] !== prev[k]) { changed = true; break; } }
            if (!changed) return;
        }
        
        if (historyIndex < historyStack.length - 1) {
            historyStack.length = historyIndex + 1;
        }
        historyStack.push(newState);
        historyIndex++;
        updateHistoryButtons();
    }

    function updateHistoryButtons() {
        const undoBtn = document.getElementById('undo-btn');
        const redoBtn = document.getElementById('redo-btn');
        if (undoBtn) undoBtn.disabled = historyIndex <= 0;
        if (redoBtn) redoBtn.disabled = historyIndex >= historyStack.length - 1;
    }

    function applyHistoryState(state) {
        if (!state) return;
        isApplyingHistory = true;
        document.querySelectorAll('[data-cms-key]').forEach(el => {
            const key = el.getAttribute('data-cms-key');
            const type = el.getAttribute('data-cms-type');
            if (state[key] !== undefined) {
                if (type === 'text') {
                    if (el.innerText !== state[key]) el.innerText = state[key];
                } else if (type === 'image') {
                    const clean = cleanUrl(state[key]);
                    if (el.tagName === 'IMG') {
                        el.src = clean;
                    } else {
                        el.style.backgroundImage = \`url('\${clean}')\`;
                    }
                }
            }
        });
        
        document.getElementById('live-accent-1').value = state['accent-1-color']; document.documentElement.style.setProperty('--champagne', state['accent-1-color']);
        document.getElementById('live-accent-2').value = state['accent-2-color']; document.documentElement.style.setProperty('--sage', state['accent-2-color']);
        document.getElementById('live-dark').value = state['dark-color']; document.documentElement.style.setProperty('--ink', state['dark-color']);
        document.getElementById('live-light').value = state['light-color']; document.documentElement.style.setProperty('--ivory', state['light-color']);
        document.getElementById('live-white').value = state['white-color']; document.documentElement.style.setProperty('--white', state['white-color']);
        
        setTimeout(() => { isApplyingHistory = false; }, 100);
    }

    document.getElementById('undo-btn').addEventListener('click', () => {
        if (historyIndex > 0) {
            historyIndex--;
            applyHistoryState(historyStack[historyIndex]);
            updateHistoryButtons();
        }
    });
    
    document.getElementById('redo-btn').addEventListener('click', () => {
        if (historyIndex < historyStack.length - 1) {
            historyIndex++;
            applyHistoryState(historyStack[historyIndex]);
            updateHistoryButtons();
        }
    });
    // --- END HISTORY STACK ---
`;

// Insert history logic before Component Mapping
content = content.replace('// 4. Comprehensive Component Mapping', historyLogic + '\n    // 4. Comprehensive Component Mapping');

// Update text editing to push state on blur
content = content.replace(
    "el.addEventListener('click', e => {\n                    e.preventDefault(); e.stopPropagation();\n                });",
    "el.addEventListener('click', e => {\n                    e.preventDefault(); e.stopPropagation();\n                });\n                el.addEventListener('blur', pushState);"
);

// Update image edit to push state on apply
content = content.replace(
    "closeImageModal();\n    });\n    document.getElementById('modal-input')",
    "closeImageModal();\n        pushState();\n    });\n    document.getElementById('modal-input')"
);

// Add change listeners to colors for state push
const colorListeners = `
    document.getElementById('live-accent-1').addEventListener('change', pushState);
    document.getElementById('live-accent-2').addEventListener('change', pushState);
    document.getElementById('live-dark').addEventListener('change', pushState);
    document.getElementById('live-light').addEventListener('change', pushState);
    document.getElementById('live-white').addEventListener('change', pushState);
`;
content = content.replace('// Image Modal Listeners', colorListeners + '\n    // Image Modal Listeners');

// Update preset load to push state
content = content.replace(
    "applyColors(pColors);\n        });",
    "applyColors(pColors);\n            pushState();\n        });"
);

// Add initial pushState
content = content.replace('updateOverlayPositions();', 'updateOverlayPositions();\n    setTimeout(pushState, 800);');

fs.writeFileSync(file, content);
console.log('History system injected successfully!');
