# Performance Test Instructions — FocusHub

## Performance Targets (from NFR Requirements)

| Metric | Target |
|---|---|
| REST API response time | < 500ms (p95) |
| Socket.IO event latency | < 200ms |
| Page load (Lighthouse) | Score ≥ 80 |
| bcrypt hash time | ~250ms (cost 12) |

## Tool: k6 (free, open-source)

```bash
# Install k6
# Windows: winget install k6
# Mac: brew install k6
# Linux: https://k6.io/docs/get-started/installation/
```

## Load Test: Auth Endpoints

```js
// perf-tests/auth-load.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 20,           // 20 virtual users
  duration: '30s',   // 30 second test
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% under 500ms
    http_req_failed: ['rate<0.01'],    // < 1% error rate
  },
};

export default function () {
  const res = http.post('http://localhost:5000/api/auth/login', JSON.stringify({
    email: 'loadtest@test.com',
    password: 'password123',
  }), { headers: { 'Content-Type': 'application/json' } });

  check(res, {
    'status is 200 or 401': (r) => [200, 401].includes(r.status),
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  sleep(1);
}
```

```bash
k6 run perf-tests/auth-load.js
```

## Load Test: Room List

```js
// perf-tests/rooms-load.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 50,
  duration: '30s',
  thresholds: { http_req_duration: ['p(95)<500'] },
};

export default function () {
  const res = http.get('http://localhost:5000/api/rooms', {
    headers: { Authorization: `Bearer ${__ENV.JWT_TOKEN}` },
  });
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(0.5);
}
```

```bash
JWT_TOKEN=<your-token> k6 run perf-tests/rooms-load.js
```

## Frontend Lighthouse Audit

```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Run audit (client must be running)
lighthouse http://localhost:5173 --output html --output-path ./lighthouse-report.html

# Open report
open lighthouse-report.html
```

Target scores:
- Performance: ≥ 80
- Accessibility: ≥ 85
- Best Practices: ≥ 90
- SEO: ≥ 80

## Socket.IO Latency Test

```js
// perf-tests/socket-latency.js
const { io } = require('socket.io-client');

const socket = io('http://localhost:5000', { auth: { token: process.env.JWT_TOKEN } });
const latencies = [];

socket.on('connect', () => {
  let count = 0;
  const interval = setInterval(() => {
    const start = Date.now();
    socket.emit('join-room', { roomId: 1 });
    socket.once('room:user-joined', () => {
      latencies.push(Date.now() - start);
      if (++count >= 100) {
        clearInterval(interval);
        const avg = latencies.reduce((a, b) => a + b, 0) / latencies.length;
        const p95 = latencies.sort((a, b) => a - b)[Math.floor(latencies.length * 0.95)];
        console.log(`Avg: ${avg.toFixed(0)}ms, P95: ${p95}ms`);
        // Target: P95 < 200ms
        socket.disconnect();
      }
    });
  }, 100);
});
```

```bash
JWT_TOKEN=<token> node perf-tests/socket-latency.js
```
