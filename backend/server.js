const express = require('express');
const { sequelize } = require('./models');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors({
  origin: 'http://localhost:3000'
}));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Routes
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
const postRoutes = require('./routes/posts');
const storyRoutes = require('./routes/stories');
app.use('/api/posts', postRoutes);
app.use('/api/stories', storyRoutes);

app.get('/', (req, res) => res.send('School Chat Backend Running! MySQL Ready!'));

// Socket.io for real-time chat
io.on('connection', (socket) => {
  console.log('User connected');
  socket.on('disconnect', () => console.log('User disconnected'));
});

// MySQL Connect & Sync (CommonJS async wrapper)
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL Connected (schoolchat)');
    await sequelize.sync({ force: false }); // creates tables: Users, Posts, Stories
    console.log('✅ Tables synced');
  } catch (error) {
    console.error('❌ MySQL Error:', error);
    process.exit(1);
  }

  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));
}

startServer();

