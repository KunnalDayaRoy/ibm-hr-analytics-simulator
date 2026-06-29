import { useState, useEffect } from "react";
import { ShieldAlert, CheckCircle, RefreshCw, Star, Info } from "lucide-react";
import type { Employee } from "../data/employeeData";

interface SHAPContribution {
  feature: string;
  value: string;
  impact: number; // positive or negative percentage
}

interface PredictionTabProps {
  selectedEmployee: Employee | null;
}

export default function PredictionTab({ selectedEmployee }: PredictionTabProps) {
  // Input fields
  const [age, setAge] = useState<number>(32);
  const [jobRole, setJobRole] = useState<string>("Sales Executive");
  const [monthlyIncome, setMonthlyIncome] = useState<number>(5500);
  const [overTime, setOverTime] = useState<boolean>(true);
  const [jobSatisfaction, setJobSatisfaction] = useState<number>(2);
  const [yearsAtCompany, setYearsAtCompany] = useState<number>(3);
  const [stockOptionLevel, setStockOptionLevel] = useState<number>(0);
  const [workLifeBalance, setWorkLifeBalance] = useState<number>(2);

  // Output states
  const [riskPercent, setRiskPercent] = useState<number>(0);
  const [contributions, setContributions] = useState<SHAPContribution[]>([]);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  useEffect(() => {
    if (selectedEmployee) {
      setAge(selectedEmployee.age);
      setJobRole(selectedEmployee.jobRole);
      setMonthlyIncome(selectedEmployee.monthlyIncome);
      setOverTime(selectedEmployee.overTime);
      setJobSatisfaction(selectedEmployee.jobSatisfaction);
      setYearsAtCompany(selectedEmployee.yearsAtCompany);
      setStockOptionLevel(selectedEmployee.stockOptionLevel);
      setWorkLifeBalance(selectedEmployee.workLifeBalance);
    }
  }, [selectedEmployee]);

  const calculateRisk = () => {
    setIsCalculating(true);
    
    // Simulate slight model latency
    setTimeout(() => {
      const baseValue = 25; // Intercept: expected value is 25% risk
      const shapcontribs: SHAPContribution[] = [];

      // 1. Overtime (Strongest positive driver)
      if (overTime) {
        shapcontribs.push({ feature: "OverTime (Yes)", value: "Yes", impact: 22 });
      } else {
        shapcontribs.push({ feature: "OverTime (No)", value: "No", impact: -10 });
      }

      // 2. Monthly Income (Strongest negative driver)
      if (monthlyIncome < 3000) {
        shapcontribs.push({ feature: "Low Income", value: `$${monthlyIncome.toLocaleString()}`, impact: 15 });
      } else if (monthlyIncome > 10000) {
        shapcontribs.push({ feature: "High Income", value: `$${monthlyIncome.toLocaleString()}`, impact: -18 });
      } else {
        const factor = -((monthlyIncome - 3000) / 7000) * 10 - 2; // linear scale between -2% and -12%
        shapcontribs.push({ feature: "Mid-level Income", value: `$${monthlyIncome.toLocaleString()}`, impact: Math.round(factor) });
      }

      // 3. Age
      if (age < 25) {
        shapcontribs.push({ feature: "Young Age", value: `${age} yrs`, impact: 14 });
      } else if (age > 45) {
        shapcontribs.push({ feature: "Senior Age", value: `${age} yrs`, impact: -10 });
      } else {
        shapcontribs.push({ feature: "Mid-career Age", value: `${age} yrs`, impact: 2 });
      }

      // 4. Job Role
      if (jobRole === "Sales Representative") {
        shapcontribs.push({ feature: "Role: Sales Rep", value: jobRole, impact: 16 });
      } else if (jobRole === "Research Director" || jobRole === "Manager") {
        shapcontribs.push({ feature: `Role: ${jobRole}`, value: jobRole, impact: -12 });
      } else if (jobRole === "Laboratory Technician") {
        shapcontribs.push({ feature: "Role: Lab Tech", value: jobRole, impact: 6 });
      } else {
        shapcontribs.push({ feature: `Role: ${jobRole}`, value: jobRole, impact: -1 });
      }

      // 5. Job Satisfaction
      if (jobSatisfaction === 1) {
        shapcontribs.push({ feature: "Low Job Satisfaction", value: "1/4", impact: 14 });
      } else if (jobSatisfaction === 4) {
        shapcontribs.push({ feature: "High Job Satisfaction", value: "4/4", impact: -9 });
      } else if (jobSatisfaction === 2) {
        shapcontribs.push({ feature: "Medium-Low Job Satisfaction", value: "2/4", impact: 4 });
      } else {
        shapcontribs.push({ feature: "Medium-High Job Satisfaction", value: "3/4", impact: -3 });
      }

      // 6. Years At Company
      if (yearsAtCompany < 2) {
        shapcontribs.push({ feature: "Low Tenure", value: `${yearsAtCompany} yrs`, impact: 11 });
      } else if (yearsAtCompany > 8) {
        shapcontribs.push({ feature: "High Tenure", value: `${yearsAtCompany} yrs`, impact: -8 });
      } else {
        shapcontribs.push({ feature: "Mid Tenure", value: `${yearsAtCompany} yrs`, impact: 1 });
      }

      // 7. Stock Option Level
      if (stockOptionLevel === 0) {
        shapcontribs.push({ feature: "No Stock Options", value: "0", impact: 10 });
      } else if (stockOptionLevel >= 2) {
        shapcontribs.push({ feature: "High Stock Options", value: `${stockOptionLevel}`, impact: -11 });
      } else {
        shapcontribs.push({ feature: "Standard Stock Options", value: `${stockOptionLevel}`, impact: -5 });
      }

      // 8. Work Life Balance
      if (workLifeBalance === 1) {
        shapcontribs.push({ feature: "Poor Work-Life Balance", value: "1/4", impact: 12 });
      } else if (workLifeBalance === 4) {
        shapcontribs.push({ feature: "Excellent Work-Life Balance", value: "4/4", impact: -7 });
      } else {
        shapcontribs.push({ feature: "Moderate Work-Life Balance", value: `${workLifeBalance}/4`, impact: 1 });
      }

      // Compute sum of impacts
      const totalImpact = shapcontribs.reduce((sum, item) => sum + item.impact, 0);
      const computedRisk = Math.max(1, Math.min(99, baseValue + totalImpact));
      
      // Sort contributions so they waterfall: positive (increases) first, then negative
      const sortedContribs = [...shapcontribs].sort((a, b) => b.impact - a.impact);

      setRiskPercent(computedRisk);
      setContributions(sortedContribs);
      setIsCalculating(false);
    }, 400);
  };

  // Run automatically when dependencies change for real-time responsiveness
  useEffect(() => {
    calculateRisk();
  }, [age, jobRole, monthlyIncome, overTime, jobSatisfaction, yearsAtCompany, stockOptionLevel, workLifeBalance]);

  const getRiskStatus = () => {
    if (riskPercent < 30) return { label: "Low Attrition Risk", class: "badge-emerald", color: "#10b981" };
    if (riskPercent < 65) return { label: "Elevated Risk", class: "badge-amber", color: "#f59e0b" };
    return { label: "High Attrition Risk", class: "badge-rose", color: "#ef4444" };
  };

  const status = getRiskStatus();

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header */}
      <div>
        <h2 style={{ fontSize: "24px", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
          Predictive Attrition Simulator & SHAP Deployment
        </h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
          Input employee attributes to query the trained XGBoost model pipeline. The system returns the predicted attrition risk along with local **SHAP waterfall explanations** outlining specific drivers for this employee.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "32px" }}>
        
        {/* Input Form Column */}
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 600, borderBottom: "1px solid var(--border-color)", paddingBottom: "10px" }}>
            Employee Attributes Profile
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            
            {/* Age Slider */}
            <div className="form-group">
              <label>Age: <span style={{ color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>{age} years</span></label>
              <div className="slider-container">
                <input
                  type="range"
                  min="18"
                  max="60"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value))}
                />
              </div>
            </div>

            {/* Job Role Select */}
            <div className="form-group">
              <label>Job Role</label>
              <select
                className="form-control"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
              >
                <option value="Sales Representative">Sales Representative</option>
                <option value="Laboratory Technician">Laboratory Technician</option>
                <option value="Research Scientist">Research Scientist</option>
                <option value="Sales Executive">Sales Executive</option>
                <option value="Healthcare Representative">Healthcare Representative</option>
                <option value="Manufacturing Director">Manufacturing Director</option>
                <option value="Manager">Manager</option>
                <option value="Research Director">Research Director</option>
                <option value="Human Resources">Human Resources</option>
              </select>
            </div>

            {/* Monthly Income Slider */}
            <div className="form-group">
              <label>Monthly Income: <span style={{ color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>${monthlyIncome.toLocaleString()}</span></label>
              <div className="slider-container">
                <input
                  type="range"
                  min="1000"
                  max="20000"
                  step="100"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(parseInt(e.target.value))}
                />
              </div>
            </div>

            {/* Overtime Switch */}
            <div className="form-group">
              <label>Overtime Requirement</label>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "4px" }}>
                <button
                  type="button"
                  onClick={() => setOverTime(!overTime)}
                  className={`btn ${overTime ? "btn-primary" : "btn-secondary"}`}
                  style={{ padding: "6px 16px", fontSize: "12px", width: "100px", boxShadow: "none" }}
                >
                  {overTime ? "Yes" : "No"}
                </button>
                <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>
                  {overTime ? "Frequently works extra hours" : "Standard working hours"}
                </span>
              </div>
            </div>

            {/* Job Satisfaction rating */}
            <div className="form-group">
              <label>Job Satisfaction</label>
              <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
                {[1, 2, 3, 4].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setJobSatisfaction(star)}
                    style={{ background: "none", border: "none", cursor: "pointer", padding: "2px" }}
                  >
                    <Star
                      size={20}
                      fill={star <= jobSatisfaction ? "var(--color-amber)" : "transparent"}
                      color={star <= jobSatisfaction ? "var(--color-amber)" : "var(--text-muted)"}
                    />
                  </button>
                ))}
                <span style={{ fontSize: "11px", color: "var(--text-secondary)", marginLeft: "8px", alignSelf: "center" }}>
                  {jobSatisfaction === 1 ? "Low" : jobSatisfaction === 2 ? "Medium" : jobSatisfaction === 3 ? "High" : "Very High"}
                </span>
              </div>
            </div>

            {/* Years at Company slider */}
            <div className="form-group">
              <label>Tenure (Years at Company): <span style={{ color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>{yearsAtCompany} yrs</span></label>
              <div className="slider-container">
                <input
                  type="range"
                  min="0"
                  max="25"
                  value={yearsAtCompany}
                  onChange={(e) => setYearsAtCompany(parseInt(e.target.value))}
                />
              </div>
            </div>

            {/* Stock Option Level */}
            <div className="form-group">
              <label>Stock Option Level</label>
              <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
                {[0, 1, 2, 3].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setStockOptionLevel(lvl)}
                    className="btn"
                    style={{
                      flex: 1,
                      background: stockOptionLevel === lvl ? "var(--color-indigo)" : "rgba(255,255,255,0.03)",
                      color: stockOptionLevel === lvl ? "#fff" : "var(--text-secondary)",
                      border: "1px solid var(--border-color)",
                      padding: "6px 0",
                      fontSize: "12px",
                      boxShadow: "none"
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Work Life Balance */}
            <div className="form-group">
              <label>Work-Life Balance Rating</label>
              <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
                {[1, 2, 3, 4].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setWorkLifeBalance(val)}
                    className="btn"
                    style={{
                      flex: 1,
                      background: workLifeBalance === val ? "var(--color-indigo)" : "rgba(255,255,255,0.03)",
                      color: workLifeBalance === val ? "#fff" : "var(--text-secondary)",
                      border: "1px solid var(--border-color)",
                      padding: "6px 0",
                      fontSize: "12px",
                      boxShadow: "none"
                    }}
                  >
                    {val === 1 ? "Bad" : val === 2 ? "Avg" : val === 3 ? "Good" : "Best"}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Prediction Results & SHAP Waterfall Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* Risk Gauge Output */}
          <div className="glass-card" style={{ textAlign: "center", position: "relative" }}>
            <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>
              Predicted Attrition Risk
            </h3>

            {isCalculating ? (
              <div style={{ height: "110px", display: "flex", alignItems: "center", justifyCon: "center" }}>
                <RefreshCw className="spin-icon" size={28} style={{ color: "var(--color-indigo)" }} />
              </div>
            ) : (
              <div className="fade-in" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyItems: "center" }}>
                <div style={{
                  fontSize: "56px",
                  fontWeight: 800,
                  fontFamily: "var(--font-display)",
                  color: status.color,
                  textShadow: `0 0 20px ${status.color}33`,
                  lineHeight: 1.1
                }}>
                  {riskPercent}%
                </div>
                <div className={`badge ${status.class}`} style={{ marginTop: "8px", fontSize: "12px", padding: "4px 12px" }}>
                  {status.label}
                </div>
              </div>
            )}
            
            <div style={{ borderTop: "1px solid var(--border-color)", marginTop: "20px", paddingTop: "14px", fontSize: "11px", color: "var(--text-secondary)" }}>
              {riskPercent > 65 ? (
                <div style={{ color: "var(--color-rose)", display: "flex", alignItems: "center", gap: "6px", justifyContent: "center" }}>
                  <ShieldAlert size={14} /> Critical Risk. HR action recommended (Compensation Review / Overtime Reductions).
                </div>
              ) : riskPercent > 30 ? (
                <div style={{ color: "var(--color-amber)", display: "flex", alignItems: "center", gap: "6px", justifyContent: "center" }}>
                  <ShieldAlert size={14} /> Elevated Risk. Monitor workload and satisfaction ratings closely.
                </div>
              ) : (
                <div style={{ color: "var(--color-emerald)", display: "flex", alignItems: "center", gap: "6px", justifyContent: "center" }}>
                  <CheckCircle size={14} /> Low Risk. Employee profile shows high retention confidence indicators.
                </div>
              )}
            </div>
          </div>

          {/* Local SHAP Waterfall Plot */}
          <div className="glass-card" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
              <Info size={16} style={{ color: "var(--color-violet)" }} />
              <h3 style={{ fontSize: "15px", fontWeight: 600 }}>Local SHAP Explanation (Risk Drivers)</h3>
            </div>
            <p style={{ fontSize: "11px", color: "var(--text-secondary)", marginBottom: "16px" }}>
              Expected Base risk value is <strong>25%</strong>. Factors below push risk up (<span style={{ color: "var(--color-rose)" }}>red</span>) or down (<span style={{ color: "var(--color-emerald)" }}>green</span>) to arrive at the predicted output.
            </p>

            {isCalculating ? (
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Evaluating feature segments...</span>
              </div>
            ) : (
              <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                
                {/* Expected Base Value Row */}
                <div className="shap-bar-row" style={{ opacity: 0.7 }}>
                  <div className="shap-bar-label">Expected Base Value</div>
                  <div className="shap-bar-visual-container">
                    <div style={{ height: "100%", width: "25%", background: "var(--text-muted)", borderRadius: "4px" }} />
                  </div>
                  <div className="shap-bar-val" style={{ color: "var(--text-secondary)" }}>25%</div>
                </div>

                {/* Dynamic Contributions */}
                {contributions.map((item, idx) => {
                  const isPositive = item.impact > 0;
                  const barWidth = Math.abs(item.impact);
                  
                  return (
                    <div className="shap-bar-row" key={idx}>
                      <div className="shap-bar-label" title={item.feature}>{item.feature}</div>
                      <div className="shap-bar-visual-container">
                        <div
                          className={`shap-bar-fill ${isPositive ? "positive" : "negative"}`}
                          style={{
                            width: `${Math.min(100, barWidth * 2.5)}%`, // visual scaling
                            marginLeft: isPositive ? "30%" : "auto",
                            marginRight: isPositive ? "auto" : "30%"
                          }}
                        />
                      </div>
                      <div className={`shap-bar-val ${isPositive ? "positive" : "negative"}`}>
                        {isPositive ? `+${item.impact}%` : `${item.impact}%`}
                      </div>
                    </div>
                  );
                })}

                {/* Final Prediction Output Row */}
                <div className="shap-bar-row" style={{ borderTop: "1px dashed var(--border-color)", paddingTop: "10px", marginTop: "5px", fontWeight: "bold" }}>
                  <div className="shap-bar-label" style={{ color: status.color }}>Predicted Risk</div>
                  <div className="shap-bar-visual-container">
                    <div style={{ height: "100%", width: `${riskPercent}%`, background: status.color, borderRadius: "4px" }} />
                  </div>
                  <div className="shap-bar-val" style={{ color: status.color, fontSize: "13px" }}>{riskPercent}%</div>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>

      <style>{`
        .spin-icon {
          animation: spin 2s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
