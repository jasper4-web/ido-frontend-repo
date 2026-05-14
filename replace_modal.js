const fs = require('fs');
const file = '/Users/jaspersmind/antigrav projects/scratch/ido-frontend-repo/visual-editor.js';
let content = fs.readFileSync(file, 'utf8');

// 1. Replace modal HTML
const oldModalStart = "    const modal = document.createElement('div');\\n    modal.id = 'img-edit-modal';";
const oldModalEnd = "    document.body.appendChild(modal);";

const newModalHtml = `
    const modal = document.createElement('div');
    modal.id = 'img-edit-modal';
    modal.innerHTML = \\\`
        <div class="modal-glass" id="img-modal-glass" style="max-width: 800px; width: 90vw; padding: 0; display: flex; flex-direction: column;">
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; border-bottom: 1px solid rgba(255,255,255,0.1);">
                <h3 style="margin:0; font-size: 18px; color: #c1aa85;">Media Manager</h3>
                <div class="media-tabs" style="display: flex; gap: 8px; background: rgba(0,0,0,0.5); padding: 4px; border-radius: 8px;">
                    <button class="tab-btn active" data-tab="upload" style="background: rgba(255,255,255,0.1); border: none; color: #fff; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 14px;">Upload & Crop</button>
                    <button class="tab-btn" data-tab="library" style="background: transparent; border: none; color: #aaa; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 14px;">Library</button>
                </div>
            </div>
            
            <div id="tab-content-upload" style="padding: 24px;">
                <div id="media-drop-zone" style="border: 2px dashed rgba(255,255,255,0.2); border-radius: 12px; padding: 40px; text-align: center; cursor: pointer; transition: all 0.2s; background: rgba(0,0,0,0.2);">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c1aa85" stroke-width="2" style="margin-bottom: 12px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                    <div style="font-size: 16px; font-weight: 500;">Drag & Drop image to upload</div>
                    <div style="font-size: 13px; color: #888; margin-top: 4px;">or click to browse</div>
                    <input type="file" id="media-file-input" accept="image/*" style="display: none;">
                </div>
                
                <div id="media-crop-zone" style="display: none; flex-direction: column; gap: 16px;">
                    <div style="width: 100%; height: 400px; background: #000; border-radius: 8px; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                        <img id="media-crop-img" src="" style="max-width: 100%; max-height: 100%; display: block;">
                    </div>
                </div>
            </div>
            
            <div id="tab-content-library" style="padding: 24px; display: none; height: 448px; overflow-y: auto;">
                <div id="media-library-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 16px;">
                    <!-- Thumbs go here -->
                </div>
            </div>
            
            <div style="padding: 20px 24px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: flex-end; gap: 12px; background: rgba(0,0,0,0.3);">
                <button class="modal-btn btn-cancel" id="modal-cancel">Cancel</button>
                <button class="modal-btn btn-apply" id="modal-apply" disabled>Upload & Apply</button>
            </div>
        </div>
    \\\`;
    document.body.appendChild(modal);

    const cropperCss = document.createElement('link');
    cropperCss.rel = 'stylesheet';
    cropperCss.href = 'https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.css';
    document.head.appendChild(cropperCss);

    const cropperJs = document.createElement('script');
    cropperJs.src = 'https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.js';
    document.head.appendChild(cropperJs);
`;

const startIndex = content.indexOf("    const modal = document.createElement('div');\n    modal.id = 'img-edit-modal';");
const endIndex = content.indexOf("    document.body.appendChild(modal);", startIndex) + "    document.body.appendChild(modal);".length;
content = content.substring(0, startIndex) + newModalHtml + content.substring(endIndex);

// 2. Replace Image Modal Listeners block
const oldLogicStart = "// Image Modal Listeners";
const oldLogicEnd = "    const overlayContainer = document.createElement('div');";

const newLogicHtml = `// Media Manager Logic
    let currentEditingImage = null;
    let cropperInstance = null;
    let currentAspectRatio = 1;

    document.getElementById('modal-cancel').addEventListener('click', closeImageModal);
    
    function cleanUrl(url) {
        if (!url) return '';
        if (url.startsWith('http')) {
            try {
                const u = new URL(url);
                if (u.origin === window.location.origin) { url = u.pathname + u.search + u.hash; }
            } catch(e) {}
        }
        if (url.startsWith('/preview/')) url = url.substring(9);
        if (url.startsWith('/')) url = url.substring(1);
        return url;
    }

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.classList.remove('active');
                b.style.background = 'transparent';
                b.style.color = '#aaa';
            });
            e.target.classList.add('active');
            e.target.style.background = 'rgba(255,255,255,0.1)';
            e.target.style.color = '#fff';
            
            const tab = e.target.getAttribute('data-tab');
            document.getElementById('tab-content-upload').style.display = tab === 'upload' ? 'block' : 'none';
            document.getElementById('tab-content-library').style.display = tab === 'library' ? 'block' : 'none';
            
            if (tab === 'library') loadMediaLibrary();
        });
    });

    // Upload & Crop Zone
    const dropZone = document.getElementById('media-drop-zone');
    const fileInput = document.getElementById('media-file-input');
    const cropZone = document.getElementById('media-crop-zone');
    const cropImg = document.getElementById('media-crop-img');
    const applyBtn = document.getElementById('modal-apply');

    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.style.background = 'rgba(255,255,255,0.05)'; });
    dropZone.addEventListener('dragleave', () => dropZone.style.background = 'rgba(0,0,0,0.2)');
    dropZone.addEventListener('drop', e => {
        e.preventDefault();
        dropZone.style.background = 'rgba(0,0,0,0.2)';
        if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
    });
    fileInput.addEventListener('change', e => {
        if (e.target.files.length) handleFile(e.target.files[0]);
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            dropZone.style.display = 'none';
            cropZone.style.display = 'flex';
            cropImg.src = e.target.result;
            
            if (cropperInstance) cropperInstance.destroy();
            // Wait for Cropper to be loaded (we injected the script)
            const initCropper = () => {
                if (typeof Cropper !== 'undefined') {
                    cropperInstance = new Cropper(cropImg, {
                        aspectRatio: currentAspectRatio,
                        viewMode: 1,
                        autoCropArea: 1,
                        background: false
                    });
                    applyBtn.disabled = false;
                } else { setTimeout(initCropper, 100); }
            };
            initCropper();
        };
        reader.readAsDataURL(file);
    }

    applyBtn.addEventListener('click', async () => {
        if (!cropperInstance) return;
        applyBtn.textContent = 'Uploading...';
        applyBtn.disabled = true;
        
        cropperInstance.getCroppedCanvas().toBlob(async (blob) => {
            const formData = new FormData();
            formData.append('media', blob, 'cropped.jpg');
            
            try {
                const token = localStorage.getItem('adminToken');
                const res = await fetch('/api/upload', {
                    method: 'POST',
                    headers: { 'Authorization': \`Bearer \${token}\` },
                    body: formData
                });
                if (res.ok) {
                    const data = await res.json();
                    applyImageToDom(data.url);
                } else { alert("Upload failed"); }
            } catch(e) { console.error(e); }
            
            applyBtn.textContent = 'Upload & Apply';
            closeImageModal();
            pushState();
        }, 'image/jpeg', 0.9);
    });

    function applyImageToDom(url) {
        if (!currentEditingImage) return;
        const clean = cleanUrl(url);
        if (currentEditingImage.tagName === 'IMG') {
            currentEditingImage.src = clean;
        } else {
            currentEditingImage.style.backgroundImage = \`url('\${clean}')\`;
        }
    }

    async function loadMediaLibrary() {
        const grid = document.getElementById('media-library-grid');
        grid.innerHTML = '<div style="color:#888;">Loading...</div>';
        try {
            const token = localStorage.getItem('adminToken');
            const res = await fetch('/api/media', { headers: { 'Authorization': \`Bearer \${token}\` } });
            if (res.ok) {
                const urls = await res.json();
                grid.innerHTML = '';
                if (urls.length === 0) grid.innerHTML = '<div style="color:#888;">No uploaded media yet.</div>';
                urls.forEach(url => {
                    const thumb = document.createElement('div');
                    thumb.style.cssText = \`aspect-ratio: 1; background-image: url('\${url}'); background-size: cover; background-position: center; border-radius: 8px; cursor: pointer; border: 2px solid transparent;\`;
                    thumb.onclick = () => {
                        applyImageToDom(url);
                        closeImageModal();
                        pushState();
                    };
                    grid.appendChild(thumb);
                });
            }
        } catch(e) { grid.innerHTML = '<div style="color:red;">Failed to load library</div>'; }
    }

    function openImageModal(imgElement) {
        currentEditingImage = imgElement;
        
        // Calculate Aspect Ratio
        const rect = imgElement.getBoundingClientRect();
        currentAspectRatio = rect.width / rect.height;
        if (!currentAspectRatio || !isFinite(currentAspectRatio)) currentAspectRatio = 1;
        
        // Reset Modal
        dropZone.style.display = 'block';
        cropZone.style.display = 'none';
        applyBtn.disabled = true;
        if (cropperInstance) { cropperInstance.destroy(); cropperInstance = null; }
        document.getElementById('media-file-input').value = '';
        
        // Switch to upload tab
        document.querySelector('.tab-btn[data-tab="upload"]').click();
        
        const modalEl = document.getElementById('img-edit-modal');
        const glassEl = document.getElementById('img-modal-glass');
        modalEl.style.display = 'flex'; void modalEl.offsetWidth;
        modalEl.style.opacity = '1'; glassEl.style.transform = 'translateY(0)';
    }

    function closeImageModal() {
        const modalEl = document.getElementById('img-edit-modal');
        const glassEl = document.getElementById('img-modal-glass');
        modalEl.style.opacity = '0'; glassEl.style.transform = 'translateY(20px)';
        setTimeout(() => { modalEl.style.display = 'none'; currentEditingImage = null; }, 300);
    }
`;

const logicStartIndex = content.indexOf("// Image Modal Listeners");
const logicEndIndex = content.indexOf("    const overlayContainer = document.createElement('div');");

if (logicStartIndex !== -1 && logicEndIndex !== -1) {
    content = content.substring(0, logicStartIndex) + newLogicHtml + content.substring(logicEndIndex);
    fs.writeFileSync(file, content);
    console.log("Successfully replaced image modal and logic!");
} else {
    console.log("Error: could not find indices");
}

