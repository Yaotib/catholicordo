# ✝ Catholicordo

A Catholic Liturgical Calendar & Daily Readings Information System built with React, FastAPI, and Supabase.

---

## Overview

Catholicordo is a structured information system that allows users to:

- View today's liturgical information at a glance
- Access daily Mass readings (First Reading, Psalm, Gospel)
- Browse the liturgical calendar by date
- See the liturgical season, feast days, and celebration colour for each day

This is **not** a chatbot or RAG system. All liturgical data is stored in Supabase and retrieved directly. Groq (LLaMA 3) is used only to format raw data into clean readable summaries — it never generates or invents readings.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React (Vite) + Tailwind CSS       |
| Backend   | FastAPI (Python)                  |
| Database  | Supabase (PostgreSQL)             |
| Formatter | Groq API (LLaMA 3)                |

---

---

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- A Supabase account
- A Groq API key

---

### 1. Supabase Setup

Go to [supabase.com](https://supabase.com) and create a new project.

Run this in the SQL Editor:

```sql
CREATE TABLE ordo (
  date DATE PRIMARY KEY,
  liturgical_season TEXT NOT NULL,
  liturgical_week INT,
  feast TEXT,
  liturgical_color TEXT NOT NULL,
  first_reading TEXT,
  psalm TEXT,
  gospel TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 2. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside the `backend/` folder:
SUPABASE_URL=https://yourproject.supabase.co
SUPABASE_KEY=your_anon_key_here
GROQ_API_KEY=your_groq_key_here


Start the backend:

```bash
uvicorn main:app --reload
```

Backend runs at `http://localhost:8000`
API docs available at `http://localhost:8000/docs`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint             | Description                        |
|--------|----------------------|------------------------------------|
| GET    | `/today`             | Today's liturgy + Groq summary     |
| GET    | `/readings/{date}`   | Readings for a specific date       |
| GET    | `/calendar`          | Liturgical calendar (filterable)   |

---

## Design

The UI is inspired by Vatican aesthetics and Catholic liturgical tradition:

- **Font:** EB Garamond (sacred, missal-like feel)
- **Colors:** Ivory background, gold accents, liturgical color badges
- **Style:** Minimalist, calm, structured

---

## Environment Variables

| Variable       | Description                  |
|----------------|------------------------------|
| SUPABASE_URL   | Your Supabase project URL    |
| SUPABASE_KEY   | Your Supabase anon key       |
| GROQ_API_KEY   | Your Groq API key            |

---

## Important Notes

- The `.env` file is gitignored and must never be committed
- Groq never generates or interprets readings — formatting only
- All liturgical data must be manually seeded into Supabase

---

## Built By

Yaw Oti Boachie — 2026