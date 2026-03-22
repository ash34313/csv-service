require('dotenv').config();
const http = require('http');
const loadCSV = require('./csvLoader');
const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    if (req.url === '/people') {
        try {
            const people = await loadCSV('data.csv');
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(people));
        } catch (err) {
            res.writeHead(500);
            res.end('Internal Server Error');
        }
    }
    else{
        res.writeHead(404)
        res.end('Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});