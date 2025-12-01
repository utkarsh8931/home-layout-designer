**🏡 AI-Powered Home Layout Designer**

An intelligent room planner with drag-drop layout editing, furniture placement, cost prediction & export tools.


---

🚀 **Overview**

The AI-Powered Home Layout Designer is a full-stack web application that helps users design custom home layouts visually.
It combines Next.js (frontend) with a Python AI backend, allowing users to:

Design rooms inside a plot

Customize shapes & dimensions

Add furniture (rectangular, circular, L-shape, custom sizes)

Add doors

Auto-arrange rooms

Export layout as PNG/PDF

Estimate project cost using ML model

Manage multiple room types (Bedroom, Bathroom, Dining Room, Kitchen, Extra Space)


The platform provides a sleek SaaS-style UI, interactive drag-resize controls, and tools for both architecture students and actual home planning.


---

✨ **Key Features**

🧱 **1. Custom Plot & Room Creation**

Define plot dimensions

Add, remove, drag, and resize rooms

Supported room types:

Bedroom

Bathroom

Dining Room

Kitchen

Extra Space (balcony, storage, etc.)


Real-time room dimension display (ft × ft)



---

🛋 2. **Smart Furniture System**

Drag & drop furniture into rooms

Resize, reposition freely

Choose shapes:

Rectangle

Circle

L-Shape


Pre-made furniture palette (Bed, Sofa, Dining Table etc.)

Add custom furniture types

Furniture purchase links (Amazon / IKEA)

Live furniture cost calculation



---

🚪 3. **Door Placement**

Add draggable, resizable doors

Auto-snap to room boundaries

Customize width/height

Remove selected door



---

🤖 4. **AI-Based Layout & Cost Estimation**

Backend ML model predicts base construction cost

Cost varies by:

Room count

Plot size

Room sizes

Furniture usage

Budget type (Low/Medium/High)


Live total cost display



---

🎨 5. **Beautiful SaaS-Style UI**

Animated dark gradient background

Smooth transitions (Framer Motion)

Minimal toolbar (PNG export / PDF / Reset / Copy JSON)

Left-side control panel

Right-side “Placed Furniture” panel

Fully responsive



---

🖼 6. **Export Tools**

Export entire layout as:

PNG Image

PDF Document


Copy JSON version of full project layout



---

🛠 7. **Technologies Used**

Frontend

Next.js 14

React + React-Konva (canvas rendering)

Tailwind CSS

Framer Motion (animations)


Backend

Python

FastAPI / Flask

Machine Learning (scikit-learn)

joblib

Custom trained cost model


Tools

Konva.js (drag/resizing)

jsPDF (PDF export)

HTML Canvas API



---

📦 Project Structure

home-layout-designer/
│
├── frontend/             # Next.js client
│   ├── app/
│   │   ├── page.tsx     # Home + Layout Designer
│   │   ├── globals.css
│   ├── public/
│   └── package.json
│
└── ai_backend/           # Python FastAPI backend
    ├── cost_model.pkl    # ML model
    ├── main.py
    ├── requirements.txt
    └── ...


---

🧩 How to Run Locally

1️⃣ Start Backend

Open terminal inside ai_backend:

cd ai_backend
pip install -r requirements.txt
uvicorn main:app --reload

Backend runs on:

http://localhost:8000


---

2️⃣ Start Frontend

Open new terminal inside frontend:

cd frontend
npm install
npm run dev

Frontend runs on:

http://localhost:3000
