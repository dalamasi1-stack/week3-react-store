# Products Store – Weeks 3, 4 & 5

A full-stack products store built with React, Node.js, Express, and MongoDB.

## Features

### Frontend
- Display products from the backend API.
- View product details.
- Add new products through a form.
- Display product images, prices, descriptions, and categories.
- Loading and error states.
- React Router navigation.

### Backend
- REST API built with Node.js and Express.
- MongoDB database integration using Mongoose.
- Create, read, update, and delete products.
- Input validation and error handling.
- CORS enabled.

## Technologies

- React
- Vite
- JavaScript
- Node.js
- Express
- MongoDB
- Mongoose
- Postman

## Project Structure

- `src/` – React frontend
- `src/components/` – Reusable React components
- `src/pages/` – Application pages
- `backend/server.js` – Express server and API routes
- `backend/models/Product.js` – Product database model

## Run Locally

### 1. Install frontend dependencies

```bash
npm install
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the connection string with your own MongoDB connection string.

### 4. Start the backend

From the `backend` folder:

```bash
npm start
```

The API runs at:

`http://localhost:5000`

### 5. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get one product |
| POST | `/products` | Create a product |
| PUT | `/products/:id` | Replace a product |
| PATCH | `/products/:id` | Update product fields |
| DELETE | `/products/:id` | Delete a product |

## Testing

All API routes were tested using Postman, including successful requests and validation errors.

## Security

- `.env` is excluded from Git.
- `node_modules` is excluded from Git.

## Author

dalamasi1-stack