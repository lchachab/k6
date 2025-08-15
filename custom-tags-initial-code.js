import http from 'k6/http';
import { Counter } from 'k6/metrics';
import { check, sleep } from 'k6';

export const options = {
    thresholds: {
        http_req_duration: ['p(95)<300'],
        http_errors: ['count==0'],
    }
}

let httpErrors = new Counter('http_errors');

export default function () {
    let res = http.get('https://6392137a83e9477aa482728429f79d54.api.mockbin.io/',);

    if (res.error) {
        httpErrors.add(1);
    }

    check(res, {
        'status is 200': (r) => r.status === 200
    });

    // Submit order
    res = http.get('https://0b7ed276044941a3b5d8e68993e68943.api.mockbin.io?mocky-delay=2000ms',
        {
            tags: {
                page: 'order'
            }
        }
    );

    if (res.error) {
        httpErrors.add(1, { page: 'order' });
    }

    check(res, {
      'status is 201': (r) => r.status === 201
    });

    sleep(1);
}
