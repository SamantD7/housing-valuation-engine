# 🏡 HPPM: California Housing Valuation Engine

[![React](https://img.shields.io/badge/React-18.x-61dafb.svg?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646cff.svg?style=flat-square&logo=vite)](https://vite.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.x-009688.svg?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com/)
[![XGBoost](https://img.shields.io/badge/Model-XGBoost-ff6f00.svg?style=flat-square&logo=scikitlearn)](https://xgboost.readthedocs.io/)
[![Framer Motion](https://img.shields.io/badge/Animations-Framer_Motion-ff007f.svg?style=flat-square&logo=framer)](https://www.framer.com/motion/)

HPPM is a production-ready, highly interactive Web Application that performs real-time property valuation analysis for home blocks in California. Powered by a pre-trained **XGBoost machine learning pipeline** and built on a modern **React + Vite & FastAPI** framework, it delivers premium, fluid aesthetics with advanced user interactions.

---

## ✨ Features

* **Sleek Glassmorphism Interface**: A customized dashboard with floating layers and theme-specific ambient glowing backdrops.
* **Dynamic Dark / Light Mode**: Seamlessly toggle between deep-space dark mode and high-contrast light mode with synchronized color transitions.
* **Themed Background Animations**: Floating icons (houses, charts, dollar signs, markers) drift, rotate, and dissolve dynamically using hardware-accelerated CSS.
* **California Quick Presets**: Test configurations for Silicon Valley Luxury, LA Coastal Suburbs, and Central Valley Rural regions to auto-fill inputs instantly.
* **Tactile Interactions**: Floating input labels, responsive border-glow highlights, and animated validation warnings.
* **Robust ML Predictions**: Connects to a FastAPI machine learning microservice that scores inputs against the trained California housing dataset.

---

## 🛠️ Tech Stack

### Frontend Client
* **React 18** (Vite SPA template)
* **Framer Motion** (Spring transitions and result panel animation timelines)
* **Lucide Icons** (Vector icon systems)
* **Vanilla CSS Variables** (Performance-focused theme properties)

### Backend API Server
* **FastAPI** (High-performance web API)
* **Uvicorn** (ASGI server)
* **Pandas / Joblib** (Data structures and memory mapping)
* **XGBoost** (Gradient boosted decision trees regression)

---

## 🚀 Local Development

Follow these instructions to run the application on your local machine:

### 1. Run the Python ML Backend
Open a terminal in the root project directory:
```bash
# 1. Activate python virtual environment
.venv\Scripts\activate

# 2. Start the FastAPI API server
python server.py
```
*The backend API server will run at `http://127.0.0.1:8000`.*

### 2. Run the React Frontend Client
Open a second terminal window in the root directory:
```bash
# 1. Navigate to the frontend workspace
cd frontend

# 2. Install dependencies (if not done)
npm install

# 3. Launch Vite development client
npm run dev
```
*The dev server will spin up at `http://localhost:5173/`.*

---

## 📦 Production Deployment

The project is structured to make cloud deployments simple and cost-free:

### Backend Deployment (Render / Railway)
1. Push code to GitHub.
2. Link repository to a new **Web Service** on **Render.com**.
3. Use the following configuration:
   * **Runtime**: `Python`
   * **Build Command**: `pip install -r requirements.txt`
   * **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`
4. Copy the resulting endpoint URL (e.g. `https://my-backend.onrender.com`).

### Frontend Deployment (Vercel / Netlify)
1. Link repository to **Vercel.com**.
2. Set configuration properties:
   * **Framework Preset**: `Vite`
   * **Root Directory**: `frontend`
3. Add Environment Variable:
   * **Key**: `VITE_API_URL`
   * **Value**: Your live Render backend URL.
4. Click **Deploy**.
