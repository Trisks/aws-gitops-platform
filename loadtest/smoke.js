import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export const options = {
  stages: [
    { duration: '30s', target: 20 },  // ramp up
    { duration: '2m',  target: 50 },  // sustained load (triggers HPA)
    { duration: '30s', target: 0 },   // ramp down
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],     // < 1% errors (0% target during rolling updates)
    http_req_duration: ['p(95)<500'],   // 95% of requests under 500ms
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/work?iters=25000`);
  check(res, {
    'status is 200': (r) => r.status === 200,
  });
  sleep(0.1);
}
