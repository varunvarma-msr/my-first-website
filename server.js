
const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My First Website</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    background: #f0f2f5;
                    padding: 100px;
                }

                h1 {
                    color: #2563eb;
                }

                button {
                    padding: 12px 25px;
                    background: #2563eb;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                }
            </style>
        </head>

        <body>
            <h1>Welcome to My Website! 🚀</h1>
            <p>My first webpage running on Node.js.</p>

            <button onclick="alert('Node.js is working!')">
                Click Me
            </button>
        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log("Website running at http://localhost:3000");
});
