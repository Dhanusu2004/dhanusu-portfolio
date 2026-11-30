# Dhanusu E – 3D Portfolio

- frontend/index.html : the portfolio page (open it in a browser, or host it on Vercel or Netlify)
- backend/ : Node.js mail API that emails contact form messages to dhanusu13052004@gmail.com

## Quick start
1. cd backend, copy .env.example to .env and fill in your Gmail app password
2. npm install, then npm start
3. In frontend/index.html set `var API = 'http://localhost:5000/api/contact';` to test locally
4. Deploy the backend (Render or Railway), then set API to the deployed address and host the frontend

See backend/README.md for details. Never commit your .env file.
