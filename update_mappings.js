const fs = require('fs');

const editorPath = '/Users/jaspersmind/antigrav projects/scratch/ido-frontend-repo/visual-editor.js';
const scriptPath = '/Users/jaspersmind/antigrav projects/scratch/ido-frontend-repo/script.js';

let editorContent = fs.readFileSync(editorPath, 'utf8');
let scriptContent = fs.readFileSync(scriptPath, 'utf8');

const additionalMap = `
        // --- MASS EXHAUSTIVE MAPPING ---
        // Header
        { key: 'header-mark-main', selector: '.site-header .wordmark span', type: 'text' },
        { key: 'header-mark-sub', selector: '.site-header .wordmark small', type: 'text' },
        { key: 'nav-link-1', selector: '.site-nav a:nth-child(1)', type: 'text' },
        { key: 'nav-link-2', selector: '.site-nav a:nth-child(2)', type: 'text' },
        { key: 'nav-link-3', selector: '.site-nav a:nth-child(3)', type: 'text' },
        { key: 'nav-link-4', selector: '.site-nav a:nth-child(4)', type: 'text' },
        { key: 'nav-cta', selector: '.site-nav .nav-cta', type: 'text' },

        // Hero Additional
        { key: 'hero-scene-label', selector: '.scene-label', type: 'text' },
        { key: 'arrival-ribbon-4', selector: '.arrival-ribbon span:nth-child(4)', type: 'text' },
        { key: 'arrival-ribbon-5', selector: '.arrival-ribbon span:nth-child(5)', type: 'text' },

        // Cinema Strip (first 9)
        { key: 'cinema-strip-1', selector: '.strip-track span:nth-child(1)', type: 'text' },
        { key: 'cinema-strip-2', selector: '.strip-track span:nth-child(2)', type: 'text' },
        { key: 'cinema-strip-3', selector: '.strip-track span:nth-child(3)', type: 'text' },
        { key: 'cinema-strip-4', selector: '.strip-track span:nth-child(4)', type: 'text' },
        { key: 'cinema-strip-5', selector: '.strip-track span:nth-child(5)', type: 'text' },
        { key: 'cinema-strip-6', selector: '.strip-track span:nth-child(6)', type: 'text' },
        { key: 'cinema-strip-7', selector: '.strip-track span:nth-child(7)', type: 'text' },
        { key: 'cinema-strip-8', selector: '.strip-track span:nth-child(8)', type: 'text' },
        { key: 'cinema-strip-9', selector: '.strip-track span:nth-child(9)', type: 'text' },

        // Experience Numbers
        { key: 'experience-num-1', selector: '.experience-stack article:nth-child(1) span', type: 'text' },
        { key: 'experience-num-2', selector: '.experience-stack article:nth-child(2) span', type: 'text' },
        { key: 'experience-num-3', selector: '.experience-stack article:nth-child(3) span', type: 'text' },

        // Package Additions
        { key: 'package-num-1', selector: '.package-stage button:nth-child(1) .package-index', type: 'text' },
        { key: 'package-num-2', selector: '.package-stage button:nth-child(2) .package-index', type: 'text' },
        { key: 'package-num-3', selector: '.package-stage button:nth-child(3) .package-index', type: 'text' },
        { key: 'planner-kicker', selector: '.planner-board .panel-kicker', type: 'text' },
        { key: 'planner-title', selector: '.planner-board [data-summary-title]', type: 'text' },
        { key: 'planner-copy', selector: '.planner-board [data-summary-copy]', type: 'text' },
        { key: 'planner-list-1', selector: '.planner-board ol li:nth-child(1)', type: 'text' },
        { key: 'planner-list-2', selector: '.planner-board ol li:nth-child(2)', type: 'text' },
        { key: 'planner-list-3', selector: '.planner-board ol li:nth-child(3)', type: 'text' },

        // Venue Additions
        { key: 'venue-image', selector: '.venue-scene-image', type: 'image' },
        { key: 'venue-cloud-1', selector: '.venue-cloud span:nth-child(1)', type: 'text' },
        { key: 'venue-cloud-2', selector: '.venue-cloud span:nth-child(2)', type: 'text' },
        { key: 'venue-cloud-3', selector: '.venue-cloud span:nth-child(3)', type: 'text' },
        { key: 'venue-cloud-4', selector: '.venue-cloud span:nth-child(4)', type: 'text' },
        { key: 'venue-cloud-5', selector: '.venue-cloud span:nth-child(5)', type: 'text' },
        { key: 'venue-cloud-6', selector: '.venue-cloud span:nth-child(6)', type: 'text' },
        { key: 'venue-cloud-7', selector: '.venue-cloud span:nth-child(7)', type: 'text' },
        { key: 'venue-cloud-8', selector: '.venue-cloud span:nth-child(8)', type: 'text' },
        { key: 'venue-cloud-9', selector: '.venue-cloud span:nth-child(9)', type: 'text' },
        { key: 'venue-cloud-10', selector: '.venue-cloud span:nth-child(10)', type: 'text' },
        { key: 'venue-cloud-11', selector: '.venue-cloud span:nth-child(11)', type: 'text' },
        { key: 'venue-cloud-12', selector: '.venue-cloud span:nth-child(12)', type: 'text' },
        { key: 'venue-cloud-13', selector: '.venue-cloud span:nth-child(13)', type: 'text' },
        { key: 'venue-cloud-14', selector: '.venue-cloud span:nth-child(14)', type: 'text' },
        { key: 'venue-cloud-15', selector: '.venue-cloud span:nth-child(15)', type: 'text' },

        // Timeline
        { key: 'timeline-eyebrow', selector: '.timeline .eyebrow', type: 'text' },
        { key: 'timeline-title', selector: '#timeline-title', type: 'text' },
        { key: 'timeline-num-1', selector: '.timeline-grid article:nth-child(1) span', type: 'text' },
        { key: 'timeline-title-1', selector: '.timeline-grid article:nth-child(1) h3', type: 'text' },
        { key: 'timeline-copy-1', selector: '.timeline-grid article:nth-child(1) p', type: 'text' },
        { key: 'timeline-num-2', selector: '.timeline-grid article:nth-child(2) span', type: 'text' },
        { key: 'timeline-title-2', selector: '.timeline-grid article:nth-child(2) h3', type: 'text' },
        { key: 'timeline-copy-2', selector: '.timeline-grid article:nth-child(2) p', type: 'text' },
        { key: 'timeline-num-3', selector: '.timeline-grid article:nth-child(3) span', type: 'text' },
        { key: 'timeline-title-3', selector: '.timeline-grid article:nth-child(3) h3', type: 'text' },
        { key: 'timeline-copy-3', selector: '.timeline-grid article:nth-child(3) p', type: 'text' },

        // Quote & Footer
        { key: 'quote-phone', selector: '.contact-line a:nth-child(1)', type: 'text' },
        { key: 'quote-email', selector: '.contact-line a:nth-child(2)', type: 'text' },
        { key: 'quote-btn', selector: '.quote-form button[type="submit"]', type: 'text' },
        { key: 'footer-mark-main', selector: '.site-footer .wordmark span', type: 'text' },
        { key: 'footer-mark-sub', selector: '.site-footer .wordmark small', type: 'text' },
        { key: 'footer-copy', selector: '.site-footer p', type: 'text' },
        { key: 'footer-nav-1', selector: '.site-footer nav a:nth-child(1)', type: 'text' },
        { key: 'footer-nav-2', selector: '.site-footer nav a:nth-child(2)', type: 'text' },
        { key: 'footer-nav-3', selector: '.site-footer nav a:nth-child(3)', type: 'text' },
        { key: 'footer-nav-4', selector: '.site-footer nav a:nth-child(4)', type: 'text' }`;

// Inject into editor
const endOfMapIndexEditor = editorContent.indexOf('    ];');
if (endOfMapIndexEditor !== -1) {
    editorContent = editorContent.slice(0, endOfMapIndexEditor) + ',' + additionalMap + '\n' + editorContent.slice(endOfMapIndexEditor);
}

// Inject into script
const endOfMapIndexScript = scriptContent.indexOf('    ];');
if (endOfMapIndexScript !== -1) {
    const additionalMapScript = additionalMap.replace(/, type: 'text' | type: 'image' /g, '');
    scriptContent = scriptContent.slice(0, endOfMapIndexScript) + ',' + additionalMapScript + '\n' + scriptContent.slice(endOfMapIndexScript);
}

fs.writeFileSync(editorPath, editorContent);
fs.writeFileSync(scriptPath, scriptContent);
console.log('MAPPINGS INJECTED');
