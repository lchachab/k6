import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    //A typical average load test will have a ramp-up period, a steady state, and a ramp-down period. For a test lasting 30 minutes, we can have a ramp-up period of 5 minutes, a steady state of 20 minutes, and a ramp-down period of 5 minutes.
    //The ramp-up period is the period of time it takes to ramp up the load to the target number of virtual users. To give the system time to warm up or auto-scale, allowing for a more realistic simulation
    //The steady state is the period of time it takes to maintain the target number of virtual users.
    //The ramp-down period is the period of time it takes to ramp down the load to 0 virtual users.
    stages: [
        { duration: '5m', target: 100 },
        { duration: '20m', target: 100 },
        { duration: '5m', target: 0 },
    ]
};

export default function () {
    http.get('https://quickpizza.grafana.com/test.k6.io/');
    sleep(1);
    http.get('https://quickpizza.grafana.com/contacts.php');
    sleep(2);
    http.get('https://quickpizza.grafana.com/news.php');
    sleep(2);
}