# Testing with Backend Server

## 🎯 Quick Start

### Step 1: Setup Backend
```bash
cd ..\backend
setup.bat
npm run dev
```

Backend runs on: **http://localhost:3000**

### Step 2: Setup Frontend
```bash
# Back to React project
cd ..\react19-boilerplate

# Create .env if needed
copy .env.example .env

# Install and start
npm install
npm run dev
```

Frontend runs on: **http://localhost:5173**

## 🧪 Test the App

### 1. Login
- Navigate to http://localhost:5173/login
- Use test account:
  - Email: `john@example.com`
  - Password: `password123`

### 2. View Jobs
- After login, go to `/jobs`
- You'll see 5 real jobs from the backend
- Click any job to view details

### 3. Test Protected Routes
- Try accessing `/profile` before login → redirects
- Login first → access granted ✅

## 📡 Test Accounts

**Regular User:**
- Email: `john@example.com`
- Password: `password123`

**Admin User:**
- Email: `admin@example.com`  
- Password: `admin123`

## 🔍 Backend API Endpoints

All at `http://localhost:3000/api/`

**Auth:**
- POST `/auth/login`
- POST `/auth/register`
- GET `/auth/me` (requires token)
- POST `/auth/logout`

**Jobs (require auth):**
- GET `/jobs` - List all
- GET `/jobs/:id` - Get one
- POST `/jobs` - Create
- PUT `/jobs/:id` - Update
- DELETE `/jobs/:id` - Delete

## 🛠️ Backend Features

✅ JWT Authentication
✅ Password hashing (bcrypt)
✅ CORS enabled
✅ In-memory database (5 jobs, 2 users)
✅ Request logging
✅ Error handling
✅ Search & filter jobs

## 📂 Project Structure

```
d:\react_demos\
├── react19-boilerplate\    ← Frontend (React)
│   ├── src\
│   ├── package.json
│   └── .env
│
└── backend\                ← Backend (Node/Express)
    ├── routes\
    ├── middleware\
    ├── data\
    ├── server.js
    ├── package.json
    └── .env
```

## 🔗 How They Connect

1. **Frontend** makes API calls to backend
2. **Backend** validates JWT token
3. **Backend** returns JSON data
4. **Frontend** displays data in React

```javascript
// Example flow:
Frontend Login → POST http://localhost:3000/api/auth/login
Backend validates → Returns JWT token
Frontend stores token → Includes in future requests
Frontend requests jobs → GET http://localhost:3000/api/jobs
Backend verifies token → Returns jobs data
```

## 🐛 Troubleshooting

### CORS Error
- Make sure backend is running
- Check `VITE_API_BASE_URL` in frontend `.env`

### 401 Unauthorized
- Login first to get token
- Token is automatically included in requests

### Cannot connect to backend
- Verify backend is running on port 3000
- Check console for errors
- Ensure `.env` file exists in backend

## 🚀 Next Steps

1. ✅ Both servers running
2. ✅ Test login with provided accounts
3. ✅ Browse jobs
4. ✅ Test CRUD operations (create/update jobs)
5. 🔄 Customize backend for your needs
6. 🗄️ Replace in-memory DB with real database
7. 🚢 Deploy both apps

## 📚 Documentation

- Frontend: [README.md](README.md)
- Backend: [..\backend\README.md](../backend/README.md)

Happy testing! 🎉
