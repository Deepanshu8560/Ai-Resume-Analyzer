# AI Resume Optimization Dashboard

A production-grade Angular application designed to help job seekers optimize their resumes against specific job descriptions using AI-driven insights.

## 🚀 Vision
This project demonstrates an enterprise-ready Angular architecture, featuring standalone components, Signal-based state management, and clear separation of concerns. It provides a SaaS-like experience for resume analysis and ATS optimization.

## 🛠 Tech Stack
-   **Frontend**: Angular 19+, Angular Signals, Reactive Forms, Material Design.
-   **Visuals**: Chart.js for interactive analytics.
-   **Export**: jsPDF & html2canvas for professional PDF reports.
-   **Icons**: Lucide Angular.
-   **State**: Signal-based `ResumeStore` with LocalStorage persistence.

## 🏗 Architecture Decisions
-   **Feature-Based Structure**: Organized by domain logic (`resume-upload`, `dashboard`, `analysis`).
-   **Standalone Components**: Fully utilizing the modern Angular component model.
-   **Signal Store**: Efficient, reactive state management without the boilerplate of NgRx.
-   **Mock AI Service**: Robust simulation of backend NLP processing.
-   **Global Styles**: Centralized CSS tokens for a premium SaaS aesthetic.

## ✨ Key Features
1.  **Multi-Step Wizard**: Sleek Material Stepper for file upload and JD entry.
2.  **AI Matching Engine**: Real-time simulation of resume matching.
3.  **Visual Analytics**: Match percentage, ATS scoring, and competency radar charts.
4.  **PDF Export**: Generation of downloadable professional analysis reports.
5.  **History Tracking**: Persistence of previous analyses using local storage.
6.  **Dark/Light Mode**: Seamless theme switching with persistent user preference.

## 📦 Getting Started
1.  `npm install`
2.  `npm start`
3.  Access at `http://localhost:4200`

## 🧪 Deployment
Ready for deployment to platforms like Vercel or Firebase. 
Build using `npm run build`.
