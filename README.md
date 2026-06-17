# SkillPath AI

SkillPath AI is a full-stack MERN application designed to help students learn technology skills through personalized AI-generated learning roadmaps. This project is aligned with UN Sustainable Development Goal 4 (Quality Education).

## Tech Stack

**Frontend:**
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- React Context API
- React Toastify
- Lucide React Icons

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB Atlas
- Mongoose

**Authentication:**
- JWT Authentication
- Bcrypt Password Hashing

**AI:**
- Groq API
- LLaMA 3 Model

**Deployment:**
- Frontend: Vercel
- Backend: Render

## Project Structure

```
/
├── client/         # React Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
└── server/         # Node.js Backend
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    ├── server.js
    └── package.json
```

## Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
PORT=5000
```

## Installation and Setup

**1. Clone the repository:**
```bash
git clone <repository_url>
cd skillpath-ai
```

**2. Install server dependencies:**
```bash
cd server
npm install
```

**3. Install client dependencies:**
```bash
cd ../client
npm install
```

**4. Run the development servers:**

- **Backend:** In the `server` directory, run:
  ```bash
  npm run dev
  ```
  The server will start on `http://localhost:5000`.

- **Frontend:** In the `client` directory, run:
  ```bash
  npm run dev
  ```
  The React app will start on `http://localhost:3000`.

## Deployment

### Backend (Render)

1.  Push your code to a GitHub repository.
2.  Go to [Render](https://render.com/) and create a new "Web Service".
3.  Connect your GitHub repository.
4.  Configure the service:
    -   **Name:** skillpath-ai-server
    -   **Root Directory:** `server`
    -   **Build Command:** `npm install`
    -   **Start Command:** `npm start`
5.  Add your environment variables from the `.env` file in the "Environment" section.
6.  Click "Create Web Service". Render will automatically deploy your backend.

### Frontend (Vercel)

1.  Push your code to a GitHub repository (can be the same one).
2.  Go to [Vercel](https://vercel.com/) and create a new project.
3.  Import your GitHub repository.
4.  Configure the project:
    -   **Framework Preset:** Vite
    -   **Root Directory:** `client`
5.  Vercel will automatically detect the settings. You need to set up the proxy to your backend. Create a `vercel.json` file in the `client` directory:
    ```json
    {
      "rewrites": [
        {
          "source": "/api/(.*)",
          "destination": "https://your-render-backend-url.onrender.com/api/$1"
        }
      ]
    }
    ```
    Replace `https://your-render-backend-url.onrender.com` with your actual Render backend URL.
6.  Deploy. Vercel will build and deploy your React application.
