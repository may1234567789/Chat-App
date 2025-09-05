const socket = io('http://localhost:3000');

const form = document.getElementById('send-container');
const msginput = document.getElementById('chat-input');
const msgcontainer = document.querySelector('.chat-messages');

const uname = prompt("Enter your name ");
socket.emit('new-user-joined',uname);


