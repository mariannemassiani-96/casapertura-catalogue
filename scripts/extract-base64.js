const fs = require('fs');
const path = require('path');

const html = fs.readFileSync('catalogue-casapertura_6.html', 'utf8');
const matches = [...html.matchAll(/src="data:image\/([^;]+);base64,([^"]+)"/g)];

fs.mkdirSync('public/images/usines', { recursive: true });

matches.forEach((m, i) => {
  const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
  const buf = Buffer.from(m[2], 'base64');
  const outPath = `public/images/usines/extracted-${i}.${ext}`;
  fs.writeFileSync(outPath, buf);
  console.log(`Extrait : extracted-${i}.${ext} (${buf.length} bytes)`);
});
console.log(`Total : ${matches.length} images extraites`);
