# GVR Seafoods Backend API

Backend API for GVR Seafoods built with Express.js and MongoDB.

## Features

- RESTful API architecture
- MongoDB database with Mongoose ODM
- JWT-based authentication
- Role-based access control (Admin, Manager, Staff)
- Image upload to Cloudinary
- Email functionality for contact forms
- Security features (Helmet, CORS, Rate Limiting)
- Input validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB database
- Cloudinary account (for image uploads)

## Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

   - Copy `.env` file and update with your values
   - Add your MongoDB connection string
   - Add JWT secret key
   - Add Cloudinary credentials
   - Add email configuration

3. Start the server:

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/updatepassword` - Update password

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin/Manager)
- `PUT /api/products/:id` - Update product (Admin/Manager)
- `DELETE /api/products/:id` - Delete product (Admin)

### Enquiries

- `GET /api/enquiries` - Get all enquiries (Private)
- `GET /api/enquiries/:id` - Get single enquiry (Private)
- `POST /api/enquiries` - Create enquiry (Public)
- `PUT /api/enquiries/:id` - Update enquiry (Private)
- `DELETE /api/enquiries/:id` - Delete enquiry (Admin)

### Gallery

- `GET /api/gallery` - Get all gallery images
- `GET /api/gallery/:id` - Get single image
- `POST /api/gallery` - Create gallery image (Admin/Manager)
- `PUT /api/gallery/:id` - Update gallery image (Admin/Manager)
- `DELETE /api/gallery/:id` - Delete gallery image (Admin)

### Certifications

- `GET /api/certifications` - Get all certifications
- `GET /api/certifications/:id` - Get single certification
- `POST /api/certifications` - Create certification (Admin/Manager)
- `PUT /api/certifications/:id` - Update certification (Admin/Manager)
- `DELETE /api/certifications/:id` - Delete certification (Admin)

### Contact

- `POST /api/contact` - Send contact form email

### Users

- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user (Admin)
- `PUT /api/users/:id` - Update user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

## Environment Variables

```
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASSWORD=your_password
EMAIL_FROM=noreply@gvrseafoods.com
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

## Project Structure

```
backend/
├── config/
│   ├── db.js
│   └── cloudinary.js
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── enquiryController.js
│   ├── galleryController.js
│   ├── certificationController.js
│   ├── contactController.js
│   └── userController.js
├── middleware/
│   ├── auth.js
│   └── upload.js
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Enquiry.js
│   ├── GalleryImage.js
│   └── Certification.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── enquiryRoutes.js
│   ├── galleryRoutes.js
│   ├── certificationRoutes.js
│   ├── contactRoutes.js
│   └── userRoutes.js
├── utils/
│   ├── jwtUtils.js
│   └── imageUpload.js
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Security Features

- Helmet.js for security headers
- CORS configuration
- Rate limiting
- JWT authentication
- Password hashing with bcrypt
- Input validation
- Role-based access control

## License

ISC
