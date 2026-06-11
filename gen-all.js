const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'src', 'pages');
const L = [];
const write = (name, lines) => { const fp = path.join(dir, name); fs.writeFileSync(fp, lines.join('
')); console.log('Written: ' + name); };
