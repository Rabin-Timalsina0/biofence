const fs = require('fs');
const path = require('path');

const colorMap = {
  '#0d1117': '#f6f8fa',
  '#161b22': '#ffffff',
  '#30363d': '#d0d7de',
  '#c9d1d9': '#24292f',
  '#8b949e': '#57606a',
  '#58a6ff': '#0969da',
  'rgba(88, 166, 255': 'rgba(9, 105, 218',
  'rgba(255,255,255,0.05)': 'rgba(0,0,0,0.05)',
  'rgba(255, 255, 255, 0.05)': 'rgba(0, 0, 0, 0.05)',
  'rgba(13, 17, 23, 0.95)': 'rgba(255, 255, 255, 0.95)',
  'rgba(255,255,255,0.1)': 'rgba(0,0,0,0.1)',
  'rgba(255, 255, 255, 0.1)': 'rgba(0, 0, 0, 0.1)',
  "'#000'": "'transparent'", // only replace '#000' strings specifically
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
