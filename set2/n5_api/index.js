// Name: Juliana Marie D. Espenocilla
// Section: 4-BSIT C
// Activity: N5 - REST Style API
// Date: December 2026

const http = require("http");

let students = [
    { id: 1, name: "Juliana Marie D. Espenocilla" },
    { id: 2, name: "Maria Santos" },
    { id: 3, name: "Pedro Reyes" }
];

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");

    // GET ALL
    if (req.method === "GET" && req.url === "/api/students") {

        res.writeHead(200);
        res.end(JSON.stringify(students));

    }

    // GET BY ID
    else if (req.method === "GET" && req.url.startsWith("/api/students/")) {

        const id = parseInt(req.url.split("/")[3]);

        const student = students.find(s => s.id === id);

        if (student) {
            res.writeHead(200);
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Student not found" }));
        }

    }

    // POST
    else if (req.method === "POST" && req.url === "/api/students") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const newStudent = JSON.parse(body);

            students.push(newStudent);

            res.writeHead(201);
            res.end(JSON.stringify(newStudent));

        });

    }

    // PUT
    else if (req.method === "PUT" && req.url.startsWith("/api/students/")) {

        const id = parseInt(req.url.split("/")[3]);

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const updatedStudent = JSON.parse(body);

            const index = students.findIndex(s => s.id === id);

            if (index !== -1) {

                students[index] = updatedStudent;

                res.writeHead(200);
                res.end(JSON.stringify(updatedStudent));

            } else {

                res.writeHead(404);
                res.end(JSON.stringify({ message: "Student not found" }));

            }

        });

    }

    // DELETE
    else if (req.method === "DELETE" && req.url.startsWith("/api/students/")) {

        const id = parseInt(req.url.split("/")[3]);

        students = students.filter(s => s.id !== id);

        res.writeHead(200);
        res.end(JSON.stringify({ message: "Student deleted" }));

    }

    else {

        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));

    }

});

server.listen(8000, () => {
    console.log("API running on port 8000");
});