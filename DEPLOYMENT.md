# CashChain Indexer - Deployment Guide

This guide covers deploying CashChain Indexer to production.

## Prerequisites

- Node.js 22+
- PostgreSQL 14+ (for production)
- Bitcoin Cash full node (for real blockchain data)
- Domain name (optional)
- SSL certificate (optional but recommended)

## Environment Variables

Create a `.env.production` file with the following variables:

```env
# Server
NODE_ENV=production
PORT=3000
HOST=0.0.0.0

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/cashchain

# Bitcoin Cash RPC
BCH_RPC_URL=http://localhost:8332
BCH_RPC_USER=rpc_user
BCH_RPC_PASSWORD=rpc_password

# Authentication
JWT_SECRET=your-secret-key-here
SESSION_SECRET=your-session-secret-here

# Frontend
VITE_API_URL=https://api.cashchain.io
VITE_WS_URL=wss://api.cashchain.io

# Security
CORS_ORIGIN=https://cashchain.io
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100

# Monitoring (optional)
SENTRY_DSN=your-sentry-dsn
LOG_LEVEL=info
```

## Database Setup

### PostgreSQL Migration

```bash
# Create database
createdb cashchain

# Run migrations
pnpm db:migrate

# Seed initial data (optional)
pnpm db:seed
```

### Schema

```sql
-- Blocks table
CREATE TABLE blocks (
  id SERIAL PRIMARY KEY,
  hash VARCHAR(64) UNIQUE NOT NULL,
  height BIGINT UNIQUE NOT NULL,
  timestamp BIGINT NOT NULL,
  transactions_count INT NOT NULL,
  miner VARCHAR(255),
  difficulty DECIMAL(20, 8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Transactions table
CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  hash VARCHAR(64) UNIQUE NOT NULL,
  block_hash VARCHAR(64) NOT NULL,
  block_height BIGINT NOT NULL,
  timestamp BIGINT NOT NULL,
  inputs_count INT NOT NULL,
  outputs_count INT NOT NULL,
  value DECIMAL(20, 8) NOT NULL,
  fee DECIMAL(20, 8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (block_hash) REFERENCES blocks(hash)
);

-- Tokens table
CREATE TABLE tokens (
  id SERIAL PRIMARY KEY,
  token_id VARCHAR(64) UNIQUE NOT NULL,
  name VARCHAR(255),
  symbol VARCHAR(10),
  decimals INT,
  total_supply DECIMAL(30, 0),
  holders_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Addresses table
CREATE TABLE addresses (
  id SERIAL PRIMARY KEY,
  address VARCHAR(255) UNIQUE NOT NULL,
  balance DECIMAL(20, 8) DEFAULT 0,
  transaction_count INT DEFAULT 0,
  token_count INT DEFAULT 0,
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_blocks_height ON blocks(height);
CREATE INDEX idx_blocks_timestamp ON blocks(timestamp);
CREATE INDEX idx_transactions_block_hash ON transactions(block_hash);
CREATE INDEX idx_transactions_timestamp ON transactions(timestamp);
CREATE INDEX idx_tokens_token_id ON tokens(token_id);
CREATE INDEX idx_addresses_address ON addresses(address);
```

## Docker Deployment

### Dockerfile

```dockerfile
FROM node:22-alpine

WORKDIR /app

# Install dependencies
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build frontend
RUN pnpm build

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start server
CMD ["pnpm", "start"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: cashchain
      POSTGRES_USER: cashchain
      POSTGRES_PASSWORD: secure_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  cashchain:
    build: .
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://cashchain:secure_password@postgres:5432/cashchain
      BCH_RPC_URL: http://bch-node:8332
      JWT_SECRET: ${JWT_SECRET}
    ports:
      - "3000:3000"
    depends_on:
      - postgres
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - cashchain
    restart: unless-stopped

volumes:
  postgres_data:
```

## Nginx Configuration

```nginx
upstream cashchain {
  server cashchain:3000;
}

server {
  listen 80;
  server_name cashchain.io;
  return 301 https://$server_name$request_uri;
}

server {
  listen 443 ssl http2;
  server_name cashchain.io;

  ssl_certificate /etc/nginx/ssl/cert.pem;
  ssl_certificate_key /etc/nginx/ssl/key.pem;

  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_ciphers HIGH:!aNULL:!MD5;

  # Gzip compression
  gzip on;
  gzip_types text/plain text/css application/json application/javascript;

  # Security headers
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header X-Frame-Options "DENY" always;
  add_header X-XSS-Protection "1; mode=block" always;

  # Frontend
  location / {
    proxy_pass http://cashchain;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }

  # WebSocket
  location /socket.io {
    proxy_pass http://cashchain;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }

  # API
  location /api {
    proxy_pass http://cashchain;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## Production Deployment Steps

### 1. Prepare Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker and Docker Compose
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib
```

### 2. Clone Repository

```bash
git clone https://github.com/yourusername/cashchain-indexer.git
cd cashchain-indexer
```

### 3. Configure Environment

```bash
# Create .env.production
cp .env.example .env.production

# Edit with production values
nano .env.production
```

### 4. Build and Deploy

```bash
# Build Docker image
docker-compose build

# Start services
docker-compose up -d

# Check logs
docker-compose logs -f
```

### 5. Verify Deployment

```bash
# Check health
curl https://api.cashchain.io/api/health

# Check API
curl https://api.cashchain.io/api/blocks

# Check WebSocket
wscat -c wss://api.cashchain.io/socket.io
```

## Monitoring

### Logs

```bash
# View logs
docker-compose logs -f cashchain

# View specific service
docker-compose logs -f postgres
```

### Metrics

```bash
# CPU and memory usage
docker stats

# Database connections
psql -U cashchain -d cashchain -c "SELECT datname, count(*) FROM pg_stat_activity GROUP BY datname;"
```

### Alerts

Set up alerts for:
- High CPU usage (> 80%)
- High memory usage (> 80%)
- Database connection pool exhausted
- API response time > 1 second
- WebSocket disconnections

## Scaling

### Horizontal Scaling

```bash
# Run multiple instances behind load balancer
docker-compose up -d --scale cashchain=3
```

### Database Optimization

```sql
-- Add indexes for common queries
CREATE INDEX idx_transactions_address ON transactions(input_address);
CREATE INDEX idx_transactions_output_address ON transactions(output_address);

-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM transactions WHERE timestamp > NOW() - INTERVAL '1 day';
```

## Backup and Recovery

### Database Backup

```bash
# Backup
pg_dump -U cashchain -d cashchain > backup.sql

# Restore
psql -U cashchain -d cashchain < backup.sql
```

### Automated Backups

```bash
# Create backup script
#!/bin/bash
BACKUP_DIR="/backups/cashchain"
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U cashchain -d cashchain | gzip > $BACKUP_DIR/backup_$DATE.sql.gz

# Add to crontab (daily at 2 AM)
0 2 * * * /path/to/backup-script.sh
```

## Security Checklist

- [ ] Enable SSL/TLS
- [ ] Configure firewall rules
- [ ] Set strong database password
- [ ] Enable database backups
- [ ] Configure rate limiting
- [ ] Enable CORS properly
- [ ] Set security headers
- [ ] Monitor logs for suspicious activity
- [ ] Keep dependencies updated
- [ ] Enable database encryption

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Database Connection Error

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check connection string
echo $DATABASE_URL
```

### WebSocket Connection Failed

```bash
# Check Socket.io configuration
# Verify CORS settings
# Check firewall rules
```

## Support

- Documentation: [docs/](./docs/)
- Issues: [GitHub Issues](https://github.com/yourusername/cashchain-indexer/issues)
- Email: contact@cashchain.io
- Twitter: [@CashChainIO](https://twitter.com/cashchainio)

---

For more information, see [README.md](./README.md) and [CONTRIBUTING.md](./CONTRIBUTING.md).
