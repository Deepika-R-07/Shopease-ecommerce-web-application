# ShopEase – E-Commerce Web Application

A full-stack e-commerce web application that allows customers to browse products, add items to their cart, place orders, and track their order status. Admins can manage products and customer orders through an admin dashboard.

## 🚀 Live Demo

- **Frontend:** https://shopease-ecommerce-web-application-1.onrender.com
- **Backend:** https://shopease-ecommerce-web-application.onrender.com/

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Deployment
- GitHub
- Render
- MongoDB Atlas

## ✨ Features

### Customer Features
- User registration and login
- Browse products
- Search and filter products
- View product details
- Add products to cart
- Update cart quantities
- Remove products from cart
- Checkout with Cash on Delivery (COD)
- View order history
- Track order status

### Admin Features
- Admin authentication
- Admin dashboard
- Add new products
- Update product details
- Delete products
- View customer orders
- Update order status
- Manage product stock

## 📁 Project Structure

```text
Shopease-ecommerce-web-application/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Deepika-R-07/Shopease-ecommerce-web-application.git
```

```bash
cd Shopease-ecommerce-web-application
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔐 Authentication and Authorization

- JWT-based user authentication.
- Password hashing using bcryptjs.
- Role-based access control for Admin and User.
- Protected routes for authorized users.

## 🛒 Order Management

Customers can place orders using Cash on Delivery. They can view their order history and track order progress.

Admins can view customer orders and update their status:

- Pending
- Confirmed
- Shipped
- Delivered
- Cancelled

## 🌐 Deployment

The application is deployed using Render.

- Frontend: Render Static Site
- Backend: Render Web Service
- Database: MongoDB Atlas

## 👩‍💻 Developer

**Deepika Rajagopal**

GitHub: https://github.com/Deepika-R-07

## 📄 License

This project is licensed under the MIT License.
