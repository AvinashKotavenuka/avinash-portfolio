# Avinash Kotavenuka — Portfolio Website (MEAN Stack)

> Personal portfolio built with **MongoDB · Express · Angular · Node.js**

---

## 📁 Project Structure

```
avinash-portfolio/
├── backend/               # Express + MongoDB API
│   ├── models/Contact.js
│   ├── routes/contact.js
│   ├── routes/portfolio.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/              # Angular frontend
│   ├── index.html         # Main portfolio page
│   └── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start (Local)

### 1. Clone the repo
```bash
git clone https://github.com/AvinashKotavenuka/avinash-portfolio.git
cd avinash-portfolio
```

### 2. Start MongoDB locally
```bash
# Install MongoDB if needed, then:
mongod
```

### 3. Start the backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
# Runs on http://localhost:5000
```

### 4. Open the frontend
```bash
# Open frontend/index.html in your browser
# OR serve it:
cd frontend
npx serve .
# Runs on http://localhost:3000
```

---

## 📤 Push to GitHub

```bash
# From the project root:
git init
git add .
git commit -m "🚀 Initial commit — MEAN stack portfolio"
git branch -M main
git remote add origin https://github.com/AvinashKotavenuka/avinash-portfolio.git
git push -u origin main
```

---

## 🌐 Deployment

### Frontend → Netlify (Free, Instant)

1. Go to [netlify.com](https://netlify.com) → **Add new site → Deploy manually**
2. Drag and drop the `frontend/` folder
3. Your site is live! You'll get a URL like `avinash-portfolio.netlify.app`
4. (Optional) Add custom domain in Netlify settings

**OR via Netlify CLI:**
```bash
npm install -g netlify-cli
cd frontend
netlify deploy --prod --dir .
```

### Backend → Render (Free)

1. Push your code to GitHub first (steps above)
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repo
4. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `FRONTEND_URL` = your Netlify URL
6. Click **Deploy**

### MongoDB → MongoDB Atlas (Free)

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster
3. Get your connection string and paste into Render env vars

### Connect Frontend to Backend

In `frontend/index.html`, before the closing `</body>` tag, add:
```html
<script>window.API_URL = 'https://your-render-url.onrender.com';</script>
```

---

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/portfolio` | Get all portfolio data |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | Get all messages (admin) |

---

## ⚡ One-click Netlify Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/AvinashKotavenuka/avinash-portfolio)

---

Built by **Avinash Kotavenuka** | Hyderabad, Telangana | 2027 Batch
