// models/Product.js
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { createServer } from 'http'; // 1. Import Node's HTTP server
import { Server } from 'socket.io';  // 2. Import Socket.io
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import chatRoutes from './routes/chatRoutes.js'; 
import Message from './models/Meassage.model.js'; // Check spelling matches your filename!

const app = express();
const PORT = process.env.PORT || 5000; // Single clean variable definition

// Create HTTP server by wrapping our Express app
const httpServer = createServer(app);

// Initialize Socket.io on top of the HTTP server
const io = new Server(httpServer, {
  cors: {
    origin: "*", // Allows connections from our frontend later
  }
});

// Middleware
const allowedOrigins = [
  "http://localhost:5173",
  "https://campus-market-place-frontend.vercel.app", // We will set this up shortly!
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));
app.use(express.json());       

// Connect Database
connectDB();

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/chat', chatRoutes); 

// Listen for real-time Socket.io connections
io.on('connection', (socket) => {
    console.log(`⚡ A student connected to chat: ${socket.id}`);
  
    // 1. Join a private room unique to each student's User ID
    socket.on('join_room', (userId) => {
      socket.join(userId);
      console.log(`👤 Student joined private room: ${userId}`);
    });
  
    // 2. Listen for a message being sent
    socket.on('send_message', async (data) => {
      const { sender, receiver, messageText } = data;
  
      try {
        // 3. Save message straight to MongoDB using our model architecture
        const newMessage = await Message.create({
          sender,
          receiver,
          messageText
        });
  
        // 4. Fire the message directly into the receiver's private room instantly
        io.to(receiver).emit('receive_message', newMessage);
        
        // 5. Fire back confirmation to the sender so their screen updates too
        io.to(sender).emit('receive_message', newMessage);
  
      } catch (error) {
        console.error("Socket message saving error:", error.message);
      }
    });
  
    socket.on('disconnect', () => {
      console.log('❌ A student disconnected from chat');
    });
});

// FIXED: Using httpServer instead of server, and removed duplicate PORT declaration
httpServer.listen(PORT, () => {
  console.log(`Server running on dynamic port ${PORT}`);
});