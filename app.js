const http = require('http');
const { exec } = require('child_process');
const fs = require('fs');
 
http.createServer((req, res) => {
 
    // Serve the HTML page
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(fs.readFileSync('index.html'));
    }
 
    // Run python script and return output
    else if (req.url === '/run') {
        exec('python script.py', (error, stdout, stderr) => {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ output: stdout || stderr || error.message }));
        });
    }
 
}).listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});