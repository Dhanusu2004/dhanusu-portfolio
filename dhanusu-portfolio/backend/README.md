# Portfolio mail API

Receives your portfolio contact form and emails it to dhanusu13052004@gmail.com.

## Run it
1. In your Google Account turn on 2-Step Verification, then create an App password (Security > App passwords).
2. `cp .env.example .env` and fill in GMAIL_APP_PASSWORD and ALLOWED_ORIGIN.
3. `npm install` then `npm start`.
4. Test: `curl -X POST http://localhost:5000/api/contact -H "Content-Type: application/json" -d '{"name":"Test","email":"a@b.com","message":"Hello"}'`

## Deploy
Host it on Render, Railway or any Node host, and add the same variables from .env in the host's settings.
Then put the deployed address in portfolio-standalone.html (`var API = 'https://your-api.onrender.com/api/contact';`) and host that page on Vercel or Netlify.

Keep .env out of GitHub (add it to .gitignore).
