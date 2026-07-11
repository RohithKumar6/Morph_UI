# Morph_UI
# 💻 MorphUI: The Living, Breathing Website

> **The Best UI/UX & AI Innovation**
> *A website that evolves based on user interaction using Darwinian Genetic Algorithms.*


## 🚀 The Problem vs. Solution

**The Problem:** Modern UI is static. A designer builds it once, and it stays frozen forever, ignoring what users actually prefer.

**The Solution:** MorphUI is a "Living Organism."
1.  **It Starts Random:** The site launches with random traits (Colors, Layouts, Copy).
2.  **It Observes:** We track user engagement (Clicks, Time on Page).
3.  **It Breeds:** Using a **Genetic Algorithm**, the system keeps the "fittest" designs and breeds them to create better offspring.
4.  **It Mutates:** We inject random mutations and use **Google Gemini AI** to write fresh copy dynamically.

---

## 🛠️ Tech Stack

### **Frontend (The Body)**
* **Framework:** Next.js 14 (React)
* **Styling:** Tailwind CSS + Framer Motion
* **Visuals:** `react-tsparticles` (Constellation Neural Network Background)
* **3D Physics:** CSS 3D Transforms (Wireframe Cubes/Spheres)

### **Backend (The Brain)**
* **API:** FastAPI (Python)
* **Database:** Redis (High-speed DNA Storage)
* **AI Engine:** Google Gemini Pro (Dynamic Copywriting)
* **Logic:** Custom Genetic Algorithm (Selection, Crossover, Mutation)

---

## ✨ Key Features

### 1. 🧬 Real-Time Evolution
The site physically changes shape, color, and font based on survival of the fittest.
- **Crossover:** Mixes the "Color" of Parent A with the "Shape" of Parent B.
- **Mutation:** 30% chance to introduce a totally new trait (Chaos Theory).

### 2. 🧠 Generative AI Copywriting
We don't just change colors. We use **Google Gemini** to write headlines that match the design's "Mood."
- *If Red:* AI writes aggressive, powerful text.
- *If Cyan:* AI writes futuristic, technical text.

### 3. 📊 The God Mode Dashboard
A real-time control room to monitor the species.
- **Fitness Graphs:** Visualize the "Click-Through Rate" (CTR) evolution over generations.
- **Reset Universe:** A "Big Bang" button to wipe the gene pool and start over.

### 4. 🧪 DNA Inspector
A transparent developer tool (bottom-right) that reveals the raw JSON "Gene" driving the current UI.

---

## ⚡ How to Run Locally

### Prerequisites
* Node.js & npm
* Python 3.8+
* Redis (Running locally or via Docker)

### 1. Start the Brain (Backend)
```bash
cd backend
pip install -r requirements.txt
# Ensure Redis is running!
uvicorn main:app --reload
