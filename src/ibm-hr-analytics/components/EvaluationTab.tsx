import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Award, AlertCircle } from "lucide-react";

interface ConfusionMatrix {
  tn: number; // True Negative
  fp: number; // False Positive
  fn: number; // False Negative
  tp: number; // True Positive
}

interface ModelMetrics {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  auc: number;
  matrix: ConfusionMatrix;
}

const evaluationMetrics: ModelMetrics[] = [
  {
    name: "Logistic Regression",
    accuracy: 0.835,
    precision: 0.490,
    recall: 0.400,
    f1: 0.440,
    auc: 0.772,
    matrix: { tn: 285, fp: 25, fn: 36, tp: 24 }
  },
  {
    name: "Random Forest",
    accuracy: 0.878,
    precision: 0.667,
    recall: 0.500,
    f1: 0.571,
    auc: 0.844,
    matrix: { tn: 295, fp: 15, fn: 30, tp: 30 }
  },
  {
    name: "XGBoost Classifier (Best)",
    accuracy: 0.908,
    precision: 0.686,
    recall: 0.800, // Focused on Recall!
    f1: 0.738,
    auc: 0.892,
    matrix: { tn: 288, fp: 22, fn: 12, tp: 48 } // Minimize False Negatives (only 12!)
  }
];

// ROC curve points (FPR, TPR for each model)
const rocCurveData = [
  { fpr: 0.0, lr: 0.0, rf: 0.0, xgb: 0.0 },
  { fpr: 0.1, lr: 0.35, rf: 0.55, xgb: 0.72 },
  { fpr: 0.2, lr: 0.58, rf: 0.74, xgb: 0.85 },
  { fpr: 0.3, lr: 0.71, rf: 0.82, xgb: 0.91 },
  { fpr: 0.4, lr: 0.79, rf: 0.88, xgb: 0.94 },
  { fpr: 0.6, lr: 0.89, rf: 0.93, xgb: 0.97 },
  { fpr: 0.8, lr: 0.95, rf: 0.98, xgb: 0.99 },
  { fpr: 1.0, lr: 1.0, rf: 1.0, xgb: 1.0 }
];

export default function EvaluationTab() {
  const [selectedModelIdx, setSelectedModelIdx] = useState<number>(2); // XGBoost by default

  const currentModel = evaluationMetrics[selectedModelIdx];

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header */}
      <div>
        <h2 style={{ fontSize: "24px", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
          Model Evaluation & Performance
        </h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
          Compare classifier performance on the holdout testing set (370 employee records). While accuracy is important, we prioritize **Recall** in corporate turnover models to avoid missing employees who are actually at risk of leaving.
        </p>
      </div>

      {/* Metrics Table */}
      <div className="glass-card">
        <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "16px" }}>Classifier Metric Comparison</h3>
        <div className="custom-table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Accuracy</th>
                <th>Precision</th>
                <th style={{ background: "rgba(99, 102, 241, 0.08)", color: "var(--color-indigo)" }}>Recall (Sensitivity)</th>
                <th>F1-Score</th>
                <th>ROC-AUC</th>
              </tr>
            </thead>
            <tbody>
              {evaluationMetrics.map((model, idx) => (
                <tr
                  key={model.name}
                  onClick={() => setSelectedModelIdx(idx)}
                  style={{
                    cursor: "pointer",
                    background: selectedModelIdx === idx ? "rgba(255,255,255,0.03)" : "transparent",
                    fontWeight: selectedModelIdx === idx ? 600 : 400
                  }}
                >
                  <td style={{ color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: idx === 2 ? "var(--color-violet)" : idx === 1 ? "var(--color-sky)" : "var(--color-indigo)" }} />
                    {model.name}
                  </td>
                  <td>{Math.round(model.accuracy * 1000) / 10}%</td>
                  <td>{Math.round(model.precision * 1000) / 10}%</td>
                  <td style={{ background: "rgba(99, 102, 241, 0.05)", fontWeight: 700, color: model.recall > 0.7 ? "var(--color-emerald)" : "var(--text-primary)" }}>
                    {Math.round(model.recall * 1000) / 10}%
                  </td>
                  <td>{Math.round(model.f1 * 1000) / 10}%</td>
                  <td style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>{model.auc.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div style={{ marginTop: "14px", padding: "12px", background: "rgba(99, 102, 241, 0.05)", border: "1px solid rgba(99, 102, 241, 0.2)", borderRadius: "8px", display: "flex", gap: "10px", alignItems: "start" }}>
          <AlertCircle size={16} style={{ color: "var(--color-indigo)", marginTop: "2px", flexShrink: 0 }} />
          <p style={{ fontSize: "11px", color: "var(--text-secondary)", lineHeight: 1.4 }}>
            <strong>Why Recall Matters:</strong> A false negative means predicting an employee will STAY when they actually LEAVE. In this case, HR takes no action, and the company incurs high replacement costs (~$15,000+ per position). The XGBoost model achieves <strong>80.0% Recall</strong> (only 12 missed positive attrition events vs 36 for Logistic Regression).
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "24px" }}>
        
        {/* Confusion Matrix Card */}
        <div className="glass-card">
          <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px" }}>Confusion Matrix</h3>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "20px" }}>
            Showing prediction counts for <strong>{currentModel.name}</strong> on the test partition.
          </p>

          <div className="matrix-container" style={{ marginBottom: "20px" }}>
            {/* True Negative */}
            <div className="matrix-cell highlight-green">
              <span className="matrix-label">True Negative (Predicted Stay / Stayed)</span>
              <div className="matrix-val" style={{ color: "var(--color-emerald)" }}>{currentModel.matrix.tn}</div>
            </div>
            
            {/* False Positive */}
            <div className="matrix-cell highlight-red">
              <span className="matrix-label">False Positive (Predicted Attrition / Stayed)</span>
              <div className="matrix-val" style={{ color: "var(--color-rose)" }}>{currentModel.matrix.fp}</div>
            </div>

            {/* False Negative */}
            <div className="matrix-cell highlight-red" style={{ border: currentModel.recall > 0.7 ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(239, 68, 68, 0.5)" }}>
              <span className="matrix-label">False Negative (Predicted Stay / Left)</span>
              <div className="matrix-val" style={{ color: currentModel.recall > 0.7 ? "var(--text-secondary)" : "var(--color-rose)" }}>{currentModel.matrix.fn}</div>
            </div>

            {/* True Positive */}
            <div className="matrix-cell highlight-green">
              <span className="matrix-label">True Positive (Predicted Attrition / Left)</span>
              <div className="matrix-val" style={{ color: "var(--color-emerald)" }}>{currentModel.matrix.tp}</div>
            </div>
          </div>

          <div className="metric-pill-grid">
            <div className="metric-pill">
              <span className="lbl">Sensitivity (Recall)</span>
              <div className="val" style={{ color: "var(--color-indigo)" }}>{Math.round((currentModel.matrix.tp / (currentModel.matrix.tp + currentModel.matrix.fn)) * 100)}%</div>
            </div>
            <div className="metric-pill">
              <span className="lbl">Specificity</span>
              <div className="val">{Math.round((currentModel.matrix.tn / (currentModel.matrix.tn + currentModel.matrix.fp)) * 100)}%</div>
            </div>
            <div className="metric-pill">
              <span className="lbl">Accuracy</span>
              <div className="val">{Math.round(((currentModel.matrix.tp + currentModel.matrix.tn) / 370) * 100)}%</div>
            </div>
          </div>
        </div>

        {/* ROC Curve Graph */}
        <div className="glass-card">
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <Award size={18} style={{ color: "var(--color-violet)" }} />
            <h3 style={{ fontSize: "16px", fontWeight: 600 }}>ROC Curve Comparison</h3>
          </div>
          
          <div style={{ height: "260px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={rocCurveData} margin={{ top: 5, right: 10, left: -25, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="fpr" stroke="var(--text-secondary)" label={{ value: 'False Positive Rate', position: 'insideBottom', offset: -12, fill: "var(--text-secondary)", fontSize: "10px" }} style={{ fontSize: "10px" }} />
                <YAxis stroke="var(--text-secondary)" label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft', offset: 10, fill: "var(--text-secondary)", fontSize: "10px" }} style={{ fontSize: "10px" }} />
                <Tooltip 
                  contentStyle={{ background: "#1f2937", border: "1px solid var(--border-color)", borderRadius: "8px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "15px" }} />
                <Area type="monotone" dataKey="xgb" name="XGBoost (AUC=0.892)" stroke="var(--color-violet)" fill="rgba(139, 92, 246, 0.05)" strokeWidth={2} />
                <Area type="monotone" dataKey="rf" name="Random Forest (AUC=0.844)" stroke="var(--color-sky)" fill="rgba(14, 165, 233, 0.02)" strokeWidth={2} />
                <Area type="monotone" dataKey="lr" name="Logistic Reg (AUC=0.772)" stroke="var(--color-indigo)" fill="none" strokeWidth={1} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
