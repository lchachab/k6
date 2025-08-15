import http from 'k6/http';
import { check } from 'k6';

export const options = {
    vus: 10,
    duration: '10s',
    thresholds: {
        http_req_duration: ['p(90)<110'],
        http_req_duration: ['max<2000'],
        http_req_failed: ['rate<0.1'],
        http_reqs: ['count>100'],
        http_reqs: ['rate>90'],
        vus: ['value>9']
    }
}

export default function () {
    const res = http.get('https://quickpizza.grafana.com/test.k6.io/');
    //console.log(res.status);
    check(res, {
        'status is 200': (r) => r.status === 200,
        'Page is startpage': (r) => r.body.includes('Note that this is a shared testing environment')
    });
}