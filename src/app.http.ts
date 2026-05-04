import http from 'http';
import fs from 'fs';
const server = http.createServer((req, res) => {
    console.log(req.url)
    // res.writeHead(200, { 'Content-Type': 'text/html' });
    // res.write(`<h1>Hello, ${req.url}!</h1>`);
    // res.end();
    // const data = { name: 'John Doe', age: 30, city: 'New York' };
    // res.writeHead(200, { 'Content-Type': 'application/json' });
    // res.write(JSON.stringify(data));
    // res.end();
    if (req.url === '/') {
        const htmlContent = fs.readFileSync("./public/index.html", "utf-8")
        res.writeHead(200, {"Content-Type": "text/html"})
        res.end(htmlContent)
    } else if (req.url === '/css/styles.css') {
        const cssContent = fs.readFileSync("./public/css/styles.css", "utf-8")
        res.writeHead(200, {"Content-Type": "text/css"})
        res.end(cssContent)
    } else if (req.url === '/js/app.js') {
        const jsContent = fs.readFileSync("./public/js/app.js", "utf-8")
        res.writeHead(200, {"content-type": "text/js"})
        res.end(jsContent)
    } else {
        res.writeHead(404, {"Content-Type": "text/html"})
        res.end("<h1>404 Not Found</h1>")
    }

})

server.listen(8080, () => {
    console.log('Server is running on http://localhost:8080');
})