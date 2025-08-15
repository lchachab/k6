import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    //Only one stage for long duration of the test and high number of users
    //We need to closely monitor the application and notice the point when the error rate is very high or the response times unacceptable
    //The duration of a breakpoint test is indefinite, often requiring manual intervention to stop based on application performance metrics and behavior
    //Ensure that the application has already successfully undergone load and stress testin to establish a performance baseline
    stages: [
        { duration: '2h', target: 20000 },
    ]
};

export default function () {
    http.get('https://quickpizza.grafana.com/test.k6.io/');
    sleep(1);
}