import dotenv from 'dotenv';
dotenv.config();

import { Server } from 'socket.io';
import Connection from './database/db.js';
import { getDocument, updateDocument } from './controller/document-controller.js';

const PORT = process.env.PORT || 9000;

// Connect MongoDB
Connection();

// Start Socket.IO server
const io = new Server(PORT, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

console.log(`Socket.IO server running on port ${PORT}`);

io.on('connection', socket => {
    console.log('New client connected');

    socket.on('get-document', async documentId => {
        const document = await getDocument(documentId);

        socket.join(documentId);
        socket.emit('load-document', document.data);

        socket.on('send-changes', delta => {
            socket.broadcast.to(documentId).emit('receive-changes', delta);
        });

        socket.on('save-document', async data => {
            await updateDocument(documentId, data);
        });
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});
