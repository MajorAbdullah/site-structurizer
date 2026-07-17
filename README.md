# 🏗️ Site Structurizer

![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)

**Site Structurizer** is a powerful AI-driven web utility designed to deconstruct, analyze, and visualize the structure of any website in seconds. Powered by the Google Gemini API, it turns complex URLs into insightful, interactive component breakdowns.

## ✨ Features

- **🧠 AI-Powered Analysis**: Uses the Google Gemini `genai` SDK to deeply analyze website architectures.
- **📊 Interactive Reporting**: View beautifully rendered analysis reports of any submitted URL.
- **⚡ Blazing Fast UI**: Built with Vite and React for a highly responsive, modern user experience.
- **🔄 Recursive Exploration**: Click on parsed internal links to seamlessly queue and analyze sub-pages.
- **🛡️ Type-Safe Architecture**: Written entirely in strict TypeScript for robust, error-free operation.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- A Google Gemini API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/MajorAbdullah/site-structurizer.git
   cd site-structurizer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Rename `.env.example` to `.env.local` and add your Gemini API Key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 🛠️ Tech Stack

- **Framework**: React 19, Vite
- **Language**: TypeScript
- **AI Integration**: `@google/genai` (Gemini SDK)

---
*Built to deconstruct the web.*
