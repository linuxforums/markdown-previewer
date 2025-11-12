const editor = document.getElementById('editor');
const preview = document.getElementById('preview');
const clearBtn = document.getElementById('clearBtn');
const exampleBtn = document.getElementById('exampleBtn');
const exportBtn = document.getElementById('exportBtn');
const copyBtn = document.getElementById('copyBtn');
const statusText = document.getElementById('statusText');
const wordCount = document.getElementById('wordCount');

const exampleMarkdown = `# Welcome to Markdown Previewer

## Features

- **Real-time preview** - See your changes instantly
- **Syntax highlighting** - Beautiful code blocks
- **Export options** - Download or copy HTML

## Code Example

\`\`\`javascript
function greet(name) {
    return \`Hello, \${name}!\`;
}

console.log(greet('World'));
\`\`\`

## Lists

1. First item
2. Second item
3. Third item

## Links and Images

[GitHub](https://github.com/linuxforums)

## Blockquotes

> This is a blockquote
> It can span multiple lines

## Tables

| Feature | Status |
|---------|--------|
| Preview | ✅ |
| Export | ✅ |
| Copy | ✅ |

## Emphasis

*Italic text*
**Bold text**
***Bold and italic***

---

Happy writing! 🎉`;

editor.addEventListener('input', () => {
    updatePreview();
    updateWordCount();
});

updatePreview();
updateWordCount();

function updatePreview() {
    const markdown = editor.value;
    if (markdown.trim() === '') {
        preview.innerHTML = '<p class="placeholder">Preview will appear here...</p>';
        return;
    }
    
    try {
        const html = marked.parse(markdown);
        preview.innerHTML = html;
    } catch (error) {
        preview.innerHTML = `<p class="error">Error parsing markdown: ${error.message}</p>`;
    }
}

function updateWordCount() {
    const text = editor.value.trim();
    const words = text ? text.split(/\s+/).filter(word => word.length > 0).length : 0;
    wordCount.textContent = `${words} words`;
}

clearBtn.addEventListener('click', () => {
    editor.value = '';
    updatePreview();
    updateWordCount();
    showStatus('Cleared', 'success');
    editor.focus();
});

exampleBtn.addEventListener('click', () => {
    editor.value = exampleMarkdown;
    updatePreview();
    updateWordCount();
    showStatus('Example loaded', 'success');
});

exportBtn.addEventListener('click', () => {
    const markdown = editor.value;
    if (!markdown.trim()) {
        showStatus('No content to export', 'error');
        return;
    }
    
    try {
        const html = marked.parse(markdown);
        const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown Export</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/github-markdown-css/5.2.0/github-markdown.min.css">
    <style>
        body {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
    </style>
</head>
<body class="markdown-body">
${html}
</body>
</html>`;
        
        const blob = new Blob([fullHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'markdown-export.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showStatus('Exported!', 'success');
    } catch (error) {
        showStatus(`Error: ${error.message}`, 'error');
    }
});

copyBtn.addEventListener('click', () => {
    const markdown = editor.value;
    if (!markdown.trim()) {
        showStatus('No content to copy', 'error');
        return;
    }
    
    try {
        const html = marked.parse(markdown);
        if (navigator.clipboard) {
            navigator.clipboard.writeText(html).then(() => {
                showStatus('HTML copied to clipboard!', 'success');
            });
        } else {
            const textarea = document.createElement('textarea');
            textarea.value = html;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showStatus('HTML copied to clipboard!', 'success');
        }
    } catch (error) {
        showStatus(`Error: ${error.message}`, 'error');
    }
});

function showStatus(message, type = '') {
    statusText.textContent = message;
    statusText.className = `status-text ${type}`;
    
    setTimeout(() => {
        statusText.textContent = 'Ready';
        statusText.className = 'status-text';
    }, 3000);
}

