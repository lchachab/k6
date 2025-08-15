import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    //To simulate a scenario where an aplication experiences a sudden and enormous increase in users, way beyond its normal traffic, without a significant ramp-up time
    //A short duration with an abrupt increase in usuers to a peak level, followed by a swift decrease back to zero
    //target?? Four times what you have for the stress test is a good start point for such a spike test
    stages: [
        { duration: '2m', target: 10000 },
        { duration: '30s', target: 0 },
    ]
};

export default function () {
    http.get('https://quickpizza.grafana.com/test.k6.io/');
    sleep(1);
}