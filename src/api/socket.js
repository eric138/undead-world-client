// Socket singleton: one connection for the whole app.
// Token is read at connect() time so fresh tokens always win.

import { io } from 'socket.io-client';

const URL = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:3000';

let socket = null;

const connect = () => {
  if (socket?.connected) return socket;
  if (socket) socket.disconnect();

  socket = io(URL, {
    transports: ['websocket'],
    auth: { token: localStorage.getItem('uw_token') },
    autoConnect: false,
  });

  // Kicked (banned) → clear session and land on login.
  socket.on('disconnect', (reason) => {
    if (reason === 'io server disconnect') {
      localStorage.removeItem('uw_token');
      window.location.href = '/login';
    }
  });

  socket.connect();
  return socket;
};

const disconnect = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

const getSocket = () => socket;

export { connect, disconnect, getSocket };