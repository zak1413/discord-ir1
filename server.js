const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const cors = require("cors");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin:"*"
    }
});

app.use(express.static(path.join(__dirname,"public")));

let onlineUsers = [];

io.on("connection",(socket)=>{

    console.log("user connected");

    socket.on("join-user",(username)=>{

        socket.username = username;

        onlineUsers.push({
            id:socket.id,
            username
        });

        io.emit("online-users",onlineUsers);

    });

    socket.on("send-message",(msg)=>{

        io.emit("receive-message",{
            id:Date.now(),
            username:socket.username || "User",
            text:msg,
            time:new Date().toLocaleTimeString()
        });

    });

    socket.on("disconnect",()=>{

        onlineUsers = onlineUsers.filter(
            user => user.id !== socket.id
        );

        io.emit("online-users",onlineUsers);

        console.log("user disconnected");

    });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT,()=>{

    console.log("server running");

});