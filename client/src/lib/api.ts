// API Service - Backend Integration

const API_BASE_URL = 'http://localhost:3000/api';

// Get token from localStorage
function getToken() {
  return localStorage.getItem('token');
}

// Set token to localStorage
function setToken(token: string) {
  localStorage.setItem('token', token);
}

// Remove token from localStorage
function removeToken() {
  localStorage.removeItem('token');
}

// Auth API
export const authAPI = {
  async register(email: string, username: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, username, password })
    });
    const data = await response.json();
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  async getMe() {
    const token = getToken();
    if (!token) throw new Error('No token');

    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return await response.json();
  },

  logout() {
    removeToken();
  }
};

// Blocks API
export const blocksAPI = {
  async getLatest() {
    const response = await fetch(`${API_BASE_URL}/blocks/latest`);
    return await response.json();
  },

  async getByHeight(height: number) {
    const response = await fetch(`${API_BASE_URL}/blocks/${height}`);
    return await response.json();
  },

  async getRecent(limit: number = 10) {
    const response = await fetch(`${API_BASE_URL}/blocks/recent?limit=${limit}`);
    return await response.json();
  }
};

// Transactions API
export const transactionsAPI = {
  async getByHash(hash: string) {
    const response = await fetch(`${API_BASE_URL}/transactions/${hash}`);
    return await response.json();
  },

  async getRecent(limit: number = 10) {
    const response = await fetch(`${API_BASE_URL}/transactions/recent?limit=${limit}`);
    return await response.json();
  }
};

// Tokens API
export const tokensAPI = {
  async getAll(limit: number = 100, offset: number = 0) {
    const response = await fetch(`${API_BASE_URL}/tokens?limit=${limit}&offset=${offset}`);
    return await response.json();
  },

  async getById(tokenId: string) {
    const response = await fetch(`${API_BASE_URL}/tokens/${tokenId}`);
    return await response.json();
  },

  async getTop(limit: number = 10) {
    const response = await fetch(`${API_BASE_URL}/tokens/top?limit=${limit}`);
    return await response.json();
  }
};

// Addresses API
export const addressesAPI = {
  async getByAddress(address: string) {
    const response = await fetch(`${API_BASE_URL}/addresses/${address}`);
    return await response.json();
  },

  async getTop(limit: number = 10) {
    const response = await fetch(`${API_BASE_URL}/addresses/top?limit=${limit}`);
    return await response.json();
  }
};

// Indexing Status API
export const indexingAPI = {
  async getStatus() {
    const response = await fetch(`${API_BASE_URL}/indexing/status`);
    return await response.json();
  }
};

// Health Check
export const healthAPI = {
  async check() {
    const response = await fetch(`${API_BASE_URL}/health`);
    return await response.json();
  }
};
