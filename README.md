# URL Shortener

A full-stack URL shortener application built with React, Tailwind CSS and Express.js that allows users to create shortened URLs and track click analytics.

## Features

- 🔗 Shorten long URLs with custom or auto-generated slugs
- 📊 Track click counts and analytics
- 👤 User authentication (register/login)
- 📱 Responsive design
- 🔄 Real-time URL management dashboard

## Tech Stack

**Frontend:**
- React + Vite
- TanStack Query (React Query)
- Redux Toolkit
- Tailwind CSS
- TanStack Router

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Cookie-based sessions

## Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd url-shortener
```

2. **Setup Backend**
```bash
cd BACKEND
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm start
```

3. **Setup Frontend**
```bash
cd FRONTEND
npm install
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

## Environment Variables

Create `.env` file in the BACKEND directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/url-shortener
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
```

## API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/create` - Create short URL
- `GET /api/user/urls` - Get user's URLs
- `GET /:shortUrl` - Redirect to original URL

## Usage

1. **Register/Login** to create an account
2. **Enter a long URL** on the homepage
3. **Generate shortened URL** with optional custom slug
4. **View analytics** in your dashboard
5. **Copy and share** your shortened URLs

## Project Structure

```
├── FRONTEND/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   ├── store/
│   │   └── utils/
├── BACKEND/           # Node.js backend
│   ├── controller/
│   ├── dao/
│   ├── middleware/
│   ├── models/
│   └── routes/
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License
