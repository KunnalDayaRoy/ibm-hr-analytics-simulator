import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Users, AlertTriangle, ShieldCheck, DollarSign } from "lucide-react";
import { type Employee, calculateEmployeeRiskScore } from "../data/employeeData";

interface OverviewTabProps {
  filteredEmployees: Employee[];
}

export default function OverviewTab({ filteredEmployees }: OverviewTabProps) {
  const total = filteredEmployees.length;
  
  if (total === 0) {
    return (
      <div className="glass-card" style={{ textAlign: "center", padding: "40px", color: "var(--text-secondary)" }}>
        No employees match the current global filters. Please adjust the filters above.
      </div>
    );
  }

  // Calculate Risk Category counts dynamically
  let highRisk = 0;
  let modRisk = 0;
  let lowRisk = 0;

  filteredEmployees.forEach(emp => {
    const risk = calculateEmployeeRiskScore(emp);
    if (risk >= 65) highRisk++;
    else if (risk >= 30) modRisk++;
    else lowRisk++;
  });

  // Calculate Salary Brackets
  const salaryBrackets = [
    { name: "< $3K", count: 0 },
    { name: "$3K - $6K", count: 0 },
    { name: "$6K - $10K", count: 0 },
    { name: "$10K - $15K", count: 0 },
    { name: "> $15K", count: 0 }
  ];

  filteredEmployees.forEach(emp => {
    if (emp.monthlyIncome < 3000) salaryBrackets[0].count++;
    else if (emp.monthlyIncome < 6000) salaryBrackets[1].count++;
    else if (emp.monthlyIncome < 10000) salaryBrackets[2].count++;
    else if (emp.monthlyIncome < 15000) salaryBrackets[3].count++;
    else salaryBrackets[4].count++;
  });

  // Calculate Department Stats
  const deptStats: { [key: string]: { total: number; left: number } } = {};
  filteredEmployees.forEach(emp => {
    if (!deptStats[emp.department]) {
      deptStats[emp.department] = { total: 0, left: 0 };
    }
    deptStats[emp.department].total++;
    if (emp.attrition) {
      deptStats[emp.department].left++;
    }
  });

  const deptData = Object.keys(deptStats).map(dept => {
    const d = deptStats[dept];
    const rate = d.total > 0 ? (d.left / d.total) * 100 : 0;
    return {
      department: dept,
      total: d.total,
      left: d.left,
      rate: parseFloat(rate.toFixed(1))
    };
  });

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Risk Metrics Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
        
        {/* Low Risk Card */}
        <div className="stat-card" style={{ background: "rgba(16, 185, 129, 0.05)", borderColor: "rgba(16, 185, 129, 0.2)" }}>
          <div className="stat-icon-wrapper" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--color-emerald)" }}>
            <ShieldCheck size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-value" style={{ color: "var(--color-emerald)" }}>{lowRisk}</span>
            <span className="stat-label">Employees in Low Risk Bracket (&lt;30%)</span>
          </div>
        </div>

        {/* Moderate Risk Card */}
        <div className="stat-card" style={{ background: "rgba(245, 158, 11, 0.05)", borderColor: "rgba(245, 158, 11, 0.2)" }}>
          <div className="stat-icon-wrapper" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--color-amber)" }}>
            <AlertTriangle size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-value" style={{ color: "var(--color-amber)" }}>{modRisk}</span>
            <span className="stat-label">Employees in Moderate Risk Bracket (30-65%)</span>
          </div>
        </div>

        {/* High Risk Card */}
        <div className="stat-card" style={{ background: "rgba(239, 68, 68, 0.05)", borderColor: "rgba(239, 68, 68, 0.2)" }}>
          <div className="stat-icon-wrapper" style={{ background: "rgba(239, 68, 68, 0.15)", color: "var(--color-rose)" }}>
            <AlertTriangle size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-value" style={{ color: "var(--color-rose)" }}>{highRisk}</span>
            <span className="stat-label">Employees in High Risk Bracket (&gt;65%)</span>
          </div>
        </div>

      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", gap: "24px" }}>
        
        {/* Salary Distribution Chart */}
        <div className="glass-card">
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <DollarSign size={18} style={{ color: "var(--color-indigo)" }} />
            <h3 style={{ fontSize: "16px", fontWeight: 600 }}>Workforce Salary Distribution</h3>
          </div>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "16px" }}>
            Bucketed monthly income rates for the selected employee segment.
          </p>
          <div style={{ height: "230px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryBrackets} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" style={{ fontSize: "11px" }} />
                <YAxis stroke="var(--text-secondary)" allowDecimals={false} style={{ fontSize: "11px" }} />
                <Tooltip 
                  formatter={(value) => [`${value} Employees`, "Count"]}
                  contentStyle={{ background: "#1f2937", border: "1px solid var(--border-color)", borderRadius: "8px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="count" fill="var(--color-indigo)" radius={[4, 4, 0, 0]}>
                  {salaryBrackets.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "var(--color-indigo)" : "var(--color-sky)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Comparison Table */}
        <div className="glass-card">
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <Users size={18} style={{ color: "var(--color-sky)" }} />
            <h3 style={{ fontSize: "16px", fontWeight: 600 }}>Department Attrition Comparison</h3>
          </div>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "16px" }}>
            Overview of department-wise staff counts and real turnover percentages.
          </p>
          <div className="custom-table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Headcount</th>
                  <th>Attrition Count</th>
                  <th>Attrition Rate</th>
                </tr>
              </thead>
              <tbody>
                {deptData.map((row) => (
                  <tr key={row.department}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{row.department}</td>
                    <td>{row.total}</td>
                    <td style={{ color: row.left > 0 ? "var(--color-rose)" : "var(--text-secondary)" }}>{row.left}</td>
                    <td style={{ fontWeight: 700, color: row.rate > 20 ? "var(--color-rose)" : row.rate > 10 ? "var(--color-amber)" : "var(--color-emerald)" }}>
                      {row.rate}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
