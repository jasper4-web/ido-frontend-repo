const fs = require('fs');
const file = '/Users/jaspersmind/antigrav projects/scratch/ido-frontend-repo/visual-editor.js';
let content = fs.readFileSync(file, 'utf8');

const logic = `
    // --- PRESET LOGIC ---
    const DEFAULT_PRESETS = {
        '1': { 'accent-1-color': '#c1aa85', 'accent-2-color': '#929a80', 'dark-color': '#0f100d', 'light-color': '#f4efe5', 'white-color': '#fffaf1' },
        '2': { 'accent-1-color': '#e5c158', 'accent-2-color': '#2c2c2c', 'dark-color': '#ffffff', 'light-color': '#0a0a0a', 'white-color': '#141414' },
        '3': { 'accent-1-color': '#d48a60', 'accent-2-color': '#6b705c', 'dark-color': '#3f3e3a', 'light-color': '#fdfbf7', 'white-color': '#ffffff' }
    };

    let savedPresets = {};

    async function loadPresets() {
        try {
            const res = await fetch(ADMIN_API);
            const data = await res.json();
            if (data['preset-1']) savedPresets['1'] = JSON.parse(data['preset-1']);
            if (data['preset-2']) savedPresets['2'] = JSON.parse(data['preset-2']);
            if (data['preset-3']) savedPresets['3'] = JSON.parse(data['preset-3']);
        } catch(e) {}
    }

    function applyColors(colors) {
        if (!colors) return;
        if (colors['accent-1-color']) { document.getElementById('live-accent-1').value = colors['accent-1-color']; document.documentElement.style.setProperty('--champagne', colors['accent-1-color']); }
        if (colors['accent-2-color']) { document.getElementById('live-accent-2').value = colors['accent-2-color']; document.documentElement.style.setProperty('--sage', colors['accent-2-color']); }
        if (colors['dark-color']) { document.getElementById('live-dark').value = colors['dark-color']; document.documentElement.style.setProperty('--ink', colors['dark-color']); }
        if (colors['light-color']) { document.getElementById('live-light').value = colors['light-color']; document.documentElement.style.setProperty('--ivory', colors['light-color']); }
        if (colors['white-color']) { document.getElementById('live-white').value = colors['white-color']; document.documentElement.style.setProperty('--white', colors['white-color']); }
    }

    document.querySelectorAll('.preset-load').forEach(btn => {
        btn.addEventListener('click', () => {
            const pid = btn.getAttribute('data-preset');
            const pColors = savedPresets[pid] || DEFAULT_PRESETS[pid];
            applyColors(pColors);
        });
    });

    document.querySelectorAll('.preset-save').forEach(btn => {
        btn.addEventListener('click', async () => {
            const pid = btn.getAttribute('data-preset');
            const currentColors = {
                'accent-1-color': document.getElementById('live-accent-1').value,
                'accent-2-color': document.getElementById('live-accent-2').value,
                'dark-color': document.getElementById('live-dark').value,
                'light-color': document.getElementById('live-light').value,
                'white-color': document.getElementById('live-white').value
            };
            
            const originalText = btn.textContent;
            btn.textContent = '⏳';
            
            savedPresets[pid] = currentColors;
            
            try {
                await fetch(ADMIN_API, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
                    body: JSON.stringify([{ key: 'preset-' + pid, type: 'text', value: JSON.stringify(currentColors) }])
                });
                btn.textContent = '✅';
                setTimeout(() => btn.textContent = originalText, 2000);
            } catch(e) {
                btn.textContent = '❌';
                setTimeout(() => btn.textContent = originalText, 2000);
            }
        });
    });

    loadPresets();
    // --- END PRESET LOGIC ---
`;

// Insert it right before the end of the initVisualEditor function
const insertionPoint = content.lastIndexOf('})();');
if (insertionPoint !== -1) {
    content = content.slice(0, insertionPoint) + logic + '\n' + content.slice(insertionPoint);
    fs.writeFileSync(file, content);
    console.log('Appended preset logic to visual-editor.js');
} else {
    console.log('Could not find injection point');
}
