# Restaurant POS Backend

A complete backend for a restaurant POS system using Node.js, Express, and MongoDB.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure MongoDB

Edit the `.env` file and replace with your MongoDB connection string:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/posdb
```

**Get MongoDB URI:**
1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string and replace `<username>` and `<password>`

### 3. Run the Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

## 📡 API Endpoints

### Menu Items

- `GET /api/menu` - Get all menu items
- `POST /api/menu` - Create a new menu item
- `PUT /api/menu/:id` - Update a menu item
- `DELETE /api/menu/:id` - Delete a menu item

**Example Request (POST /api/menu):**
```json
{
  "name": "Margherita Pizza",
  "category": "Pizza",
  "price": 12.99,
  "image": "pizza.jpg",
  "available": true
}
```

### Tables

- `GET /api/tables` - Get all tables
- `POST /api/tables` - Create a new table
- `PUT /api/tables/:id` - Update a table

**Example Request (POST /api/tables):**
```json
{
  "tableNumber": 1,
  "status": "Available"
}
```

### Orders

- `GET /api/orders` - Get all orders (with populated table and items)
- `POST /api/orders` - Create a new order
- `PUT /api/orders/:id` - Update order status or payment

**Example Request (POST /api/orders):**
```json
{
  "tableId": "64abc123def456...",
  "items": [
    {
      "itemId": "64xyz789abc123...",
      "quantity": 2,
      "totalPrice": 25.98
    }
  ],
  "status": "Pending",
  "paymentStatus": "Unpaid"
}
```

## 🧪 Testing with Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create a new request
3. Set the method (GET, POST, PUT, DELETE)
4. Enter the URL (e.g., `http://localhost:5000/api/menu`)
5. For POST/PUT requests, add JSON body in the "Body" tab

## 🔗 Connect Frontend

In your React frontend, use Axios to connect:

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Get menu items
const getMenuItems = async () => {
  const response = await axios.get(`${API_URL}/menu`);
  return response.data;
};

// Create order
const createOrder = async (orderData) => {
  const response = await axios.post(`${API_URL}/orders`, orderData);
  return response.data;
};
```

## 📁 Project Structure

```
backend/
├── models/
│   ├── MenuItem.js      # Menu item schema
│   ├── Table.js         # Table schema
│   └── Order.js         # Order schema
├── routes/
│   ├── menuRoutes.js    # Menu API routes
│   ├── tableRoutes.js   # Table API routes
│   └── orderRoutes.js   # Order API routes
├── db.js                # MongoDB connection
├── server.js            # Express server setup
├── .env                 # Environment variables
└── package.json         # Dependencies
```

## 🔐 Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Enable CORS
- **dotenv** - Environment variables
- **nodemon** - Auto-reload during development

## 🚧 Future Enhancements

- Add authentication (JWT)
- Implement Socket.io for real-time updates
- Add input validation
- Add logging middleware
- Add unit tests
