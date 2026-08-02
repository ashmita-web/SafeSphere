# 🛡️ SafeSphere AI

> **Predicting Unsafe Routes Before They Become Dangerous**

SafeSphere AI is an AI-powered women's safety platform that proactively identifies unsafe locations using community reports, public datasets, and real-time contextual information. Instead of reacting after an incident occurs, SafeSphere predicts location risk, recommends safer routes, and provides explainable AI insights to help women make informed travel decisions while enabling authorities to improve urban safety.

## 🌐 Live Demo

🔗 **https://safesphere-safety.lovable.app/**
---

## 🌟 Problem Statement

**PS12 – Women Safety & Security**

> Create an AI-powered system that identifies unsafe locations based on community reports and public data.

---

## 🚀 Features

- 🧠 AI-generated Safety Score (0–100)
- 🗺️ Safe Route Navigation
- 📊 Live Risk Heatmap
- 🚨 Real-Time Risk Alerts
- 🤖 Explainable AI Risk Analysis
- 🏥 Nearby Safe Zones (Police Stations, Hospitals, Metro, etc.)
- 👥 Anonymous Community Reporting
- 🏙️ Civic Action Dashboard for Authorities
- 📈 Dynamic Risk Prediction using AI

---

## 💡 How It Works

1. User enters the destination.
2. SafeSphere collects multiple data sources:
   - Community Reports
   - Crime Statistics
   - Streetlight Availability
   - CCTV Coverage
   - Weather Conditions
   - Crowd Density
   - Time of Day
   - Police Proximity
3. AI processes the data through the Risk Prediction Engine.
4. A dynamic Safety Score is generated.
5. The safest route is recommended.
6. Real-time alerts and AI explanations are provided throughout the journey.

---

## 🏗️ System Architecture

```text
User Mobile App
        │
        ▼
Community Reports + GPS + User Feedback
        │
        ▼
FastAPI Backend
        │
        ▼
Public Data Sources
(Crime • Weather • CCTV • Streetlights)
        │
        ▼
PostgreSQL + PostGIS
        │
        ▼
AI Risk Prediction Engine
        │
        ▼
Safety Score + Safe Route + Alerts
        │
        ▼
Women & Authority Dashboard
```

---

## 🧠 AI Models

### Risk Prediction
- XGBoost
- CatBoost

### NLP
- DistilBERT
- Sentence Transformers

### Computer Vision
- YOLO

### Explainability
- Large Language Model (LLM)

---

## 🛠️ Tech Stack

### Frontend
- React
- Next.js
- Tailwind CSS
- Framer Motion
- Google Maps API

### Backend
- FastAPI
- Python

### Database
- PostgreSQL
- PostGIS

### AI / ML
- XGBoost
- CatBoost
- DistilBERT
- YOLO
- LLM

### Cloud & DevOps
- Docker
- AWS

---

## 🎯 Innovation

Unlike traditional safety applications that respond only after an emergency occurs, SafeSphere AI predicts unsafe locations before incidents happen.

The platform combines:

- AI-powered risk prediction
- Explainable AI
- Community intelligence
- Public safety datasets
- Smart route optimization
- Civic Action Dashboard

to transform women's safety from **reactive response** into **proactive prevention**.

---

## 🏙️ Civic Action Dashboard

SafeSphere AI also empowers city authorities with actionable recommendations by identifying infrastructure improvements that can significantly reduce risk.

Examples include:

- Repairing malfunctioning streetlights
- Installing CCTV cameras
- Increasing police patrol frequency
- Improving pedestrian pathways
- Enhancing public transport accessibility

This enables data-driven urban planning and smarter public safety initiatives.

---

## 📊 Future Scope

- Live crime data integration
- IoT-enabled smart street infrastructure
- Predictive crime hotspot forecasting
- Offline safety mode
- Voice-based SOS assistance
- Wearable device integration
- Smart city analytics dashboard

---

## 📸 Screenshots

> Add application screenshots here.

| Landing Page | Dashboard | Route Recommendation |
|--------------|-----------|----------------------|
| *(Add Image)* | *(Add Image)* | *(Add Image)* |

---

## ⚙️ Installation

```bash
git clone https://github.com/your-username/safesphere-ai.git

cd safesphere-ai

npm install

npm run dev
```

---

## 👩‍💻 Team

Built with ❤️ for improving women's safety through AI.

---

## 📄 License

This project was developed for a hackathon and is intended for educational and demonstration purposes.
