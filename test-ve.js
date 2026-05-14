const fs = require('fs');
let code = fs.readFileSync('visual-editor.js', 'utf8');

// Mock browser environment
global.window = {
    self: 1, top: 2,
    location: { origin: 'http://localhost' },
    addEventListener: () => {},
    getComputedStyle: () => ({ opacity: '1', display: 'block' }),
    scrollY: 0, scrollX: 0
};
global.document = {
    createElement: () => ({ style: {}, classList: { toggle: ()=>{} }, addEventListener: ()=>{} }),
    getElementById: (id) => {
        if (id === 'live-accent-1') return { addEventListener: ()=>{}, value: '' };
        if (id === 'live-accent-2') return { addEventListener: ()=>{}, value: '' };
        if (id === 'live-dark') return { addEventListener: ()=>{}, value: '' };
        if (id === 'live-light') return { addEventListener: ()=>{}, value: '' };
        if (id === 'live-white') return { addEventListener: ()=>{}, value: '' };
        return { style: {}, classList: { toggle: ()=>{} }, addEventListener: ()=>{} };
    },
    querySelectorAll: () => [],
    addEventListener: () => {},
    body: { appendChild: ()=>{} },
    head: { appendChild: ()=>{} },
    documentElement: { style: { setProperty: ()=>{} } }
};
global.localStorage = { getItem: () => 'token' };
global.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
global.setInterval = () => {};
global.setTimeout = (cb) => cb();

// Strip out DOM parsing parts that would crash due to crude mock
code = code.replace(/document\.getElementById\((.*?)\)/g, "document.getElementById($1) || {style:{}, addEventListener:()=>{}}");

try {
    eval(code);
    console.log("Parsed OK");
    initVisualEditor().then(() => console.log("Init OK")).catch(e => console.error("INIT ERROR:", e));
} catch(e) {
    console.error("GLOBAL ERROR:", e);
}
