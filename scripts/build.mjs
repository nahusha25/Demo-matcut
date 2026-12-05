import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import * as esbuild from 'esbuild-wasm';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const assetsDir = path.join(distDir, 'assets');
const publicDir = path.join(root, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

async function buildAll() {
  fs.mkdirSync(assetsDir, { recursive: true });
  copyDir(publicDir, distDir);

  // 1. Compile CSS with Tailwind v3 + PostCSS
  const cssIn = fs.readFileSync(path.join(root, 'src', 'index.css'), 'utf8');
  const cssResult = await postcss([tailwindcss('./tailwind.config.js'), autoprefixer]).process(
    cssIn,
    { from: path.join(root, 'src', 'index.css'), to: path.join(assetsDir, 'index.css') }
  );
  fs.writeFileSync(path.join(assetsDir, 'index.css'), cssResult.css);

  // 2. Bundle JS/TSX with esbuild-wasm
  await esbuild.build({
    entryPoints: [path.join(root, 'src', 'main.tsx')],
    bundle: true,
    minify: true,
    sourcemap: false,
    format: 'esm',
    target: ['es2020'],
    jsx: 'automatic',
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    outfile: path.join(assetsDir, 'index.js'),
    loader: { '.tsx': 'tsx', '.ts': 'ts' },
    plugins: [
      {
        name: 'ignore-css',
        setup(build) {
          build.onResolve({ filter: /\.css$/ }, (args) => ({
            path: args.path,
            namespace: 'ignore-css',
          }));
          build.onLoad({ filter: /.*/, namespace: 'ignore-css' }, () => ({
            contents: '',
            loader: 'js',
          }));
        },
      },
    ],
  });

  // 3. Emit dist/index.html
  const html = fs
    .readFileSync(path.join(root, 'index.html'), 'utf8')
    .replace(
      '</head>',
      '  <link rel="stylesheet" href="/assets/index.css" />\n  </head>'
    )
    .replace(
      '<script type="module" src="/src/main.tsx"></script>',
      '<script type="module" src="/assets/index.js"></script>'
    );
  fs.writeFileSync(path.join(distDir, 'index.html'), html);
  console.log('Build complete -> dist/');
}

function startServer(port = 4173) {
  const indexHtml = path.join(distDir, 'index.html');
  const server = http.createServer((req, res) => {
    let rawPath = '/';
    try {
      rawPath = decodeURIComponent((req.url || '/').split('?')[0]);
    } catch {
      res.writeHead(400);
      res.end('Bad Request');
      return;
    }

    const relPath = rawPath === '/' ? 'index.html' : rawPath.replace(/^\/+/, '');
    let filePath = path.resolve(distDir, relPath);

    // Prevent path traversal outside distDir
    if (filePath !== distDir && !filePath.startsWith(distDir + path.sep)) {
      filePath = indexHtml;
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = indexHtml;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    fs.createReadStream(filePath).pipe(res);
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Preview server running at http://127.0.0.1:${port}`);
  });
}

const args = process.argv.slice(2);
if (!args.includes('--serve-only')) {
  await buildAll();
}
if (args.includes('--serve') || args.includes('--serve-only')) {
  startServer(4173);
}
