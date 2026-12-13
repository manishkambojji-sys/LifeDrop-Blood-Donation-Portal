import { DEMO_DONORS } from '../src/data/demoData.js';

// Both Vite and the hosted function use this read-only HTTP endpoint.
export default function donorsHandler(request, response) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (request.method !== 'GET') {
    response.statusCode = 405;
    response.setHeader('Allow', 'GET');
    response.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }
  response.end(JSON.stringify(DEMO_DONORS));
}
