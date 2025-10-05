const http = require('http');
const getFile = require('./loadFile');
const handleError = require('./error');

module.exports = http.createServer((req, res) => {

    // routing
    if (req.url === '/') {
        getFile('./page/mian.html')
            .then(data => {
                res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(data);
            })
            .catch(err => {
                // res.end(`An error occurred ${err}`);
                res.statusCode = 500;
                handleError(err);
            });
    }
    else if (req.url === '/about') {
        getFile('./page/about.html')
            .then(data => {
                res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(data);
            })
            .catch(err => {
                // res.end(`An error occurred ${err}`);
                res.statusCode = 500;
                handleError(err);
            });
    }
    else if (req.url === '/form') {
        getFile('./page/form.html')
            .then(data => {
                res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(data);
            })
            .catch(err => {
                // res.end(`An error occurred ${err}`);
                res.statusCode = 500;
                handleError(err);
            });
    }
    else {
        getFile('./page/404.html')
            .then(data => {
                res.end(data);
            })
            .catch(err => {
                // res.end(`An error occurred ${err}`);
                res.statusCode = 500;
                handleError(err);
            });
    }

    if (req.method === 'POST' && req.url === '/form') {
        let name = '';

        req.on('data', chunk => {
            name += chunk.toString();
        });

        req.on('end', () => {
            res.end(name);
        });
    }
}); 
