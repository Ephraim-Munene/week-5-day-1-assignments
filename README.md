# 🌍 Kenyan Cities API — Express CRUD Assignment

&gt; Week 5, Day 1 — Node.js & Express Backend Assignment  
&gt; A beginner-friendly REST API built with Express.js featuring full CRUD operations, query filtering, and input validation.

---

## 📑 Table of Contents

- [About](#about)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Testing with cURL](#testing-with-curl)
- [Project Structure](#project-structure)
- [What I Learned](#what-i-learned)
- [Author](#author)

---

## 🎯 About

This project is a simple REST API that manages a list of **Kenyan cities** stored in-memory. It was built as part of a backend development course to practice:

- Creating Express routes
- Handling HTTP methods (GET, POST, DELETE, PATCH)
- Using query parameters and URL parameters
- Validating incoming data
- Returning proper HTTP status codes

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime environment |
| **Express.js** | Web framework for building the API |
| **ES Modules** | Modern `import/export` syntax (`"type": "module"`) |

---

## ✨ Features

- ✅ **GET /api/cities** — Retrieve all cities with optional filtering
  - Filter by `county` (case-insensitive)
  - Filter by `minPopulation`
  - Combine both filters
- ✅ **POST /api/cities** — Create a new city with validation
- ✅ **DELETE /api/cities/:id** — Remove a city by ID
- ✅ **GET /api/cities/:id** — Get a single city by ID *(bonus)*
- ✅ **PATCH /api/cities/:id** — Partially update a city *(bonus)*

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed (v14+ recommended)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/week-5-day-1-assignment.git
cd week-5-day-1-assignment

# 2. Install dependencies
npm install

# 3. Start the server
node server.js