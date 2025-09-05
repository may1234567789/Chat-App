const io = require('socket.io')(3000)

const users = {};

io.on('connection', socket =>{
    socket.on('new-user-joined', uname =>{
        console.log(uname);
        users[socket.id] = uname;
        socket.broadcast.emit('user-joined',uname);
    });

    socket.on('send', message =>{
        socket.broadcast.emit('receive',{message: message, username: users[socket.id]})
    });
})



console.log('server is running on port 3000' );