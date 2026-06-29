export interface Employee {
  id: number;
  name: string;
  age: number;
  department: "Research & Development" | "Sales" | "Human Resources";
  jobRole: string;
  monthlyIncome: number;
  overTime: boolean;
  jobSatisfaction: number;
  yearsAtCompany: number;
  stockOptionLevel: number;
  workLifeBalance: number;
  attrition: boolean; // True: Left company, False: Active
}

export const employeeData: Employee[] = [
  { id: 101, name: "Alexander Wright", age: 41, department: "Sales", jobRole: "Sales Executive", monthlyIncome: 5993, overTime: true, jobSatisfaction: 4, yearsAtCompany: 6, stockOptionLevel: 0, workLifeBalance: 1, attrition: true },
  { id: 102, name: "Sarah Jenkins", age: 49, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 5130, overTime: false, jobSatisfaction: 2, yearsAtCompany: 10, stockOptionLevel: 1, workLifeBalance: 3, attrition: false },
  { id: 103, name: "Marcus Thompson", age: 37, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 2090, overTime: true, jobSatisfaction: 3, yearsAtCompany: 0, stockOptionLevel: 0, workLifeBalance: 2, attrition: true },
  { id: 104, name: "Emily Davis", age: 33, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 2909, overTime: false, jobSatisfaction: 3, yearsAtCompany: 8, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 105, name: "Michael Carter", age: 27, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 3468, overTime: false, jobSatisfaction: 2, yearsAtCompany: 2, stockOptionLevel: 1, workLifeBalance: 3, attrition: false },
  { id: 106, name: "Jessica Taylor", age: 32, department: "Sales", jobRole: "Sales Executive", monthlyIncome: 3068, overTime: true, jobSatisfaction: 4, yearsAtCompany: 7, stockOptionLevel: 0, workLifeBalance: 2, attrition: true },
  { id: 107, name: "David Miller", age: 59, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 2670, overTime: true, jobSatisfaction: 1, yearsAtCompany: 1, stockOptionLevel: 3, workLifeBalance: 2, attrition: false },
  { id: 108, name: "Amanda Wilson", age: 30, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 2693, overTime: false, jobSatisfaction: 3, yearsAtCompany: 9, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 109, name: "James Anderson", age: 38, department: "Research & Development", jobRole: "Manufacturing Director", monthlyIncome: 9526, overTime: false, jobSatisfaction: 3, yearsAtCompany: 10, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 110, name: "Rachel Thomas", age: 36, department: "Sales", jobRole: "Sales Executive", monthlyIncome: 5237, overTime: false, jobSatisfaction: 3, yearsAtCompany: 7, stockOptionLevel: 2, workLifeBalance: 2, attrition: false },
  { id: 111, name: "Brian Jackson", age: 35, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 2426, overTime: false, jobSatisfaction: 2, yearsAtCompany: 5, stockOptionLevel: 1, workLifeBalance: 3, attrition: false },
  { id: 112, name: "Megan White", age: 29, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 4193, overTime: true, jobSatisfaction: 3, yearsAtCompany: 9, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 113, name: "Kevin Harris", age: 31, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 2911, overTime: false, jobSatisfaction: 3, yearsAtCompany: 8, stockOptionLevel: 1, workLifeBalance: 2, attrition: false },
  { id: 114, name: "Laura Martin", age: 34, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 2661, overTime: false, jobSatisfaction: 4, yearsAtCompany: 12, stockOptionLevel: 1, workLifeBalance: 3, attrition: false },
  { id: 115, name: "Daniel Thompson", age: 28, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 2028, overTime: true, jobSatisfaction: 3, yearsAtCompany: 4, stockOptionLevel: 0, workLifeBalance: 3, attrition: true },
  { id: 116, name: "Sophia Garcia", age: 29, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 9980, overTime: false, jobSatisfaction: 4, yearsAtCompany: 10, stockOptionLevel: 1, workLifeBalance: 3, attrition: false },
  { id: 117, name: "Matthew Martinez", age: 32, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 3298, overTime: false, jobSatisfaction: 2, yearsAtCompany: 6, stockOptionLevel: 0, workLifeBalance: 2, attrition: false },
  { id: 118, name: "Olivia Robinson", age: 22, department: "Sales", jobRole: "Sales Representative", monthlyIncome: 2935, overTime: true, jobSatisfaction: 4, yearsAtCompany: 1, stockOptionLevel: 0, workLifeBalance: 3, attrition: true },
  { id: 119, name: "Andrew Clark", age: 53, department: "Sales", jobRole: "Manager", monthlyIncome: 15427, overTime: false, jobSatisfaction: 4, yearsAtCompany: 25, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 120, name: "Isabella Rodriguez", age: 38, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 3944, overTime: true, jobSatisfaction: 4, yearsAtCompany: 3, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 121, name: "Joshua Lewis", age: 24, department: "Sales", jobRole: "Sales Representative", monthlyIncome: 1555, overTime: false, jobSatisfaction: 1, yearsAtCompany: 2, stockOptionLevel: 1, workLifeBalance: 2, attrition: true },
  { id: 122, name: "Charlotte Lee", age: 33, department: "Sales", jobRole: "Sales Executive", monthlyIncome: 5163, overTime: false, jobSatisfaction: 3, yearsAtCompany: 5, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 123, name: "Ethan Walker", age: 34, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 11994, overTime: false, jobSatisfaction: 2, yearsAtCompany: 10, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 124, name: "Zoe Hall", age: 21, department: "Sales", jobRole: "Sales Representative", monthlyIncome: 1569, overTime: true, jobSatisfaction: 3, yearsAtCompany: 0, stockOptionLevel: 0, workLifeBalance: 2, attrition: true },
  { id: 125, name: "Ryan Allen", age: 32, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 2339, overTime: false, jobSatisfaction: 1, yearsAtCompany: 4, stockOptionLevel: 0, workLifeBalance: 4, attrition: false },
  { id: 126, name: "Mia Young", age: 53, department: "Sales", jobRole: "Sales Executive", monthlyIncome: 9008, overTime: false, jobSatisfaction: 3, yearsAtCompany: 14, stockOptionLevel: 1, workLifeBalance: 2, attrition: false },
  { id: 127, name: "William Hernandez", age: 33, department: "Research & Development", jobRole: "Healthcare Representative", monthlyIncome: 5396, overTime: false, jobSatisfaction: 3, yearsAtCompany: 11, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 128, name: "Grace King", age: 42, department: "Sales", jobRole: "Sales Executive", monthlyIncome: 6825, overTime: false, jobSatisfaction: 2, yearsAtCompany: 9, stockOptionLevel: 1, workLifeBalance: 2, attrition: false },
  { id: 129, name: "Tyler Wright", age: 44, department: "Research & Development", jobRole: "Healthcare Representative", monthlyIncome: 10248, overTime: false, jobSatisfaction: 4, yearsAtCompany: 22, stockOptionLevel: 1, workLifeBalance: 3, attrition: false },
  { id: 130, name: "Natalie Lopez", age: 32, department: "Research & Development", jobRole: "Manager", monthlyIncome: 13664, overTime: false, jobSatisfaction: 1, yearsAtCompany: 10, stockOptionLevel: 0, workLifeBalance: 2, attrition: false },
  { id: 131, name: "Nicholas Hill", age: 30, department: "Human Resources", jobRole: "Human Resources", monthlyIncome: 2335, overTime: true, jobSatisfaction: 2, yearsAtCompany: 1, stockOptionLevel: 0, workLifeBalance: 3, attrition: true },
  { id: 132, name: "Lily Scott", age: 44, department: "Sales", jobRole: "Sales Executive", monthlyIncome: 16413, overTime: true, jobSatisfaction: 4, yearsAtCompany: 2, stockOptionLevel: 0, workLifeBalance: 4, attrition: false },
  { id: 133, name: "Christian Green", age: 29, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 2168, overTime: false, jobSatisfaction: 4, yearsAtCompany: 1, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 134, name: "Chloe Adams", age: 39, department: "Research & Development", jobRole: "Healthcare Representative", monthlyIncome: 4107, overTime: false, jobSatisfaction: 4, yearsAtCompany: 19, stockOptionLevel: 1, workLifeBalance: 4, attrition: false },
  { id: 135, name: "Justin Baker", age: 36, department: "Research & Development", jobRole: "Research Director", monthlyIncome: 13853, overTime: false, jobSatisfaction: 3, yearsAtCompany: 16, stockOptionLevel: 1, workLifeBalance: 2, attrition: false },
  { id: 136, name: "Abigail Gonzalez", age: 19, department: "Sales", jobRole: "Sales Representative", monthlyIncome: 1859, overTime: true, jobSatisfaction: 1, yearsAtCompany: 1, stockOptionLevel: 0, workLifeBalance: 2, attrition: true },
  { id: 137, name: "Dylan Nelson", age: 32, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 3038, overTime: false, jobSatisfaction: 1, yearsAtCompany: 4, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 138, name: "Madison Carter", age: 26, department: "Sales", jobRole: "Sales Executive", monthlyIncome: 5120, overTime: false, jobSatisfaction: 3, yearsAtCompany: 5, stockOptionLevel: 1, workLifeBalance: 2, attrition: false },
  { id: 139, name: "Nathan Mitchell", age: 50, department: "Sales", jobRole: "Manager", monthlyIncome: 18740, overTime: false, jobSatisfaction: 3, yearsAtCompany: 32, stockOptionLevel: 1, workLifeBalance: 3, attrition: false },
  { id: 140, name: "Emma Perez", age: 34, department: "Human Resources", jobRole: "Human Resources", monthlyIncome: 4370, overTime: true, jobSatisfaction: 1, yearsAtCompany: 4, stockOptionLevel: 0, workLifeBalance: 3, attrition: true },
  { id: 141, name: "Logan Roberts", age: 30, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 3072, overTime: false, jobSatisfaction: 4, yearsAtCompany: 8, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 142, name: "Hailey Turner", age: 38, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 4723, overTime: false, jobSatisfaction: 3, yearsAtCompany: 2, stockOptionLevel: 1, workLifeBalance: 2, attrition: false },
  { id: 143, name: "Benjamin Phillips", age: 29, department: "Sales", jobRole: "Sales Representative", monthlyIncome: 2713, overTime: true, jobSatisfaction: 2, yearsAtCompany: 3, stockOptionLevel: 0, workLifeBalance: 4, attrition: true },
  { id: 144, name: "Samantha Campbell", age: 32, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 3067, overTime: false, jobSatisfaction: 4, yearsAtCompany: 9, stockOptionLevel: 0, workLifeBalance: 3, attrition: false },
  { id: 145, name: "Samuel Parker", age: 45, department: "Research & Development", jobRole: "Research Director", monthlyIncome: 16241, overTime: false, jobSatisfaction: 1, yearsAtCompany: 20, stockOptionLevel: 1, workLifeBalance: 2, attrition: false },
  { id: 146, name: "Elizabeth Evans", age: 36, department: "Human Resources", jobRole: "Human Resources", monthlyIncome: 3069, overTime: false, jobSatisfaction: 2, yearsAtCompany: 3, stockOptionLevel: 1, workLifeBalance: 2, attrition: false },
  { id: 147, name: "Joseph Edwards", age: 40, department: "Research & Development", jobRole: "Healthcare Representative", monthlyIncome: 9847, overTime: false, jobSatisfaction: 3, yearsAtCompany: 18, stockOptionLevel: 1, workLifeBalance: 4, attrition: false },
  { id: 148, name: "Mia Collins", age: 29, department: "Sales", jobRole: "Sales Representative", monthlyIncome: 2319, overTime: true, jobSatisfaction: 1, yearsAtCompany: 1, stockOptionLevel: 0, workLifeBalance: 1, attrition: true },
  { id: 149, name: "Alexander Stewart", age: 34, department: "Research & Development", jobRole: "Laboratory Technician", monthlyIncome: 2579, overTime: true, jobSatisfaction: 2, yearsAtCompany: 3, stockOptionLevel: 0, workLifeBalance: 3, attrition: true },
  { id: 150, name: "Sofia Morris", age: 32, department: "Research & Development", jobRole: "Research Scientist", monthlyIncome: 2439, overTime: false, jobSatisfaction: 3, yearsAtCompany: 2, stockOptionLevel: 0, workLifeBalance: 2, attrition: false }
];

// Helper to calculate realistic mock attrition probability score (0 to 100) based on attributes
export const calculateEmployeeRiskScore = (emp: {
  age: number;
  monthlyIncome: number;
  overTime: boolean;
  jobSatisfaction: number;
  yearsAtCompany: number;
  stockOptionLevel: number;
  workLifeBalance: number;
  jobRole: string;
}) => {
  let score = 25; // baseline expected risk

  if (emp.overTime) score += 22;
  else score -= 10;

  if (emp.monthlyIncome < 3000) score += 15;
  else if (emp.monthlyIncome > 10000) score -= 18;
  else score -= Math.round(((emp.monthlyIncome - 3000) / 7000) * 10 + 2);

  if (emp.age < 25) score += 14;
  else if (emp.age > 45) score -= 10;
  else score += 2;

  if (emp.jobRole === "Sales Representative") score += 16;
  else if (emp.jobRole === "Research Director" || emp.jobRole === "Manager") score -= 12;
  else if (emp.jobRole === "Laboratory Technician") score += 6;
  else score -= 1;

  if (emp.jobSatisfaction === 1) score += 14;
  else if (emp.jobSatisfaction === 4) score -= 9;
  else if (emp.jobSatisfaction === 2) score += 4;
  else score -= 3;

  if (emp.yearsAtCompany < 2) score += 11;
  else if (emp.yearsAtCompany > 8) score -= 8;
  else score += 1;

  if (emp.stockOptionLevel === 0) score += 10;
  else if (emp.stockOptionLevel >= 2) score -= 11;
  else score -= 5;

  if (emp.workLifeBalance === 1) score += 12;
  else if (emp.workLifeBalance === 4) score -= 7;
  else score += 1;

  return Math.max(1, Math.min(99, score));
};
