# E-commerce API

A RESTful API built with Express.js for managing e-commerce products.

## Features

- CRUD operations for products
- JSON-based data storage
- Error handling
- System information logging

## Prerequisites

- Node.js (v12 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd E-commerce
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Start the server:
```bash
npm start
```

The server will run at `http://localhost:4000`

## API Endpoints

### Products

- `GET /products` - Get all products
- `GET /products/:id` - Get a specific product
- `POST /products` - Create a new product
- `PUT /products/:id` - Update a product
- `DELETE /products/:id` - Delete a product

### Request & Response Examples

#### Create Product
```http
POST /products
Content-Type: application/json

{
  "name": "Product Name",
  "price": 99.99
}
```

#### Get Products
```http
GET /products
```

## Project Structure

```
├── data/
│   └── products.json     # JSON data store
├── routes/
│   └── products.js       # Product routes
├── server.js            # Main application file
├── package.json
└── README.md
```

## Error Handling

The API includes error handling for:
- Invalid requests
- Missing required fields
- Server errors
- Not found resources

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
