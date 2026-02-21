# Neobrutalist ML Analytics Dashboard

A full-stack, ML-powered analytics dashboard with a bold Neobrutalist design.

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS (Neobrutal Theme), Recharts
- **Backend**: Node.js, Express, MongoDB, JWT Auth
- **ML Service**: Python, Flask, Pandas, Scikit-learn

## Prerequisites
- Node.js (v18+)
- Python (v3.8+)
- MongoDB (running locally or Atlas URI)

## Setup

### 1. Backend
```bash
cd backend
npm install
# Ensure .env has MONGO_URI
npm start
```

### 2. ML Service
```bash
cd ml_service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Features
- **Authentication**: Secure Login/Signup.
- **Dashboard**: Real-time KPI cards and charts.
- **Analytics**: Detailed revenue/expense analysis.
- **ML Insights**: Revenue forecasting and anomaly detection using Python ML service.
