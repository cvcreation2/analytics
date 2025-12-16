# Lumina Analytics Dashboard

A full-stack demonstration project visualizing sales data with a React frontend, simulated Python backend logic, and AI insights via Google Gemini.

## Features
- **Frontend**: React 18, TypeScript, Tailwind CSS, Recharts.
- **Backend Logic**: Python FastAPI structure with SQLite schema (provided in `backend/`).
- **AI Integration**: Uses Gemini 2.5 Flash to generate actionable business advice from raw data.
- **Design**: Responsive, dark-mode "glassmorphism" aesthetic.

## Setup Instructions

### 1. Frontend (React)
This project is configured as a Vite-compatible React app.

1.  Install dependencies:
    ```bash
    npm install react react-dom lucide-react recharts @google/genai
    ```
2.  Set your API Key:
    *   Create a `.env` file in the root.
    *   Add: `API_KEY=your_google_gemini_api_key`
    *   *Note: For this web-container demo, the app handles missing keys gracefully by disabling AI features.*
3.  Run development server:
    ```bash
    npm run dev
    ```

### 2. Backend (Python)
The backend code is located in the `backend/` directory.

1.  Navigate to `backend/`.
2.  Install dependencies:
    ```bash
    pip install fastapi uvicorn
    ```
3.  Run the server:
    ```bash
    python main.py
    ```
    *The server will initialize `lumina.db` automatically using `schema.sql`.*

### Deployment
- **Frontend**: Ready for Vercel. Connect repository and deploy.
- **Backend**: Ready for standard Python hosting (Render, Railway, AWS).

## Data Pipeline Simulation
The frontend currently uses `services/mockData.ts` to ensure the UI works immediately for demonstration without requiring the Python server to be active. To switch to the real backend, edit `services/apiService.ts` and toggle `USE_MOCK = false`.
