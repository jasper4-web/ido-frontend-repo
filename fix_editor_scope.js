const fs = require('fs');
const file = '/Users/jaspersmind/antigrav projects/scratch/ido-frontend-repo/visual-editor.js';
const lines = fs.readFileSync(file, 'utf8').split('\n');

const startIndex = lines.findIndex(l => l.includes('// --- PRESET LOGIC ---'));
if (startIndex !== -1) {
    const presetLogicLines = lines.slice(startIndex);
    const earlierLines = lines.slice(0, startIndex);
    
    // Find the end of initVisualEditor which is right before setTimeout
    const setTimeoutIndex = earlierLines.findIndex(l => l.includes('setTimeout(initVisualEditor, 500);'));
    
    // The closing brace for initVisualEditor is right above setTimeoutIndex
    let insertIndex = setTimeoutIndex - 1;
    while(insertIndex > 0 && !earlierLines[insertIndex].includes('}')) {
        insertIndex--;
    }
    
    if (insertIndex > 0) {
        // Insert preset logic before the closing brace
        const newLines = [
            ...earlierLines.slice(0, insertIndex),
            ...presetLogicLines,
            earlierLines[insertIndex], // The closing brace `}`
            ...earlierLines.slice(insertIndex + 1)
        ];
        
        fs.writeFileSync(file, newLines.join('\n'));
        console.log('Fixed scope successfully!');
    } else {
        console.log('Could not find injection point');
    }
} else {
    console.log('Preset logic not found');
}
