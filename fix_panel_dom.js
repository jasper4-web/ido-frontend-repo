const fs = require('fs');
const file = '/Users/jaspersmind/antigrav projects/scratch/ido-frontend-repo/visual-editor.js';
let content = fs.readFileSync(file, 'utf8');

// The HTML starts at around line 146
// We need to extract the #color-panel div and append it to document.body separately.

const panelStart = content.indexOf('<div id="color-panel">');
const panelEndString = '</div>\n        </div>\n        <button id="save-visual-btn">Publish Live</button>';
const panelEnd = content.indexOf(panelEndString);

if (panelStart !== -1 && panelEnd !== -1) {
    const colorPanelHtml = content.substring(panelStart, panelEnd + 6); // +6 for '</div>'
    // Actually the panelEndString includes `</div>\n        </div>`. The first </div> closes #color-panel. The second closes .color-toggle-group.
    // Let's use regex or just simple string replacement
    
    // Replace the color panel inside the toolbar with nothing
    content = content.substring(0, panelStart) + content.substring(panelStart + colorPanelHtml.length - 6); 
    // wait, colorPanelHtml.length - 6 leaves the `</div>` that closes `.color-toggle-group`.
    // Let's be precise.
}

