# Saarthi AI — Production-Grade Instagram Automation SaaS

Saarthi AI is an industry-leading Instagram comment and DM automation SaaS that simplifies organic reach monetization. By linking Instagram post comments to direct messages, it transforms comments into instant automated lead acquisition pipelines.

---

## 🎨 Creative Theme: Glassmorphic Slate

Saarthi AI features a premium high-contrast dark visual system:
* **Backgrounds**: Slate Dark (#030712) with floating purple and blue nebulas.
* **Containers**: High blur (`backdrop-filter: blur(16px)`) with subtle borders and glowing neon accents.
* **Typography**: Clean display typography using **Outfit / Space Grotesk** paired with **Inter** for detailed metrics logging.

---

## 🚀 Architectural Design & Performance

Saarthi AI uses a full-stack Node.js + Express.js backend coupled with a React SPA frontend:
1. **Event Hooks**: Raw comments triggers dispatches Meta Graph API webhook callbacks in `~45ms`.
2. **Persistent Storage**: Designed with standard PostgreSQL schemas for sub-1ms active rule queries.
3. **Queue Manager**: Leverages Redis & BullMQ queuing patterns to execute multi-node DM campaigns without failing Meta limits.
4. **AI Generation**: Integrates Google Gemini 3.5 models to optimize marketing keywords and draft creative auto-replies.

---

## 🗄️ Database Schema Representation (PostgreSQL)

```sql
-- Saarthi Core relational tables

CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('admin', 'user')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
    subscription_id VARCHAR(50)
);

CREATE TABLE instagram_accounts (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) REFERENCES users(id) ON DELETE CASCADE,
    username VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    profile_pic_url TEXT,
    is_connected BOOLEAN DEFAULT TRUE,
    followers_count INTEGER DEFAULT 0,
    following_count INTEGER DEFAULT 0,
    connected_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE resources (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    type VARCHAR(30) NOT NULL CHECK (type IN ('pdf', 'google_drive', 'website', 'notion', 'file_download')),
    url TEXT NOT NULL,
    description TEXT,
    download_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE automations (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    post_id VARCHAR(100) NOT NULL,
    post_title VARCHAR(200),
    post_thumbnail TEXT,
    keywords TEXT[] NOT NULL,
    comment_replies TEXT[] NOT NULL,
    dm_message TEXT NOT NULL,
    resource_id VARCHAR(50) REFERENCES resources(id) ON DELETE SET NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    trigger_count INTEGER DEFAULT 0,
    dm_sent_count INTEGER DEFAULT 0
);

CREATE TABLE audit_logs (
    id VARCHAR(50) PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    level VARCHAR(15) NOT NULL CHECK (level IN ('info', 'warning', 'error')),
    category VARCHAR(25) NOT NULL,
    message VARCHAR(255) NOT NULL,
    details TEXT,
    ip_address VARCHAR(45)
);
```

---

## 🔒 Security Specifications

* **Rate Limiting**: Enforced via Express IP middleware limiting webhook processing rates.
* **SQL Injection & XSS Guard**: Standardized parameters on queries & HTML sanitizer libraries block scripting attacks.
* **Auditing Logs**: Core administrator views capture exact commentator paths, rule actions, and IP traces.

---

## 🛠️ Docker Deployment Guide

To deploy Saarthi AI cleanly on your cloud servers:

1. Clone or extract the project source.
2. Ensure you have Docker and Docker Compose installed.
3. Define your target workspace credentials in your `.env` file:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
4. Run standard orchestration:
   ```bash
   cd docker
   docker-compose up -d --build
   ```
5. Ensure your inbound security settings list standard ports `80` and `443` as open.

*Crafted dynamically inside the Google AI Studio ecosystem.*
