# AI Plagiarism Checker

This project is a full-stack AI-based plagiarism checking system, consisting of a **Node.js backend** and a **React frontend (using Vite)**.

---

## 🗂 Project Structure

```
AI PLAG CHECK SOURCE CODE/
├── backend/
│   ├── corpus/              # Contains source documents (doc1.txt, doc2.txt)
│   ├── node_modules/
│   ├── package.json
│   ├── server.js            # Main backend server (Node.js + Express)
├── plagiarism-checker/
│   ├── public/              # Static public assets
│   ├── src/                 # React frontend source code
│   ├── package.json
│   ├── vite.config.js       # Vite config file
│   ├── index.html
│   ├── .gitignore
```

---

## 🚀 How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ai-plag-check.git
cd "AI PLAG CHECK SOURCE CODE"
```

### 2. Run the Backend

```bash
cd backend
npm install
node server.js
```

By default, this will start the backend on `http://localhost:3000`.

### 3. Run the Frontend

Open a new terminal:

```bash
cd plagiarism-checker
npm install
npm run dev
```

By default, the Vite development server will run at `http://localhost:5173`.

### 4. Access the App

Go to your browser and open: [http://localhost:5173](http://localhost:5173)

---

## 🛠 Technologies Used

- **Frontend**: React, Vite, JavaScript (JSX), CSS
- **Backend**: Node.js, Express
- **Utilities**: Fetch API for communication between frontend and backend

---

## 📁 Corpus

The `backend/corpus` folder contains `.txt` files that are used as the reference documents for checking plagiarism.

---

## 📦 Deployment

You can deploy the frontend using **Vercel**, **Netlify**, or **GitHub Pages**, and host the backend using **Render**, **Railway**, or **Heroku**.

---

## 📅 Last Updated

August 05, 2025
