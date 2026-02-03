import { io } from 'socket.io-client';

// undefined here means the URL will use the window.location object
const URL = process.env.NODE_ENV === 'production' ? undefined : 'http://localhost:3000';

export const socket = io(URL);
