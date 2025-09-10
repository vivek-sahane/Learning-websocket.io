const express = require("express");
const app = express();
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const server = http.createServer(app);
const io = new Server(server);

// Socket.io
io.on("connection", (client) => {
    client.on("user-message", (message) => {
        io.emit("message", message);    // Broadcast to all clients
    });
});

// Serve static files
app.use(express.static(path.resolve("./public")));

// Serve index.html
app.get("/", (req, res) => {
    res.sendFile(path.resolve(__dirname, "public", "index.html"));
});

server.listen(9000, () => console.log(`Server listening on port 9000`));
