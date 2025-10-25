import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors({ origin: 'http://localhost:4200' })); // allow Angular app

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: 'http://localhost:4200' }
});

// test endpoint
app.get('/', (req, res) => {
  res.send('Socket.IO Server is running');
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('sendMessage', (data) => {
    console.log('receiveMessage:', data);
      io.emit('receiveMessage', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = 3000;
httpServer.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
