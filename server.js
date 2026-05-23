const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');
const { formatMessage, getRoomMessages } = require('./utils/messages');
const {
  userJoin,
  getCurrentUser,
  userLeave,
  getRoomUsers
} = require('./utils/users');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const botName = 'Système';

io.on('connection', (socket) => {
  console.log(`Nouveau client connecté: ${socket.id}`);

  // Rejoindre un salon
  socket.on('joinRoom', ({ username, room }) => {
    const user = userJoin(socket.id, username, room);
    socket.join(user.room);

    // Welcome — not stored
    socket.emit('message', formatMessage(botName, `Bienvenue dans le salon ${user.room} !`));

    // Notify others — not stored
    socket.broadcast
      .to(user.room)
      .emit('message', formatMessage(botName, `${user.username} a rejoint le salon`));

    // Room users list
    io.to(user.room).emit('roomUsers', {
      room: user.room,
      users: getRoomUsers(user.room)
    });

    // Send message history to the joining user
    const roomMessages = getRoomMessages(user.room);
    if (roomMessages.length > 0) {
      socket.emit('messageHistory', roomMessages);
    }
  });

  // Messages du chat
  socket.on('chatMessage', (msg) => {
    const user = getCurrentUser(socket.id);
    if (!user) return;

    if (msg.startsWith('@')) {
      const parts = msg.substring(1).split(' ');
      const targetUsername = parts[0];
      const privateMessage = parts.slice(1).join(' ');

      const targetUser = getRoomUsers(user.room).find(
        u => u.username.toLowerCase() === targetUsername.toLowerCase()
      );

      if (targetUser) {
        // Send to recipient — stored
        io.to(targetUser.id).emit(
          'message',
          formatMessage(user.username, `[Privé] ${privateMessage}`, user.room, true)
        );

        // Confirm to sender — not stored
        socket.emit(
          'message',
          formatMessage(user.username, `[Privé à ${targetUser.username}] ${privateMessage}`, null, true)
        );
      } else {
        // User not found — not stored
        socket.emit(
          'message',
          formatMessage(botName, `Utilisateur ${targetUsername} non trouvé dans ce salon.`)
        );
      }
    } else {
      // Normal message — stored
      io.to(user.room).emit('message', formatMessage(user.username, msg, user.room));
    }
  });

  // Quitter le salon
  socket.on('leaveRoom', () => {
    const user = userLeave(socket.id);
    if (user) {
      io.to(user.room).emit('message', formatMessage(botName, `${user.username} a quitté le salon`));
      io.to(user.room).emit('roomUsers', { room: user.room, users: getRoomUsers(user.room) });
    }
  });

  // Déconnexion
  socket.on('disconnect', () => {
    const user = userLeave(socket.id);
    if (user) {
      io.to(user.room).emit('message', formatMessage(botName, `${user.username} a quitté le salon`));
      io.to(user.room).emit('roomUsers', { room: user.room, users: getRoomUsers(user.room) });
    }
  });

  // Typing indicators
  socket.on('typing', () => {
    const user = getCurrentUser(socket.id);
    if (user) socket.broadcast.to(user.room).emit('userTyping', user.username);
  });

  socket.on('stopTyping', () => {
    const user = getCurrentUser(socket.id);
    if (user) socket.broadcast.to(user.room).emit('userStopTyping');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Serveur en écoute sur le port ${PORT}`));