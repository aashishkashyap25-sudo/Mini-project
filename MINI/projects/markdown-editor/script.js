const markdownInput = document.getElementById('markdownInput');
const previewOutput = document.getElementById('previewOutput');
const clearBtn = document.getElementById('clearBtn');

// Default Content
const defaultMarkdown = `# Welcome to Markdown Editor

This is a **simple** live preview editor.

## Features
- Real-time rendering
- **Bold** and *Italic* text
- Code snippets: \`console.log('Hello')\`
- Clean design

Start typing on the left to see changes!
`;

markdownInput.value = defaultMarkdown;

function parseMarkdown(text) {
    let html = text
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
        .replace(/\*(.*)\*/gim, '<em>$1</em>')
        .replace(/`(.*)`/gim, '<code>$1</code>')
        .replace(/^\- (.*$)/gim, '<ul><li>$1</li></ul>')
        .replace(/\n$/gim, '<br>');

    // Basic fix for consecutive list items
    html = html.replace(/<\/ul>\s*<ul>/gim, '');
    
    return html.trim().split('\n').map(line => {
        if (!line.startsWith('<h') && !line.startsWith('<ul')) {
            return `<p>${line}</p>`;
        }
        return line;
    }).join('');
}

function updatePreview() {
    const text = markdownInput.value;
    previewOutput.innerHTML = parseMarkdown(text);
    localStorage.setItem('markdown-content', text);
}

markdownInput.addEventListener('input', updatePreview);

clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear the editor?')) {
        markdownInput.value = '';
        updatePreview();
    }
});

// Load saved content
const saved = localStorage.getItem('markdown-content');
if (saved) markdownInput.value = saved;

updatePreview();
