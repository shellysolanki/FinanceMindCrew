# Finance Management Backend API

A comprehensive backend API for personal finance management built with Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Secure user registration and login with JWT tokens
- **Account Management**: Create and manage multiple financial accounts (checking, savings, credit cards, etc.)
- **Transaction Tracking**: Record income, expenses, and transfers
- **Category Management**: Organize transactions with custom categories
- **Data Validation**: Comprehensive input validation and error handling
- **Security**: Password hashing, JWT authentication, and data sanitization

## Models

### User
- Personal information (name, email, phone, date of birth)
- Secure password storage with bcrypt
- Account status management

### Account
- Multiple account types (checking, savings, credit card, investment, loan, cash, other)
- Balance tracking
- Currency support
- Bank information storage

### Transaction
- Income, expense, and transfer transactions
- Category association
- Date and amount tracking
- Transfer support between accounts
- Recurring transaction support

### Category
- Custom categories for income and expenses
- Color and icon customization
- Hierarchical category support

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Accounts
- `GET /api/accounts` - Get all user accounts
- `POST /api/accounts` - Create new account
- `GET /api/accounts/:id` - Get account by ID
- `PUT /api/accounts/:id` - Update account
- `DELETE /api/accounts/:id` - Delete account

### Categories
- `GET /api/categories` - Get all user categories
- `POST /api/categories` - Create new category
- `GET /api/categories/:id` - Get category by ID
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Transactions
- `GET /api/transactions` - Get all user transactions (with filtering)
- `POST /api/transactions` - Create new transaction
- `GET /api/transactions/:id` - Get transaction by ID
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd finance-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/finance_app
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system:
   ```bash
   # For local MongoDB
   mongod
   
   # Or use MongoDB Atlas connection string in MONGODB_URI
   ```

5. **Run the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000` (or the port specified in your environment variables).

## API Usage Examples

### Register a new user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create an account (requires authentication)
```bash
curl -X POST http://localhost:5000/api/accounts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Main Checking",
    "type": "checking",
    "balance": 1000,
    "currency": "USD"
  }'
```

### Create a transaction
```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "accountId": "ACCOUNT_ID",
    "categoryId": "CATEGORY_ID",
    "amount": 50.00,
    "type": "expense",
    "description": "Grocery shopping"
  }'
```

## Project Structure

```
finance-backend/
├── config/
│   ├── database.js          # Database connection
│   └── config.js            # Configuration settings
├── middleware/
│   └── auth.js              # Authentication middleware
├── models/
│   ├── User.js              # User model
│   ├── Account.js           # Account model
│   ├── Category.js          # Category model
│   └── Transaction.js       # Transaction model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── users.js             # User routes
│   ├── accounts.js          # Account routes
│   ├── categories.js        # Category routes
│   └── transactions.js      # Transaction routes
├── server.js                # Main server file
├── package.json             # Dependencies and scripts
└── README.md               # This file
```

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS protection
- Error handling without sensitive data exposure

## Development

- Uses nodemon for development auto-restart
- Comprehensive error handling
- Input validation with express-validator
- MongoDB with Mongoose ODM
- RESTful API design

## Next Steps

This backend provides a solid foundation for a finance management application. You can extend it with:

- Frontend integration (React, Vue, Angular)
- Advanced reporting and analytics
- Budget management features
- Investment tracking
- Bill reminders
- Data export functionality
- Mobile app integration

## License

This project is licensed under the ISC License.
