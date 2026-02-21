# Food Management System - Backend API

Node.js/Express REST API with MySQL database and Role-Based Access Control (RBAC).

## Features

- 🔐 JWT Authentication
- 👥 Role-Based Access Control (RBAC)
- 🍔 Restaurant & Menu Management
- 📦 Order Processing
- 💳 Payment Integration
- 🌍 Region-Based Filtering

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: MD5 (matching existing DB schema)
- **Validation**: express-validator
- **Security**: helmet, cors

## Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=fmsdb
JWT_SECRET=your_secret_key
```

4. Import the database schema (provided SQL file)

5. Start the server:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin only)

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID
- `POST /api/restaurants` - Create restaurant
- `PUT /api/restaurants/:id` - Update restaurant
- `DELETE /api/restaurants/:id` - Deactivate restaurant

### Menu Items
- `GET /api/menu/restaurant/:restaurantId` - Get menu by restaurant
- `GET /api/menu/:id` - Get menu item by ID
- `POST /api/menu` - Create menu item
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update order status
- `DELETE /api/orders/:id` - Cancel order

### Payments
- `GET /api/payments/methods` - Get payment methods
- `GET /api/payments/order/:orderId` - Get payment by order
- `POST /api/payments` - Process payment

### Regions
- `GET /api/regions` - Get all regions
- `GET /api/regions/:id` - Get region by ID
- `POST /api/regions` - Create region
- `PUT /api/regions/:id` - Update region
- `DELETE /api/regions/:id` - Delete region

### Roles & Permissions
- `GET /api/roles` - Get all roles
- `GET /api/roles/:id/permissions` - Get role permissions
- `POST /api/roles/:roleId/permissions/:permissionId` - Assign permission
- `DELETE /api/roles/:roleId/permissions/:permissionId` - Remove permission

## Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Roles

1. **ADMIN** - Full system access
2. **MANAGER** - Restaurant management
3. **MEMBER** - Order placement

## Permissions

- `VIEW_RESTAURANTS`
- `CREATE_ORDER`
- `PLACE_ORDER`
- `CANCEL_ORDER`
- `UPDATE_PAYMENT_METHOD`

## Order Status

- `0` - CREATED
- `1` - PLACED
- `2` - CANCELLED
- `3` - DELIVERED

## Payment Status

- `0` - Failed
- `1` - Success

## Error Handling

API returns consistent error responses:
```json
{
  "error": "Error message",
  "details": "Additional details"
}
```

## Security Features

- JWT token authentication
- Role-based access control
- Permission-based authorization
- Helmet security headers
- CORS protection
- SQL injection prevention (parameterized queries)
- Input validation

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```