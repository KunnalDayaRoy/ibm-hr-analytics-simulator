# IBM HR Employee Attrition & Predictive Analytics Simulator

An executive-level workforce analytics portal designed to visualize, simulate, and audit machine learning-driven employee attrition patterns. The system is built with a sleek glassmorphism dashboard layout, featuring client-side interactive SHAP waterfall calculations, a searchable risk registry, segment analytics, and model performance auditing.

---

## 🚀 Key Features

- **Executive Overview Dashboard**: High-level KPIs displaying headcount, attrition rates, average salary, and tenure with dynamic segment filtering.
- **Workforce Analytics Tab**: Beautiful, interactive charts (using Recharts) to analyze attrition trends by department, overtime status, and role metrics.
- **Employee Risk Registry**: A searchable, sortable data table indexing employees by calculated risk level, with direct routing to the prediction simulator.
- **Live SHAP Risk Simulator**: An explainable AI playground. Modify parameters (Age, Tenure, Job Role, Satisfaction, Overtime, Stock Options) and view real-time updates of the attrition probability accompanied by local SHAP feature contribution waterfall charts.
- **Model Auditing**: Transparent model metrics comparing accuracy, precision, recall, F-1 score, and ROC-AUC curve performance alongside an interactive confusion matrix display.

---

## 🛠️ Data Science & Frontend Stack

- **Frontend**: [React 18](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
- **Charts & Graphs**: [Recharts](https://recharts.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Premium Slate-Glassmorphism CSS
- **Icons**: [Lucide React](https://lucide.dev/)
- **Underlying Machine Learning Concepts Demoed**: XGBoost, SMOTE (synthetic oversampling), and SHAP (Shapley Additive exPlanations) values.

---

## 📂 Project Structure

```text
ibm-hr-analytics-simulator/
├── src/
│   ├── main.tsx                    # Application entry point
│   ├── App.tsx                     # Main App wrapper rendering the dashboard
│   ├── styles/
│   │   ├── index.css               # Global Tailwind & base styling configuration
│   │   └── ibm-index.css           # Premium isolated dashboard theme and classes
│   └── ibm-hr-analytics/           # Core feature folder
│       ├── IbmDashboard.tsx        # Dashboard shell and routing
│       ├── components/             # Dashboard tab views
│       │   ├── OverviewTab.tsx
│       │   ├── WorkforceAnalyticsTab.tsx
│       │   ├── RiskRegistryTab.tsx
│       │   ├── PredictionTab.tsx
│       │   └── EvaluationTab.tsx
│       └── data/
│           └── employeeData.ts     # Mock database and SHAP scoring logic
├── index.html                      # Entry HTML file
├── package.json                    # Script and dependency configuration
├── tsconfig.json                   # TypeScript config references
├── tsconfig.app.json               # Frontend compilation rules
├── tsconfig.node.json              # Vite/Node config compilation rules
└── vite.config.ts                  # Vite bundler configuration with Tailwind
```

---

## 💻 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) installed.

### Installation

1. Clone or download the repository files.
2. Navigate to the project root directory:
   ```bash
   cd ibm-hr-analytics-simulator
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the Vite development server, run:
```bash
npm run dev
```
Open your browser and navigate to the printed local URL (typically `http://localhost:5173`).

### Building for Production

To compile typescript and generate the optimized build bundle in the `dist` folder:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 🌐 Deployment

You can deploy this static React web app easily on services like **Netlify**, **Vercel**, or **GitHub Pages**.

### Deploy to Netlify
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Build the project: `npm run build`
3. Deploy to production: `netlify deploy --prod --dir=dist`

---

## 📄 License

This project is open-source and licensed under the MIT License.
