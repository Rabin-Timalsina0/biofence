const fs = require('fs');
const path = require('path');

const colorMap = {
  '#0d1117': '#f6f8fa', // App background -> Light gray
  '#161b22': '#ffffff', // Panel background -> White
  '#30363d': '#d0d7de', // Border -> Light gray border
  '#c9d1d9': '#24292f', // Text primary -> Dark text
  '#8b949e': '#57606a', // Text secondary -> Gray text
  '#58a6ff': '#0969da', // Blue accent
  'rgba(88, 166, 255': 'rgba(9, 105, 218',
  'rgba(255,255,255,0.05)': 'rgba(0,0,0,0.05)',
  'rgba(255, 255, 255, 0.05)': 'rgba(0, 0, 0, 0.05)',
  'rgba(13, 17, 23, 0.95)': 'rgba(255, 255, 255, 0.95)',
  'rgba(255,255,255,0.1)': 'rgba(0,0,0,0.1)',
  'rgba(255, 255, 255, 0.1)': 'rgba(0, 0, 0, 0.1)',
  '#000': 'transparent', // iframe background
};

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.css') || fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;
      for (const [oldColor, newColor] of Object.entries(colorMap)) {
        if (content.includes(oldColor)) {
          content = content.split(oldColor).join(newColor);
          modified = true;
        }
      }
      if (modified) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDir(path.join(__dirname, 'src'));
