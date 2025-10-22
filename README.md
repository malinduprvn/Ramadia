# 🍽️ Restaurant POS System

A full-stack restaurant Point of Sale (POS) system with React frontend and Node.js/Express backend connected to MongoDB.

## 📁 Project Structure

```
rest/
├── frontend/          # React application
│   ├── public/
│   ├── src/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
│
├── backend/           # Node.js/Express API
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### 1. Install Dependencies

**Backend:**
```bash
cd backend
powershell.exe -ExecutionPolicy Bypass -Command "npm install"
```

**Frontend:**
```bash
cd frontend
powershell.exe -ExecutionPolicy Bypass -Command "npm install"
```

### 2. Configure Environment

The backend is already configured with MongoDB Atlas connection in `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://malindupvn_db_user:...
```

### 3. Run the Application

**Start Backend (Terminal 1):**
```bash
cd backend
powershell.exe -ExecutionPolicy Bypass -Command "npm start"
```
Backend runs on: `http://localhost:5000`

**Start Frontend (Terminal 2):**
```bash
cd frontend
powershell.exe -ExecutionPolicy Bypass -Command "npm start"
```
Frontend runs on: `http://localhost:3000`

## 🎯 Features

### Frontend (React)
- **Dashboard** - Overview of restaurant operations
- **Table Selection** - Manage table availability
- **Menu** - Browse and select food items
- **Orders** - Track and manage orders
- **Kitchen** - Kitchen display system
- **Payment** - Process payments
- **Receipt** - Generate receipts

### Backend (Node.js/Express/MongoDB)
- RESTful API for menu items, tables, and orders
- MongoDB database with Mongoose ODM
- CORS enabled for frontend communication
- Complete CRUD operations

## 📡 API Endpoints

### Menu
- `GET /api/menu` - Get all menu items
- `POST /api/menu` - Create menu item
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item

### Tables
- `GET /api/tables` - Get all tables
- `POST /api/tables` - Create table
- `PUT /api/tables/:id` - Update table

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order

## 🛠️ Technology Stack

### Frontend
- React 19
- React Router DOM
- React Toastify
- Context API for state management

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose ODM
- CORS
- dotenv

## 📖 Documentation

- Frontend README: `frontend/README.md`
- Backend README: `backend/README.md`

## 🔧 Development

**Backend Development Mode (with auto-reload):**
```bash
cd backend
powershell.exe -ExecutionPolicy Bypass -Command "npm run dev"
```

**Frontend automatically reloads** when you make changes to the source code.

## 🧪 Testing

**Frontend Tests:**
```bash
cd frontend
powershell.exe -ExecutionPolicy Bypass -Command "npm test"
```

## 📦 Building for Production

**Frontend Build:**
```bash
cd frontend
powershell.exe -ExecutionPolicy Bypass -Command "npm run build"
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 💡 Future Enhancements

- [ ] User authentication and authorization
- [ ] Real-time updates with Socket.io
- [ ] Reports and analytics
- [ ] Inventory management
- [ ] Multi-location support
- [ ] Mobile app version
