# CodeSnippetVault

A full-stack web application for securely storing, organizing, and sharing code snippets.

## Features

- User authentication with JWT
- CRUD operations for code snippets
- Public/private snippet visibility
- Syntax highlighting with CodeMirror
- Full-text search across snippets
- Tag-based organization
- Responsive design with Tailwind CSS

## Tech Stack

### Frontend
- React with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- CodeMirror for code editing and syntax highlighting
- Axios for API requests
- React Hook Form for form handling
- React Hot Toast for notifications

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Express Validator for input validation

## Setup and Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (v4+)
- Docker and Docker Compose (optional)

### Using Docker (Recommended)

1. Clone the repository
```bash
git clone https://github.com/guruprasad403/code-snippet-vault.git
cd code-snippet-vault
```

2. Create a `.env` file in the root directory (you can copy from `.env.example`)
```bash
cp .env.example .env
```

3. Update environment variables in the `.env` file

4. Run with Docker Compose
```bash
docker-compose up -d
```

The application will be available at http://localhost:5000

### Manual Setup

1. Clone the repository
```bash
git clone https://github.com/yourusername/code-snippet-vault.git
cd code-snippet-vault
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory (you can copy from `.env.example`)
```bash
cp .env.example .env
```

4. Update environment variables in the `.env` file

5. Run MongoDB locally or update the connection string in `.env`

6. Start the development server
```bash
npm run dev
```

The frontend will be available at http://localhost:5173 and the API at http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Log in and get JWT token
- `GET /api/auth/me` - Get current user (requires authentication)

### Snippets
- `GET /api/snippets` - Get all snippets for the authenticated user
- `GET /api/snippets/public` - Get all public snippets
- `GET /api/snippets/:id` - Get a single snippet
- `POST /api/snippets` - Create a new snippet (requires authentication)
- `PUT /api/snippets/:id` - Update a snippet (requires ownership)
- `DELETE /api/snippets/:id` - Delete a snippet (requires ownership)
- `GET /api/snippets/search?q=...` - Search snippets

## Database Schema

### User
- `username`: String (required, unique)
- `email`: String (required, unique)
- `passwordHash`: String (required)
- `createdAt`, `updatedAt`: Timestamps

### Snippet
- `title`: String (required)
- `description`: String (optional)
- `codeCategory`: String (required)
- `codeContent`: String (required)
- `tags`: Array of Strings (optional)
- `isPublic`: Boolean (default: false)
- `owner`: ObjectId (reference to User)
- `createdAt`, `updatedAt`: Timestamps

