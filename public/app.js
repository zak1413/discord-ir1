const socket = io();

const username =
prompt("اسمت چیه؟") || "User";

socket.emit("join-user",username);

const messages = document.getElementById("messages");

const users = document.getElementById("users");

const input = document.getElementById("messageInput");

const sendBtn = document.getElementById("sendBtn");

function addMessage(data){

const div = document.createElement("div");

div.className = "message";

div.innerHTML = `

<div class="message-user">
${data.username}
</div>

<div>
${data.text}
</div>

<div class="message-time">
${data.time}
</div>

`;

messages.appendChild(div);

messages.scrollTop = messages.scrollHeight;

}

socket.on("receive-message",(data)=>{

addMessage(data);

});

socket.on("online-users",(onlineUsers)=>{

users.innerHTML = "";

onlineUsers.forEach(user=>{

const div = document.createElement("div");

div.className = "user";

div.innerText = user.username;

users.appendChild(div);

});

});

function sendMessage(){

const text = input.value.trim();

if(!text) return;

socket.emit("send-message",text);

input.value = "";

}

sendBtn.onclick = sendMessage;

input.addEventListener("keypress",(e)=>{

if(e.key === "Enter"){

sendMessage();

}

});