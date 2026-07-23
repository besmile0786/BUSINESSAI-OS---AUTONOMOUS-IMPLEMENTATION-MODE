// BUSINESSAI OS — K6 PRODUCTION LOAD TEST SCRIPT
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 200 },   // Ramp up to 200 VUs
    { duration: '3m', target: 1000 },  // Sustained peak load 1,000 VUs
    { duration: '1m', target: 0 },     // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],  // 95% of requests must complete under 800ms
    http_req_failed: ['rate<0.01'],     // Error rate must remain under 1%
  },
};

export default function () {
  const res = http.get('https://api.businessaios.com/v1/crm/contacts');
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
