# 🕸️ GitHub Crawler

This project is a **GitHub Stars Crawler** that fetches repositories using the **GitHub GraphQL API** and stores their star counts in a **PostgreSQL database**.  
It is built using **Next.js**, **Node.js**, and **PostgreSQL**, and includes a working **GitHub Actions pipeline**.

---

## 🚀 Features
- Fetches repositories and their star counts from GitHub.
- Stores data efficiently in PostgreSQL.
- Automatically creates or updates rows using `ON CONFLICT`.
- API routes for:
  - `/api/crawl` → Fetch and store GitHub repositories.
  - `/api/getRepos` → Retrieve all stored repositories.
- Includes GitHub Actions pipeline to run crawler automatically.

---

## 🛠️ Tech Stack
- **Next.js 16 (App Router)**
- **PostgreSQL**
- **Apollo Client (GraphQL)**
- **Node.js**
- **Tailwind CSS**

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/github-crawler.git
cd github-crawler
