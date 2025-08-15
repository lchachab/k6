import http from 'k6/http';

export const options = {
    thresholds: {
        http_req_duration: ['p(95)<1000'],
        'http_req_duration{status:200}': ['p(95)<1000'],
        'http_req_duration{status:201}': ['p(95)<1000']
    }
}

export default function () {
    http.get('https://6392137a83e9477aa482728429f79d54.api.mockbin.io/');
    http.get('https://0b7ed276044941a3b5d8e68993e68943.api.mockbin.io?mocky-delay=3000ms');
}