import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { createServer } from 'http';
import { Server } from 'socket.io';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database
let database = {
  users: [
    {
      id: 1,
      email: 'demo@cashchain.io',
      username: 'demo',
      passwordHash: bcrypt.hashSync('password123', 10),
      createdAt: new Date().toISOString()
    }
  ],
  blocks: [],
  transactions: [],
  tokens: [],
  addresses: [],
  activityFeed: [],
  indexingStatus: {
    id: 1,
    lastIndexedBlock: 0,
    lastIndexedTimestamp: new Date().toISOString(),
    totalBlocks: 0,
    totalTransactions: 0,
    totalTokens: 0,
    isRunning: 0,
    updatedAt: new Date().toISOString()
  }
};

// JWT Middleware
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid token' });
  }
}

// Initialize with mock data
function initializeDatabase() {
  // Mock blocks
  database.blocks = [
    {
      id: 1,
      height: 850000,
      hash: 'hash_850000',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      transactions: 2500,
      size: 1000000,
      miner: 'Mining Pool A',
      difficulty: 87654321,
      indexedAt: new Date().toISOString()
    },
    {
      id: 2,
      height: 849999,
      hash: 'hash_849999',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      transactions: 2300,
      size: 950000,
      miner: 'Mining Pool B',
      difficulty: 87654321,
      indexedAt: new Date().toISOString()
    },
    {
      id: 3,
      height: 849998,
      hash: 'hash_849998',
      timestamp: new Date(Date.now() - 10800000).toISOString(),
      transactions: 2100,
      size: 900000,
      miner: 'Mining Pool A',
      difficulty: 87654321,
      indexedAt: new Date().toISOString()
    }
  ];

  // Mock transactions
  database.transactions = [
    {
      id: 1,
      hash: 'tx_hash_1',
      blockHeight: 850000,
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      inputs: 2,
      outputs: 3,
      value: 5.5,
      fee: 0.001,
      indexedAt: new Date().toISOString()
    },
    {
      id: 2,
      hash: 'tx_hash_2',
      blockHeight: 850000,
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      inputs: 1,
      outputs: 2,
      value: 10.25,
      fee: 0.0015,
      indexedAt: new Date().toISOString()
    },
    {
      id: 3,
      hash: 'tx_hash_3',
      blockHeight: 849999,
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      inputs: 3,
      outputs: 4,
      value: 15.75,
      fee: 0.002,
      indexedAt: new Date().toISOString()
    }
  ];

  // Mock tokens
  database.tokens = [
    {
      id: 1,
      tokenId: 'token_1',
      name: 'Test Token A',
      symbol: 'TTA',
      decimals: 8,
      totalSupply: 1000000,
      holders: 5000,
      transfers: 50000,
      volume24h: 100.5,
      createdAt: new Date(Date.now() - 2592000000).toISOString(),
      createdBlockHeight: 820000,
      indexedAt: new Date().toISOString()
    },
    {
      id: 2,
      tokenId: 'token_2',
      name: 'Test Token B',
      symbol: 'TTB',
      decimals: 18,
      totalSupply: 500000,
      holders: 3000,
      transfers: 30000,
      volume24h: 75.25,
      createdAt: new Date(Date.now() - 5184000000).toISOString(),
      createdBlockHeight: 800000,
      indexedAt: new Date().toISOString()
    }
  ];

  // Mock addresses
  database.addresses = [
    {
      id: 1,
      address: 'bitcoincash:qz2qt8gw94jqzydx0xz8z8z8z8z8z8z8z',
      balance: 100.5,
      tokens: 2,
      transactions: 50,
      firstSeen: new Date(Date.now() - 7776000000).toISOString(),
      lastSeen: new Date().toISOString(),
      isContract: 0,
      indexedAt: new Date().toISOString()
    },
    {
      id: 2,
      address: 'bitcoincash:qp2qt8gw94jqzydx0xz8z8z8z8z8z8z8z',
      balance: 250.75,
      tokens: 1,
      transactions: 100,
      firstSeen: new Date(Date.now() - 5184000000).toISOString(),
      lastSeen: new Date().toISOString(),
      isContract: 0,
      indexedAt: new Date().toISOString()
    }
  ];

  // Update indexing status
  database.indexingStatus = {
    id: 1,
    lastIndexedBlock: 850000,
    lastIndexedTimestamp: new Date().toISOString(),
    totalBlocks: database.blocks.length,
    totalTransactions: database.transactions.length,
    totalTokens: database.tokens.length,
    isRunning: 0,
    updatedAt: new Date().toISOString()
  };

  console.log('Database initialized with mock data');
}

// ============================================
// WEBSOCKET EVENTS
// ============================================

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Send initial data
  socket.emit('initial_data', {
    blocks: database.blocks.slice(0, 5),
    transactions: database.transactions.slice(0, 5),
    activityFeed: database.activityFeed.slice(0, 10)
  });

  // Listen for subscribe events
  socket.on('subscribe_blocks', () => {
    socket.join('blocks_channel');
    console.log(`${socket.id} subscribed to blocks`);
  });

  socket.on('subscribe_transactions', () => {
    socket.join('transactions_channel');
    console.log(`${socket.id} subscribed to transactions`);
  });

  socket.on('subscribe_activity', () => {
    socket.join('activity_channel');
    console.log(`${socket.id} subscribed to activity feed`);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Simulate real-time block updates
setInterval(() => {
  const newBlock = {
    id: database.blocks.length + 1,
    height: 850000 + database.blocks.length,
    hash: `hash_${Date.now()}`,
    timestamp: new Date().toISOString(),
    transactions: Math.floor(Math.random() * 3000) + 1000,
    size: Math.floor(Math.random() * 500000) + 500000,
    miner: ['Mining Pool A', 'Mining Pool B', 'Mining Pool C'][Math.floor(Math.random() * 3)],
    difficulty: 87654321,
    indexedAt: new Date().toISOString()
  };

  database.blocks.unshift(newBlock);
  if (database.blocks.length > 100) database.blocks.pop();

  io.to('blocks_channel').emit('new_block', newBlock);

  // Add to activity feed
  const activity = {
    id: database.activityFeed.length + 1,
    type: 'block',
    message: `New block #${newBlock.height} mined by ${newBlock.miner}`,
    timestamp: new Date().toISOString(),
    data: newBlock
  };
  database.activityFeed.unshift(activity);
  if (database.activityFeed.length > 100) database.activityFeed.pop();

  io.to('activity_channel').emit('activity_update', activity);
}, 5000); // New block every 5 seconds

// Simulate real-time transaction updates
setInterval(() => {
  const newTx = {
    id: database.transactions.length + 1,
    hash: `tx_hash_${Date.now()}`,
    blockHeight: 850000 + Math.floor(Math.random() * 10),
    timestamp: new Date().toISOString(),
    inputs: Math.floor(Math.random() * 10) + 1,
    outputs: Math.floor(Math.random() * 10) + 1,
    value: Math.random() * 100,
    fee: Math.random() * 0.01,
    indexedAt: new Date().toISOString()
  };

  database.transactions.unshift(newTx);
  if (database.transactions.length > 100) database.transactions.pop();

  io.to('transactions_channel').emit('new_transaction', newTx);

  // Add to activity feed
  const activity = {
    id: database.activityFeed.length + 1,
    type: 'transaction',
    message: `New transaction: ${newTx.value.toFixed(4)} BCH`,
    timestamp: new Date().toISOString(),
    data: newTx
  };
  database.activityFeed.unshift(activity);
  if (database.activityFeed.length > 100) database.activityFeed.pop();

  io.to('activity_channel').emit('activity_update', activity);
}, 2000); // New transaction every 2 seconds

// ============================================
// AUTH ENDPOINTS
// ============================================

// Register
app.post('/api/auth/register', (req, res) => {
  try {
    const { email, username, password } = req.body;

    if (!email || !username || !password) {
      return res.status(400).json({ error: 'Email, username, and password are required' });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }

    if (database.users.find(u => u.email === email || u.username === username)) {
      return res.status(409).json({ error: 'Email or username already exists' });
    }

    const user = {
      id: database.users.length + 1,
      email,
      username,
      passwordHash: bcrypt.hashSync(password, 10),
      createdAt: new Date().toISOString()
    };

    database.users.push(user);

    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      token,
      user: { id: user.id, email: user.email, username: user.username }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = database.users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (!bcrypt.compareSync(password, user.passwordHash)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: { id: user.id, email: user.email, username: user.username }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get current user
app.get('/api/auth/me', verifyToken, (req, res) => {
  try {
    const user = database.users.find(u => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      id: user.id,
      email: user.email,
      username: user.username,
      createdAt: user.createdAt
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// BLOCKCHAIN API ENDPOINTS
// ============================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CashChain Indexer API is running' });
});

// Blocks endpoints
app.get('/api/blocks/latest', (req, res) => {
  try {
    const block = database.blocks.sort((a, b) => b.height - a.height)[0];
    res.json(block || { error: 'No blocks found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/blocks/:height', (req, res) => {
  try {
    const block = database.blocks.find(b => b.height == req.params.height);
    res.json(block || { error: 'Block not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/blocks/recent', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const blocks = database.blocks.sort((a, b) => b.height - a.height).slice(0, limit);
    res.json(blocks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Transactions endpoints
app.get('/api/transactions/:hash', (req, res) => {
  try {
    const tx = database.transactions.find(t => t.hash === req.params.hash);
    res.json(tx || { error: 'Transaction not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/transactions/recent', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const txs = database.transactions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, limit);
    res.json(txs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Activity feed endpoint
app.get('/api/activity/feed', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const feed = database.activityFeed.slice(0, limit);
    res.json(feed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Tokens endpoints
app.get('/api/tokens', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const offset = parseInt(req.query.offset) || 0;
    const tokens = database.tokens.slice(offset, offset + limit);
    res.json(tokens);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/tokens/:tokenId', (req, res) => {
  try {
    const token = database.tokens.find(t => t.tokenId === req.params.tokenId);
    res.json(token || { error: 'Token not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/tokens/top', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const tokens = database.tokens.sort((a, b) => b.transfers - a.transfers).slice(0, limit);
    res.json(tokens);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Addresses endpoints
app.get('/api/addresses/:address', (req, res) => {
  try {
    const addr = database.addresses.find(a => a.address === req.params.address);
    res.json(addr || { error: 'Address not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/addresses/top', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const addresses = database.addresses.sort((a, b) => b.balance - a.balance).slice(0, limit);
    res.json(addresses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Indexing status endpoint
app.get('/api/indexing/status', (req, res) => {
  try {
    res.json(database.indexingStatus);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API Documentation
app.get('/api/docs', (req, res) => {
  res.json({
    name: 'CashChain Indexer API',
    version: '1.0.0',
    description: 'Real-time Bitcoin Cash blockchain indexing API with WebSocket support',
    websocket: {
      '/': 'WebSocket connection for real-time updates',
      'subscribe_blocks': 'Subscribe to block updates',
      'subscribe_transactions': 'Subscribe to transaction updates',
      'subscribe_activity': 'Subscribe to activity feed',
      'new_block': 'Emitted when new block is indexed',
      'new_transaction': 'Emitted when new transaction is indexed',
      'activity_update': 'Emitted when activity feed is updated'
    },
    auth: {
      '/api/auth/register': 'POST - Register new user',
      '/api/auth/login': 'POST - Login user',
      '/api/auth/me': 'GET - Get current user (requires token)'
    },
    endpoints: {
      blocks: {
        '/api/blocks/latest': 'GET - Get latest block',
        '/api/blocks/:height': 'GET - Get block by height',
        '/api/blocks/recent?limit=10': 'GET - Get recent blocks'
      },
      transactions: {
        '/api/transactions/:hash': 'GET - Get transaction by hash',
        '/api/transactions/recent?limit=10': 'GET - Get recent transactions'
      },
      activity: {
        '/api/activity/feed?limit=20': 'GET - Get activity feed'
      },
      tokens: {
        '/api/tokens?limit=100&offset=0': 'GET - Get all tokens',
        '/api/tokens/:tokenId': 'GET - Get token by ID',
        '/api/tokens/top?limit=10': 'GET - Get top tokens by transfers'
      },
      addresses: {
        '/api/addresses/:address': 'GET - Get address details',
        '/api/addresses/top?limit=10': 'GET - Get top addresses by balance'
      },
      indexing: {
        '/api/indexing/status': 'GET - Get indexing status'
      }
    }
  });
});

// Start server
httpServer.listen(PORT, () => {
  console.log(`🚀 CashChain Indexer API running on port ${PORT}`);
  console.log(`📚 API Docs: http://localhost:${PORT}/api/docs`);
  console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Demo credentials: email=demo@cashchain.io password=password123`);
  console.log(`📡 WebSocket: ws://localhost:${PORT}`);
  
  // Initialize database
  initializeDatabase();
});

export default httpServer;
