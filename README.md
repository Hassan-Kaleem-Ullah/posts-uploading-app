# Post Uploading App

A full-stack post management application built with the MERN stack, allowing users to upload, view, and delete posts with image storage powered by ImageKit.

## Features

- Create and upload posts.
- View uploaded posts.
- Delete posts.
- Image uploads and storage using ImageKit.
- Backend API built with Express.
- MongoDB database integration using Mongoose.
- Responsive frontend styled with Tailwind CSS.
- Frontend and backend integration using Axios.
- Automated backend testing using Jest and Supertest.
- Docker multi-stage build with Express serving the production frontend.

## Tech Stack

Frontend
- React 19
- Vite
- Tailwind CSS 4
- Axios

Backend
- Node.js
- Express 5
- MongoDB
- Mongoose
- ImageKit Node SDK
- Multer
- CORS
- dotenv

Testing & Deployment
- Jest
- Supertest
- Docker
- AWS ECR
- AWS ECS

## Application Architecture

The React frontend communicates with the Express REST API using Axios. MongoDB stores application data, while ImageKit handles image uploads and storage.

Tailwind CSS is used to style the frontend interface.

For production, the frontend is built into static files and served by Express. Both frontend and backend are packaged into a single Docker image using a multi-stage build.


## Installation and Setup

Clone the repository:

```terminal
git clone https://github.com/Hassan-Kaleem-Ullah/post-uploading-app.git
cd post-uploading-app
```

### Backend Setup

```terminal
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
MONGO_URL=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Start the backend:

```bash
node server.js
```

### Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

## Running Tests

From the `Backend` directory:

```terminal
npm test
```

Backend tests are written using Jest and Supertest.

## Docker Deployment

Run these commands from the project root.

Build the Docker image:

```terminal
docker build -t post-uploading-app .
```

Run the container:

```terminal
docker run -p 4000:3000 --env-file Backend/.env post-uploading-app
```

Open the application:

`http://localhost:4000`

## Author

**Hassan Kaleem Ullah**

[GitHub Profile](https://github.com/Hassan-Kaleem-Ullah)