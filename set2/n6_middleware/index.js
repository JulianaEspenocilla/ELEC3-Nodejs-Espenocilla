// Name: Juliana Marie D. Espenocilla
// Section: 4-BSIT C
// Activity: N6 - Middleware
// Date: November 2026

const http = require("http");

let students = [
    { id: 1, name: "Juliana Marie D. Espenocilla" },
    { id: 2, name: "Maria Santos" },
    { id: 3, name: "Pedro Reyes" }
];

// Logger Middleware
function logger(req) {
    console.log(
        `${new Date().toLocaleString()} | ${req.method} | ${req.url}`
    );
}

// JSON Middleware
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {

    // Logger Middleware
    logger(req);

    // GET ALL
    if (req.method === "GET" && req.url === "/api/students") {

        sendJSON(res, 200, students);

    }

    // GET BY ID
    else if (
        req.method === "GET" &&
        req.url.startsWith("/api/students/")
    ) {

        const id = parseInt(req.url.split("/")[3]);

        const student = students.find(
            s => s.id === id
        );

        if (student) {

            sendJSON(res, 200, student);

        } else {

            sendJSON(res, 404, {
                message: "Student not found"
            });

        }

    }

    // POST
    else if (
        req.method === "POST" &&
        req.url === "/api/students"
    ) {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {

                const newStudent = JSON.parse(body);

                students.push(newStudent);

                sendJSON(res, 201, newStudent);

            } catch {

                sendJSON(res, 400, {
                    message: "Invalid JSON data"
                });

            }

        });

    }

    // PUT
    else if (
        req.method === "PUT" &&
        req.url.startsWith("/api/students/")
    ) {

        const id = parseInt(req.url.split("/")[3]);

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {

                const updatedStudent = JSON.parse(body);

                const index = students.findIndex(
                    s => s.id === id
                );

                if (index !== -1) {

                    students[index] = updatedStudent;

                    sendJSON(res, 200, updatedStudent);

                } else {

                    sendJSON(res, 404, {
                        message: "Student not found"
                    });

                }

            } catch {

                sendJSON(res, 400, {
                    message: "Invalid JSON data"
                });

            }

        });

    }

    // DELETE
    else if (
        req.method === "DELETE" &&
        req.url.startsWith("/api/students/")
    ) {

        const id = parseInt(req.url.split("/")[3]);

        students = students.filter(
            s => s.id !== id
        );

        sendJSON(res, 200, {
            message: "Student deleted"
        });

    }

    // INVALID ROUTE
    else {

        sendJSON(res, 404, {
            message: "Route not found"
        });

    }

});

server.listen(8000, () => {
    console.log("Server running on port 8000");
});