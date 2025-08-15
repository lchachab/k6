import http from 'k6/http';
import { sleep, check, group } from 'k6';

export const options = {
    thresholds: {
        http_req_duration: ['p(95)<250']
    }
}

export default function () {
    group('Main pages', function(){
        let res = http.get('https://test.k6.io/');
        check(res, { 'status is 200': (r) => r.status === 200 });

        group('Assets', function(){
            http.get('https://quickpizza.grafana.com/test.k6.io/static/css/site.css');
            http.get('chrome-extension://aeblfdkhhhdcdjpifhhbdiojplfjncoa/inline/injected.js');
        })
    })

    group('New pages', function(){
        http.get('https://quickpizza.grafana.com/news.php')
    })
    sleep(1);

}
