// Name: Juliana Marie D. Espenocilla
// Section: 4-BSIT C
// Activity: N4 - Basic HTTP Server
// Date: December 2026

const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(`
            <h1>Home Page</h1>
            <p>Juliana Marie D. Espenocilla</p>
            <p>4-BSIT C</p>
        `);

    }

    else if (req.url === "/about") {

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(`
            <h1>About Me</h1>
            <p>Hello! I am Juliana Marie D. Espenocilla.</p>
            <p>I am a BSIT student.</p>
            <p>My skill is designing UI design.</p>
        `);

    }

    else if (req.url === "/contact") {

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(`
            <h1>Contact Page</h1>
            <p>Email: julianaespenocilla@example.com</p>
            <p>Contact Number: 09123456789</p>
        `);

    }

    else {

        res.writeHead(404, {
            "Content-Type": "text/html"
        });

        res.end(`
            <h1>404 Page Not Found</h1>
        `);

    }

});

server.listen(8000, () => {
    console.log("Server running on port 8000");
});