# QuickChat - Real-time Chat Application

A modern real-time chat application built with React, Node.js, Socket.IO, and MongoDB.

## 🚀 Features

- Real-time messaging with Socket.IO
- User authentication (signup/login)
- Profile management with image uploads
- Online user status
- Modern, responsive UI with Tailwind CSS
- Secure password hashing with bcryptjs
- JWT token-based authentication

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Socket.IO Client
- Axios
- React Router DOM
- React Hot Toast

### Backend
- Node.js
- Express.js
- Socket.IO
- MongoDB with Mongoose
- JWT Authentication
- Cloudinary (for image uploads)
- bcryptjs

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account (for image uploads)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configurations:
```env
MONGODB_URI=mongodb://localhost:27017/chatapp
JWT_SECRET=your_strong_jwt_secret_here
PORT=5000
FRONTEND_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

5. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the root directory (frontend):
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update the `.env` file:
```env
VITE_BACKEND_URL=http://localhost:5000
```

5. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔧 Configuration

### MongoDB Setup
- **Local MongoDB**: Make sure MongoDB is running on your system
- **MongoDB Atlas**: Replace the connection string in your `.env` file

### Cloudinary Setup
1. Create a free account at [Cloudinary](https://cloudinary.com/)
2. Get your cloud name, API key, and API secret from the dashboard
3. Add them to your backend `.env` file

### JWT Secret
Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🚦 Usage

1. **Sign Up**: Create a new account with your details
2. **Login**: Sign in with your credentials
3. **Profile**: Update your profile picture and bio
4. **Chat**: Start chatting with other online users (feature in development)

## 🐛 Troubleshooting

### Common Issues

1. **Socket.IO Connection Error**: 
   - Make sure both frontend and backend are running
   - Check if the CORS configuration allows your frontend URL

2. **Database Connection Error**:
   - Verify MongoDB is running
   - Check the connection string in your `.env` file

3. **Authentication Issues**:
   - Ensure JWT_SECRET is set in your backend `.env`
   - Check if the token is being sent in the request headers

4. **Image Upload Issues**:
   - Verify Cloudinary credentials
   - Check image size limits (4MB max)

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/check` - Check authentication status
- `PUT /api/auth/update-profile` - Update user profile

### Messages
- `GET /api/messages` - Get messages (placeholder)

## 🔐 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- CORS protection
- Input validation and sanitization
- Secure headers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Socket.IO for real-time communication
- Tailwind CSS for styling
- Cloudinary for image management