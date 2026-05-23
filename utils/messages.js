// utils/messages.js
const moment = require('moment');

const messages = {};

function formatMessage(username, text, room = null, isPrivate = false) {
  const message = {
    username,
    text,
    time: moment().format('HH:mm'),
    isPrivate,
  };

  // Only store if a room is provided (not for system/welcome messages)
  if (room) {
    if (!messages[room]) messages[room] = [];

    // Keep max 50 messages per room
    if (messages[room].length >= 50) messages[room].shift();

    messages[room].push(message);
  }

  return message;
}

function getRoomMessages(room) {
  return messages[room] || [];
}

module.exports = { formatMessage, getRoomMessages };