# SkillPath AI

SkillPath AI is a full-stack MERN application designed to help students learn technology skills through personalized AI-generated learning roadmaps. This project is aligned with UN Sustainable Development Goal 4, Quality Education.

## Tech Stack

**Frontend**
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- React Context API
- React Toastify
- Lucide React Icons

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Authentication**
- JWT Authentication
- Bcrypt Password Hashing

**AI**
- Groq API
- Llama models

**Deployment**
- Frontend: Vercel
- Backend: Render

## Project Structure

```text
/
|-- client/         # React frontend
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |-- routes/
|   |   |-- services/
|   |   `-- ...
|   `-- package.json
|
`-- server/         # Node.js backend
    |-- config/
    |-- controllers/
    |-- middleware/
    |-- models/
    |-- routes/
    |-- utils/
    |-- server.js
    `-- package.json
```

## Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
PORT=5000
```

Optional Groq model overrides:

```env
GROQ_ROADMAP_MODEL=llama-3.3-70b-versatile
GROQ_CHAT_MODEL=llama-3.1-8b-instant
GROQ_QUIZ_MODEL=llama-3.1-8b-instant
GROQ_PROJECT_MODEL=llama-3.1-8b-instant
```

## Installation and Setup

Install server dependencies:

```bash
cd server
npm install
```

Install client dependencies:

```bash
cd ../client
npm install
```

Run the backend:

```bash
cd server
npm run dev
```

The server starts on `http://localhost:5000`.

Run the frontend:

```bash
cd client
npm run dev
```

The React app starts on `http://localhost:3000`.

## Deployment

### Backend on Render

1. Push your code to a GitHub repository.
2. Create a new Render Web Service.
3. Set the root directory to `server`.
4. Set the build command to `npm install`.
5. Set the start command to `npm start`.
6. Add the required environment variables in Render.

### Frontend on Vercel

1. Create a Vercel project with the root directory set to `client`.
2. Keep the framework preset as Vite.
3. Configure `client/vercel.json` so `/api/*` rewrites to your deployed backend URL.
4. Deploy the frontend.
