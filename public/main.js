const socket = io()

const clientsTotal = document.getElementById('client-total')
const messageContainer = document.getElementById('chat-messages')
const nameInput = document.getElementById('username-input')
const messageForm = document.getElementById('send-container')
const messageInput = document.getElementById('chat-input')

messageForm.addEventListener('submit',(e) => {
    e.preventDefault()
    sendMessage()
})

socket.on('clients-total',(data) => {
    console.log(data)
    clientsTotal.innerText = `Online: ${data}`
})

function sendMessage(){
    if (messageInput.value === '') return
    console.log(messageInput.value)
    const data = {
        name: nameInput.value,
        message: messageInput.value,
        dateTime: new Date()
    }
    socket.emit('message', data)
    addMessageToUI(true, data)
    messageInput.value = ""
}

socket.on('chat-message',(data) => {
    console.log(data)
    addMessageToUI(false, data)
})

function addMessageToUI(isOwnMessage, data) {
    const messageDiv = document.createElement('div')
    messageDiv.classList.add('message', isOwnMessage ? 'message-outgoing' : 'message-incoming')
    messageDiv.innerHTML = `
        <p>${data.message}</p>
        <span class="text-sm float-right">${data.name} | ${moment(data.dateTime).fromNow()}</span>
`
    messageContainer.appendChild(messageDiv)
    console.log("Message appended:", messageDiv)

    messageContainer.scrollTop = messageContainer.scrollHeight
}