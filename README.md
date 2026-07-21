# AI-Powered Pharma QMS Customer Complaint Management System

An enterprise-grade, regulatory-compliant **Customer Complaint & CAPA Management System** engineered specifically for the pharmaceutical manufacturing industry (covering both Active Pharmaceutical Ingredients - **API** and Finished Dosage Forms - **FDF**). 

Built in alignment with **ICH Q9 Quality Risk Management**, **21 CFR Part 211**, and **EU GMP Chapter 8** guidelines.

---

## 🌟 Key Features & AI Agents Workflow

```
Raw Document / Email Ingestion
           │
           ▼
1. Complaint Ingestion Agent (Parses API/FDF, Batch #, Expiry, Defect Category)
           │
           ▼
2. Completeness Audit Agent (Evaluates 0-100% QMS score, generates Customer Clarification Email)
           │
           ▼
3. Risk Classification Agent (Categorizes Critical / Major / Minor, triggers 15-Day FDA Field Alert flag)
           │
           ▼
4. Duplicate Complaint Detector (Semantic batch & defect similarity comparison)
           │
           ▼
5. Root Cause Recommendation Agent (Pharma 5-Why Analysis & Ishikawa Fishbone Diagram)
           │
           ▼
6. CAPA Recommendation Agent (Formulates Immediate Containment, Corrective, Preventive & 30-day Effectiveness plan)
           │
           ▼
7. Summary & Reporting Agent (Generates Health Hazard Evaluation [HHE] & Formal Customer Response Letter)
```

---

## 🛠️ Mandatory Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React (Vite), Redux Toolkit (`@reduxjs/toolkit`), Google Inter Font, Lucide Icons, Recharts |
| **Backend** | Python 3.10+, FastAPI, Async SQLAlchemy, SQLite / PostgreSQL |
| **AI Agent Framework** | **LangGraph** (`StateGraph` multi-agent state machine) |
| **LLMs Engine** | **Groq API** (`gemma2-9b-it` primary, `llama-3.3-70b-versatile` reasoning) with Heuristic State Fallback |

---

## 📁 Repository Structure

```
d:/avio/
├── backend/
│   ├── app/
│   │   ├── api/             # FastAPI Endpoint Routers (complaints, capa, analytics, health)
│   │   ├── core/            # Configuration & Database Connection
│   │   ├── graph/           # LangGraph StateGraph, Agent Nodes & Workflow
│   │   ├── models/          # SQLAlchemy Models (Complaint, CAPA)
│   │   ├── schemas/         # Pydantic Schemas
│   │   └── services/        # Groq LLM Adapter (`gemma2-9b-it`) & PDF Parser
│   ├── samples/             # Realistic sample complaint documents (PDFs & Text)
│   ├── seed_db.py           # Database Seeder script
│   ├── requirements.txt
│   └── main.py
├── frontend/
│   ├── src/
│   │   ├── components/      # RiskBadge, CompletenessWidget, DuplicateWidget, RootCauseWidget, CapaWidget, SummaryWidget, GroqModal
│   │   ├── pages/           # Dashboard, ComplaintList, NewComplaint, ComplaintDetail, CapaList
│   │   ├── store/           # Redux Toolkit Slices (complaintSlice, uiSlice, capaSlice)
│   │   ├── index.css        # Glassmorphism Design System & Google Inter Theme
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Python 3.10+
- Node.js 18+

### 2. Backend Setup
```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Seed database with realistic API & FDF sample complaints
python seed_db.py

# Start FastAPI server (runs on http://localhost:8000)
python -m uvicorn app.main:app --reload --port 8000
```

### 3. Frontend Setup
```bash
cd frontend

# Install Node dependencies
npm install

# Start React Dev Server (runs on http://localhost:5173)
npm run dev
```

---

## 🔑 Groq API Key Configuration (Optional)
The system is pre-configured with a Groq LLM adapter supporting:
- Primary Model: `gemma2-9b-it`
- Context & Reasoning Model: `llama-3.3-70b-versatile`

Click the **"Configure Groq API Key"** button in the top navbar to insert your key. If unconfigured or offline, the system seamlessly uses intelligent QMS heuristic rules so all features remain 100% operational during offline demonstrations.

---

## 🎥 10–15 Minute Demo Video Outline & Script Guide

When recording your submission video, cover the following structure:

1. **Introduction (1 min)**:
   - System overview: Pharma Customer Complaint System for API & FDF manufacturing.
   - Core compliance requirements: 21 CFR Part 211, ICH Q9 Risk Matrix, FDA 15-Day Field Alert.
2. **Frontend Workflow & Aesthetics (3 mins)**:
   - Show Executive Dashboard, Risk Pie Chart, API vs FDF split, and Monthly Trends.
   - Show Complaint Registry with filtering by Risk Level, Status, Product Category.
   - Demonstrate Intake Wizard: Drag-and-drop document upload + quick test sample buttons (*Critical Sterility*, *Major Assay OOS*, *Minor Packaging*).
3. **LangGraph Implementation & Code Architecture (4 mins)**:
   - Walk through `backend/app/graph/workflow.py` and `nodes.py`.
   - Explain `StateGraph(ComplaintState)` state transitions: Ingestion → Completeness → Risk → Duplicate → RCA → CAPA → Summary.
   - Explain `gemma2-9b-it` LLM prompt engineering and fallback design.
4. **Interactive AI Tools Demonstration (4 mins)**:
   - **Completeness Checker**: Show 0-100% audit score and 1-click Customer Clarification Email generator.
   - **Risk Classifier**: Highlight Critical safety escalation and 15-day FDA alert banner.
   - **Duplicate Detector**: Show semantic batch & defect similarity match.
   - **RCA Recommender**: Show 5-Why analysis and 6-M Ishikawa Fishbone breakdown.
   - **CAPA Generator**: Show Immediate Containment, Corrective, Preventive, and 30-day Effectiveness check.
   - **Summary & Letter Generator**: Show 1-page Health Hazard Evaluation (HHE) report and Customer Response Letter export.
5. **Key Design Decisions & Conclusion (2 mins)**:
   - Explain Redux Toolkit state management, glassmorphism UI design system with Google Inter font, and dual API/FDF pharmaceutical scope.
