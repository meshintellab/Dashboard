const fs = require('fs');
const path = require('path');

try {
  const assetsDir = path.join(__dirname, 'dist', 'client', 'assets');
  const files = fs.readdirSync(assetsDir);
  const indexJs = files.find(f => f.startsWith('index-') && f.endsWith('.js'));
  const cssFiles = files.filter(f => f.endsWith('.css')).map(f => `<link rel="stylesheet" href="/assets/${f}">`).join('\n    ');
  
  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MeshIntellab</title>
    ${cssFiles}
    <script>
      window.__TSR__ = {
        matches: [],
        streamedValues: {}
      };
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/assets/${indexJs}"></script>
  </body>
</html>`;
  
  fs.writeFileSync(path.join(__dirname, 'dist', 'client', 'index.html'), html);
  console.log('Created index.html in dist/client');

  // Now flatten it
  const distClient = path.join(__dirname, 'dist', 'client');
  const distTemp = path.join(__dirname, 'dist_temp');
  const distFinal = path.join(__dirname, 'dist');
  
  fs.cpSync(distClient, distTemp, {recursive: true});
  fs.rmSync(distFinal, {recursive: true, force: true});
  fs.renameSync(distTemp, distFinal);
  
  console.log('Successfully generated static index.html and moved files to dist');
} catch(e) {
  console.error("Error during static extraction:", e);
}