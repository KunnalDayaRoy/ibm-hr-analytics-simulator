import { useState, useMemo } from "react";
import { ExternalLink, Award, FileText, Database, ShieldAlert, BarChart3, Users, ClipboardList, Cpu, Eye, ArrowLeft } from "lucide-react";
import { employeeData, type Employee } from "./data/employeeData";
import OverviewTab from "./components/OverviewTab";
import WorkforceAnalyticsTab from "./components/WorkforceAnalyticsTab";
import RiskRegistryTab from "./components/RiskRegistryTab";
import PredictionTab from "./components/PredictionTab";
import EvaluationTab from "./components/EvaluationTab";

type TabId = "overview" | "analytics" | "registry" | "simulator" | "auditing";

interface IbmDashboardProps {
  onClose?: () => void;
}

export default function IbmDashboard({ onClose }: IbmDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  
  // Filter States
  const [deptFilter, setDeptFilter] = useState<string>("All");
  const [otFilter, setOtFilter] = useState<string>("All");
  const [satisfactionFilter, setSatisfactionFilter] = useState<string>("All");

  // Selected employee to inspect in simulator
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Dynamically filter data on state changes
  const filteredEmployees = useMemo(() => {
    return employeeData.filter((emp) => {
      // 1. Department filter
      if (deptFilter !== "All" && emp.department !== deptFilter) return false;
      
      // 2. Overtime filter
      if (otFilter !== "All") {
        const isOt = otFilter === "Yes";
        if (emp.overTime !== isOt) return false;
      }

      // 3. Satisfaction filter
      if (satisfactionFilter !== "All") {
        if (satisfactionFilter === "Low" && emp.jobSatisfaction > 2) return false;
        if (satisfactionFilter === "High" && emp.jobSatisfaction <= 2) return false;
      }

      return true;
    });
  }, [deptFilter, otFilter, satisfactionFilter]);

  // Dynamically calculate KPIs
  const kpis = useMemo(() => {
    const total = filteredEmployees.length;
    if (total === 0) {
      return { total: 0, attritionRate: "0.0%", avgSalary: "$0", avgTenure: "0.0 yrs" };
    }

    const leftCount = filteredEmployees.filter(e => e.attrition).length;
    const attritionRate = ((leftCount / total) * 100).toFixed(1) + "%";

    const totalSalary = filteredEmployees.reduce((sum, e) => sum + e.monthlyIncome, 0);
    const avgSalary = "$" + Math.round(totalSalary / total).toLocaleString();

    const totalTenure = filteredEmployees.reduce((sum, e) => sum + e.yearsAtCompany, 0);
    const avgTenure = (totalTenure / total).toFixed(1) + " yrs";

    return { total, attritionRate, avgSalary, avgTenure };
  }, [filteredEmployees]);

  const handleInspectEmployee = (emp: Employee) => {
    setSelectedEmployee(emp);
    setActiveTab("simulator");
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab filteredEmployees={filteredEmployees} />;
      case "analytics":
        return <WorkforceAnalyticsTab filteredEmployees={filteredEmployees} />;
      case "registry":
        return <RiskRegistryTab filteredEmployees={filteredEmployees} onInspect={handleInspectEmployee} />;
      case "simulator":
        return <PredictionTab selectedEmployee={selectedEmployee} />;
      case "auditing":
        return <EvaluationTab />;
      default:
        return <OverviewTab filteredEmployees={filteredEmployees} />;
    }
  };

  const navItems = [
    { id: "overview", label: "Executive Overview", icon: <BarChart3 size={18} /> },
    { id: "analytics", label: "Workforce Analytics", icon: <Users size={18} /> },
    { id: "registry", label: "Employee Registry", icon: <ClipboardList size={18} /> },
    { id: "simulator", label: "Risk Simulator & SHAP", icon: <Cpu size={18} /> },
    { id: "auditing", label: "Model Auditing", icon: <Eye size={18} /> }
  ];

  return (
    <div className="ibm-dashboard-root">
      <div className="dashboard-layout" style={{ width: "100%" }}>
        {/* Sidebar Navigation */}
        <div className="sidebar-panel">
          
          {/* Back to Portfolio trigger */}
          {onClose && (
            <button 
              onClick={onClose}
              className="btn btn-secondary" 
              style={{
                marginBottom: "24px",
                justifyContent: "flex-start",
                padding: "10px 14px",
                borderRadius: "8px",
                width: "100%",
                fontSize: "13px",
                fontWeight: 600,
                gap: "8px"
              }}
            >
              <ArrowLeft size={16} />
              <span>Return to Portfolio</span>
            </button>
          )}

          <div className="sidebar-header" style={{ marginBottom: "36px" }}>
            <div className="project-badge">
              RETENTION PLATFORM
            </div>
            <h1 className="project-title" style={{ fontWeight: 800 }}>
              IBM HR Analytics
            </h1>
            <p className="project-subtitle">
              Corporate Workforce Attrition Portal
            </p>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabId)}
                  className="btn"
                  style={{
                    background: isActive ? "var(--color-indigo)" : "transparent",
                    color: isActive ? "#fff" : "var(--text-secondary)",
                    justifyContent: "flex-start",
                    padding: "12px 18px",
                    borderRadius: "10px",
                    border: isActive ? "none" : "1px solid transparent",
                    transition: "all 0.2s ease",
                    boxShadow: isActive ? "var(--shadow-glow)" : "none"
                  }}
                >
                  {item.icon}
                  <span style={{ fontSize: "13px", fontWeight: 600 }}>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tech Stack Badge box */}
          <div style={{ marginTop: "auto", paddingTop: "24px" }}>
            <div style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--border-color)",
              borderRadius: 12,
              padding: "14px 18px",
            }}>
              <div style={{
                fontSize: 10,
                fontWeight: 700,
                color: "#64748b",
                letterSpacing: "0.1em",
                marginBottom: 10,
              }}>
                DATA SCIENCE STACK
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["Python", "XGBoost", "SMOTE", "SHAP", "React", "TypeScript", "Recharts", "Lucide"].map(t => (
                  <span key={t} style={{
                    background: "rgba(255,255,255,0.05)",
                    color: "#e2e8f0",
                    fontSize: 10,
                    fontWeight: 600,
                    padding: "3px 8px",
                    borderRadius: 4,
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Workspace Panel */}
        <div className="workspace-panel">
          
          {/* Dynamic Global Header Filters */}
          <div className="glass-card" style={{ padding: "16px 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center" }}>
            
            <h2 style={{ fontSize: "16px", fontWeight: 700, marginRight: "auto" }}>
              Global Segment Filters
            </h2>

            {/* Department Filter */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "var(--text-secondary)" }}>
                Dept:
              </span>
              <select
                className="form-control"
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                style={{ width: "160px", padding: "6px 12px", fontSize: "12px" }}
              >
                <option value="All">All Departments</option>
                <option value="Research & Development">Research & Dev</option>
                <option value="Sales">Sales</option>
                <option value="Human Resources">Human Resources</option>
              </select>
            </div>

            {/* OverTime Filter */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "var(--text-secondary)" }}>
                Overtime:
              </span>
              <select
                className="form-control"
                value={otFilter}
                onChange={(e) => setOtFilter(e.target.value)}
                style={{ width: "100px", padding: "6px 12px", fontSize: "12px" }}
              >
                <option value="All">All Status</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            {/* Satisfaction Filter */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "var(--text-secondary)" }}>
                Satisfaction:
              </span>
              <select
                className="form-control"
                value={satisfactionFilter}
                onChange={(e) => setSatisfactionFilter(e.target.value)}
                style={{ width: "130px", padding: "6px 12px", fontSize: "12px" }}
              >
                <option value="All">All Levels</option>
                <option value="Low">Low (Rating 1-2)</option>
                <option value="High">High (Rating 3-4)</option>
              </select>
            </div>

          </div>

          {/* Top Summary Cards row */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: "rgba(99, 102, 241, 0.1)", color: "var(--color-indigo)" }}>
                <Database size={18} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{kpis.total}</span>
                <span className="stat-label">Segment Headcount</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: "rgba(239, 68, 68, 0.1)", color: "var(--color-rose)" }}>
                <ShieldAlert size={18} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{kpis.attritionRate}</span>
                <span className="stat-label">Attrition Rate</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: "rgba(16, 185, 129, 0.1)", color: "var(--color-emerald)" }}>
                <Award size={18} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{kpis.avgSalary}</span>
                <span className="stat-label">Avg Monthly Income</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: "rgba(139, 92, 246, 0.1)", color: "var(--color-violet)" }}>
                <FileText size={18} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{kpis.avgTenure}</span>
                <span className="stat-label">Avg Tenure</span>
              </div>
            </div>
          </div>

          {/* Dynamic active pipeline view container */}
          <div style={{ flex: 1 }}>
            {renderActiveTab()}
          </div>

          {/* Footer */}
          <div style={{ textAlign: "center", marginTop: "12px", color: "var(--text-muted)", fontSize: "11px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-color)", paddingTop: "16px" }}>
            <span>IBM HR Executive Retention Center · Powered by SHAP Explanation Engine</span>
            <span style={{ display: "flex", gap: "12px" }}>
              <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "none", display: "flex", alignItems: "center", gap: "3px" }}>
                GitHub Repo <ExternalLink size={10} />
              </a>
              <span>·</span>
              <a href="https://streamlit.io" target="_blank" rel="noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "none", display: "flex", alignItems: "center", gap: "3px" }}>
                Live System Demo <ExternalLink size={10} />
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
