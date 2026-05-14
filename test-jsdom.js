const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const code = fs.readFileSync('visual-editor.js', 'utf8');

const dom = new JSDOM("<!DOCTYPE html><p>Hello world</p>");
global.window = dom.window;
global.document = dom.window.document;
global.localStorage = { getItem: () => 'token' };
global.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve({}) });
global.FileReader = dom.window.FileReader;
global.FormData = dom.window.FormData;
global.setTimeout = (cb) => cb();
global.setInterval = () => {};

try {
    eval(code);
    initVisualEditor().then(() => console.log("Init OK")).catch(e => console.error("INIT ERROR:", e));
} catch(e) {
    console.error("GLOBAL ERROR:", e);
}
