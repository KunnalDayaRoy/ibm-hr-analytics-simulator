import { useState } from "react";
import { Search, ArrowUpDown, ChevronRight } from "lucide-react";
import { type Employee, calculateEmployeeRiskScore } from "../data/employeeData";

interface RiskRegistryTabProps {
  filteredEmployees: Employee[];
  onInspect: (emp: Employee) => void;
}

type SortField = "risk" | "income" | "tenure" | "age";

export default function RiskRegistryTab({ filteredEmployees, onInspect }: RiskRegistryTabProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortField>("risk");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const total = filteredEmployees.length;

  if (total === 0) {
    return (
      <div className="glass-card" style={{ textAlign: "center", padding: "40px", color: "var(--text-secondary)" }}>
        No employees match the current global filters. Please adjust the filters above.
      </div>
    );
  }

  // Filter registry based on search input
  const searchedEmployees = filteredEmployees.filter(emp => {
    const term = searchTerm.toLowerCase();
    return emp.name.toLowerCase().includes(term) || emp.jobRole.toLowerCase().includes(term);
  });

  // Sort employees
  const sortedEmployees = [...searchedEmployees].sort((a, b) => {
    let valA = 0;
    let valB = 0;

    if (sortBy === "risk") {
      valA = calculateEmployeeRiskScore(a);
      valB = calculateEmployeeRiskScore(b);
    } else if (sortBy === "income") {
      valA = a.monthlyIncome;
      valB = b.monthlyIncome;
    } else if (sortBy === "tenure") {
      valA = a.yearsAtCompany;
      valB = b.yearsAtCompany;
    } else if (sortBy === "age") {
      valA = a.age;
      valB = b.age;
    }

    if (sortOrder === "asc") {
      return valA - valB;
    } else {
      return valB - valA;
    }
  });

  const handleSortToggle = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const getRiskBadge = (score: number) => {
    if (score < 30) return <span className="badge badge-emerald">Low ({score}%)</span>;
    if (score < 65) return <span className="badge badge-amber">Moderate ({score}%)</span>;
    return <span className="badge badge-rose">High ({score}%)</span>;
  };

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      
      {/* Search and Sort Toolbar */}
      <div className="glass-card" style={{ padding: "16px 20px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
          
          {/* Search bar input */}
          <div style={{ position: "relative", flex: 1, minWidth: "250px" }}>
            <Search size={16} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
            <input
              type="text"
              placeholder="Search employee registry by name or job role..."
              className="form-control"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: "36px", width: "100%" }}
            />
          </div>

          {/* Sort controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "var(--text-secondary)" }}>
              Sort Registry By:
            </span>
            <div style={{ display: "flex", gap: "6px" }}>
              {(["risk", "income", "tenure", "age"] as SortField[]).map(field => (
                <button
                  key={field}
                  onClick={() => handleSortToggle(field)}
                  className="btn"
                  style={{
                    background: sortBy === field ? "var(--color-indigo)" : "rgba(255,255,255,0.03)",
                    color: sortBy === field ? "#fff" : "var(--text-secondary)",
                    border: "1px solid var(--border-color)",
                    padding: "6px 12px",
                    fontSize: "11px",
                    boxShadow: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                  {sortBy === field && <ArrowUpDown size={10} />}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Main Registry Table */}
      <div className="glass-card">
        <div style={{ display: "flex", justifycontent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 600 }}>Workforce Attrition Registry</h3>
          <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
            Showing {sortedEmployees.length} of {total} filtered employees
          </span>
        </div>

        <div className="custom-table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Job Role</th>
                <th>Department</th>
                <th>Monthly Salary</th>
                <th>OverTime</th>
                <th>Satisfaction</th>
                <th>Attrition Risk</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedEmployees.map((emp) => {
                const riskScore = calculateEmployeeRiskScore(emp);
                return (
                  <tr key={emp.id}>
                    <td style={{ fontFamily: "var(--font-mono)", fontSize: "12px" }}>#{emp.id}</td>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{emp.name}</td>
                    <td>{emp.jobRole}</td>
                    <td>{emp.department}</td>
                    <td style={{ fontFamily: "var(--font-mono)" }}>${emp.monthlyIncome.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${emp.overTime ? "badge-rose" : "badge-emerald"}`}>
                        {emp.overTime ? "Yes" : "No"}
                      </span>
                    </td>
                    <td>{"★".repeat(emp.jobSatisfaction) + "☆".repeat(4 - emp.jobSatisfaction)}</td>
                    <td>{getRiskBadge(riskScore)}</td>
                    <td>
                      <button
                        onClick={() => onInspect(emp)}
                        className="btn"
                        style={{
                          padding: "4px 10px",
                          fontSize: "11px",
                          background: "var(--bg-tertiary)",
                          border: "1px solid var(--border-color)",
                          color: "#fff",
                          boxShadow: "none"
                        }}
                      >
                        Inspect Risk <ChevronRight size={10} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {sortedEmployees.length === 0 && (
          <div style={{ textAlign: "center", padding: "30px", color: "var(--text-muted)", fontSize: "13px" }}>
            No registry records match your search criteria.
          </div>
        )}
      </div>

    </div>
  );
}
