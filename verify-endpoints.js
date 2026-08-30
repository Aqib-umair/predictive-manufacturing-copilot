const http = require('http');

const routes = [
  '/',
  '/line-twin',
  '/station-intelligence',
  '/defect-intelligence',
  '/root-cause',
  '/recommendations',
  '/simulation',
  '/production',
];

function fetchRoute(route) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000${route}`, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({ route, statusCode: res.statusCode, length: data.length });
      });
    }).on('error', reject);
  });
}

async function verifyAll() {
  console.log('=== VERIFYING DIGITALTWIN.AI WEB ENDPOINTS ===\n');
  for (const r of routes) {
    const result = await fetchRoute(r);
    console.log(`Route [${result.route}] -> HTTP ${result.statusCode} (${result.length} bytes)`);
    if (result.statusCode !== 200) {
      throw new Error(`Failed route ${result.route} with status ${result.statusCode}`);
    }
  }
  console.log('\n✓ ALL 8 APPLICATION ROUTES RETURNED HTTP 200 OK!');
}

verifyAll().catch(console.error);
