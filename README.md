# URL Shortener

A simple and fast **URL shortening service** that converts long URLs into short, shareable links — similar to TinyURL or Bitly.  
This project is built using modern backend technologies and is suitable for learning, demos, or small production use.

---

## 🚀 Features

- ✂️ Shorten long URLs
- 🔗 Redirect short URLs to original links
- 🛠️ Clean backend architecture
- ⚡ Fast and lightweight
- 📦 Easy to set up and deploy

---

## 🧠 Tech Stack

- **Backend:** Node.js
- **Language:** TypeScript / JavaScript
- **ORM:** Prisma
- **Database:** SQLite / PostgreSQL / MySQL
- **Package Manager:** pnpm / npm

---

## 📦 Getting Started

### 🔁 Prerequisites

Make sure you have installed:

- Node.js v18+
- pnpm or npm
- A supported database

---

### 📥 Installation

```bash
git clone https://github.com/tdhanu74/url-shortener.git
cd url-shortener
pnpm install
```

---

### ⚙️ Environment Setup

Create a `.env` file in the root directory:

```env
DATABASE_URL="your_database_connection_string"
PORT=3000
```

Run Prisma setup:

```bash
pnpm prisma generate
pnpm prisma migrate dev
```

---

### 🚀 Run the Application

```bash
pnpm dev
```

Open your browser at:

```
http://localhost:3000
```

---

## 📌 API Usage

### ➕ Create Short URL

**Endpoint**
```
POST /api/shorten
```

**Request Body**
```json
{
  "url": "https://example.com/very/long/url"
}
```

**Response**
```json
{
  "shortUrl": "http://localhost:3000/abc123",
  "originalUrl": "https://example.com/very/long/url"
}
```

---

### 🔁 Redirect

Open the short URL in your browser:

```
http://localhost:3000/abc123
```

You will be redirected to the original URL.

---

## 🧪 Testing

```bash
pnpm test
```

---

## 🚢 Deployment

You can deploy this project to platforms like:

- Render
- Railway
- Vercel
- AWS / EC2

Make sure to set environment variables in your hosting provider.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your fork
5. Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 👤 Author

**Tanmay Dhanu**  
GitHub: https://github.com/tdhanu74  
Repository: https://github.com/tdhanu74/url-shortener
