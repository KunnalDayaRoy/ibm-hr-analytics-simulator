import { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { BarChart3, TrendingUp, HelpCircle } from "lucide-react";
import { type Employee } from "../data/employeeData";

interface WorkforceAnalyticsTabProps {
  filteredEmployees: Employee[];
}

type XVariable = "jobRole" | "age" | "yearsAtCompany" | "jobSatisfaction" | "workLifeBalance" | "stockOptionLevel";
type ChartType = "bar" | "line";

export default function WorkforceAnalyticsTab({ filteredEmployees }: WorkforceAnalyticsTabProps) {
  const [xVariable, setXVariable] = useState<XVariable>("jobSatisfaction");
  const [chartType, setChartType] = useState<ChartType>("bar");

  const total = filteredEmployees.length;

  if (total === 0) {
    return (
      <div className="glass-card" style={{ textAlign: "center", padding: "40px", color: "var(--text-secondary)" }}>
        No employees match the current global filters. Please adjust the filters above.
      </div>
    );
  }

  // Helper to aggregate data based on X Variable selection
  const getAggregatedData = () => {
    const groups: { [key: string]: { total: number; left: number } } = {};

    filteredEmployees.forEach(emp => {
      let key = "";
      
      if (xVariable === "jobRole") {
        key = emp.jobRole;
      } else if (xVariable === "age") {
        if (emp.age <= 25) key = "18 - 25 yrs";
        else if (emp.age <= 35) key = "26 - 35 yrs";
        else if (emp.age <= 45) key = "36 - 45 yrs";
        else key = "46 - 60 yrs";
      } else if (xVariable === "yearsAtCompany") {
        if (emp.yearsAtCompany < 2) key = "< 2 Years";
        else if (emp.yearsAtCompany <= 5) key = "2 - 5 Years";
        else if (emp.yearsAtCompany <= 10) key = "6 - 10 Years";
        else key = "> 10 Years";
      } else if (xVariable === "jobSatisfaction") {
        key = `Satisfaction: ${emp.jobSatisfaction}/4`;
      } else if (xVariable === "workLifeBalance") {
        key = `Balance: ${emp.workLifeBalance}/4`;
      } else if (xVariable === "stockOptionLevel") {
        key = `Stock Level: ${emp.stockOptionLevel}`;
      }

      if (!groups[key]) {
        groups[key] = { total: 0, left: 0 };
      }
      groups[key].total++;
      if (emp.attrition) {
        groups[key].left++;
      }
    });

    // Convert to sorted array
    return Object.keys(groups).map(name => {
      const g = groups[name];
      const rate = g.total > 0 ? (g.left / g.total) * 100 : 0;
      return {
        name,
        total: g.total,
        left: g.left,
        rate: parseFloat(rate.toFixed(1))
      };
    }).sort((a, b) => {
      // Natural sort check for ratings/age ranges
      return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    });
  };

  const chartData = getAggregatedData();

  const getVariableLabel = () => {
    switch (xVariable) {
      case "jobRole": return "Job Role";
      case "age": return "Age Bracket";
      case "yearsAtCompany": return "Tenure at Company";
      case "jobSatisfaction": return "Job Satisfaction Score";
      case "workLifeBalance": return "Work-Life Balance Level";
      case "stockOptionLevel": return "Stock Option Level";
      default: return "";
    }
  };

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Control Panel Card */}
      <div className="glass-card">
        <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "16px" }}>Chart Analysis Controls</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center" }}>
          
          {/* Dropdown Select X-Axis */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label style={{ fontSize: "11px", textTransform: "uppercase", fontWeight: 700, color: "var(--text-secondary)" }}>
              Analyze Attrition By
            </label>
            <select
              className="form-control"
              value={xVariable}
              onChange={(e) => setXVariable(e.target.value as XVariable)}
              style={{ width: "220px" }}
            >
              <option value="jobSatisfaction">Job Satisfaction Rating</option>
              <option value="workLifeBalance">Work-Life Balance Rating</option>
              <option value="stockOptionLevel">Stock Option Level</option>
              <option value="age">Age Brackets</option>
              <option value="yearsAtCompany">Tenure at Company</option>
              <option value="jobRole">Job Role Title</option>
            </select>
          </div>

          {/* Chart type Toggle */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <label style={{ fontSize: "11px", textTransform: "uppercase", fontWeight: 700, color: "var(--text-secondary)" }}>
              Chart Style Visualizer
            </label>
            <div style={{ display: "flex", border: "1px solid var(--border-color)", borderRadius: "6px", overflow: "hidden" }}>
              <button
                onClick={() => setChartType("bar")}
                className="btn"
                style={{
                  background: chartType === "bar" ? "var(--color-indigo)" : "transparent",
                  color: chartType === "bar" ? "#fff" : "var(--text-secondary)",
                  padding: "8px 16px",
                  fontSize: "12px",
                  border: "none",
                  borderRadius: "0",
                  boxShadow: "none"
                }}
              >
                Bar Chart
              </button>
              <button
                onClick={() => setChartType("line")}
                className="btn"
                style={{
                  background: chartType === "line" ? "var(--color-indigo)" : "transparent",
                  color: chartType === "line" ? "#fff" : "var(--text-secondary)",
                  padding: "8px 16px",
                  fontSize: "12px",
                  border: "none",
                  borderRadius: "0",
                  boxShadow: "none"
                }}
              >
                Trend Line
              </button>
            </div>
          </div>

          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.02)", padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--border-color)", maxWidth: "340px" }}>
            <HelpCircle size={16} style={{ color: "var(--color-indigo)", flexShrink: 0 }} />
            <span style={{ fontSize: "11px", color: "var(--text-secondary)", lineHeight: 1.3 }}>
              Select a parameter to view the calculated percentage of employees who left the company within that subgroup.
            </span>
          </div>

        </div>
      </div>

      {/* Main Interactive Demographics Chart */}
      <div className="glass-card">
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
          {chartType === "bar" ? <BarChart3 size={18} style={{ color: "var(--color-indigo)" }} /> : <TrendingUp size={18} style={{ color: "var(--color-indigo)" }} />}
          <h3 style={{ fontSize: "16px", fontWeight: 600 }}>
            Attrition Percentage (%) vs {getVariableLabel()}
          </h3>
        </div>

        <div style={{ height: "350px" }}>
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "bar" ? (
              <BarChart data={chartData} margin={{ top: 10, right: 30, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" height={45} style={{ fontSize: "11px" }} />
                <YAxis stroke="var(--text-secondary)" unit="%" domain={[0, 'auto']} style={{ fontSize: "11px" }} />
                <Tooltip
                  formatter={(value: any, _: any, props: any) => [
                    `${value}% (${props.payload.left} left out of ${props.payload.total})`,
                    "Attrition Rate"
                  ]}
                  contentStyle={{ background: "#1f2937", border: "1px solid var(--border-color)", borderRadius: "8px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="rate" fill="var(--color-indigo)" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.rate > 20 ? "var(--color-rose)" : "var(--color-indigo)"} />
                  ))}
                </Bar>
              </BarChart>
            ) : (
              <LineChart data={chartData} margin={{ top: 10, right: 30, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" height={45} style={{ fontSize: "11px" }} />
                <YAxis stroke="var(--text-secondary)" unit="%" style={{ fontSize: "11px" }} />
                <Tooltip
                  formatter={(value: any, _: any, props: any) => [
                    `${value}% (${props.payload.left} left out of ${props.payload.total})`,
                    "Attrition Rate"
                  ]}
                  contentStyle={{ background: "#1f2937", border: "1px solid var(--border-color)", borderRadius: "8px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Line type="monotone" dataKey="rate" name="Attrition Rate (%)" stroke="var(--color-indigo)" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
