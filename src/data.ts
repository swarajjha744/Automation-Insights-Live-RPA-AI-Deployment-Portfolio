/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  project_id: string;
  company_id: string;
  project_name: string;
  start_date: string;
  completion_date: string;
  project_status: string;
  automation_type: string;
  robots_deployed: number;
  budget_usd: number;
  annual_savings_usd: number;
  roi_percent: number;
  department: string;
  implementation_partner: string;
  country: string;
  industry: string;
  employee_hours_saved: number;
  ai_enabled: string;
  cloud_deployment: string;
}

// Deterministic seedable random number generator
function createRandom(seed: number) {
  let s = seed;
  return function() {
    s = Math.sin(s) * 10000;
    return s - Math.floor(s);
  };
}

export function generateCSVData(): string {
  const rand = createRandom(12345);

  const prefixes = [
    "Prism", "Sentinel", "Apex", "Nova", "Quantum", "Aura", "Matrix", "Krypton",
    "Vanguard", "Phoenix", "Helios", "Titan", "Atlas", "Echo", "Sierra", "Delta",
    "Orbit", "Synapse", "Core", "Fusion", "Vertex", "Pulse", "Zenith", "Horizon"
  ];

  const coreNouns = [
    "Automation", "Process Reengineering", "Task Automation", "System Integration",
    "Workflow Optimization", "Operations Sync", "Intelligence Flow", "Data Sync",
    "RPA Deployment", "Digital Transformation", "Cognitive Stream", "Mechanized Stream",
    "Data Pipeline", "Interface Link", "Robotic Controller", "Process Agent"
  ];

  const suffixes = [
    "Initiative", "Project", "Phase II", "System", "Engine", "Suite", "v3", "Framework",
    "Solutions", "Platform", "Integrator", "Optimizer", "Core", "Nexus"
  ];

  const departments = [
    "Customer Onboarding", "Content Moderation", "Finance & Accounting", "Human Resources",
    "Supply Chain & Logistics", "Information Technology", "Legal & Compliance",
    "Sales & Marketing", "Customer Support", "Operations"
  ];

  const industries = [
    "Government & Public Sector", "Mining & Metals", "Nonprofit & NGO",
    "Healthcare & Pharmaceuticals", "Banking & Financial Services", "Retail & E-commerce",
    "Telecommunications", "Manufacturing", "Energy & Utilities", "Transportation & Logistics"
  ];

  const automationTypes = [
    "Customer Onboarding", "Claims Processing", "Email Automation", "Invoice Processing",
    "Data Entry", "Employee Onboarding", "Report Generation", "Inventory Management",
    "Chatbot Deployment", "System Integration"
  ];

  const countries = [
    "United States", "South Africa", "Vietnam", "United Kingdom", "Germany", "India",
    "Brazil", "Australia", "Singapore", "Canada", "Japan", "France"
  ];

  const partners = [
    "Cyient", "Tech Mahindra", "EXL Service", "Accenture", "Deloitte", "PwC",
    "EY", "Infosys", "Wipro", "Cognizant", "Genpact", "Capgemini"
  ];

  const statuses = ["Completed", "Active", "On Hold", "Planning"];

  const headers = [
    "project_id", "company_id", "project_name", "start_date", "completion_date",
    "project_status", "automation_type", "robots_deployed", "budget_usd",
    "annual_savings_usd", "roi_percent", "department", "implementation_partner",
    "country", "industry", "employee_hours_saved", "ai_enabled", "cloud_deployment"
  ];

  const csvRows: string[] = [headers.join(",")];

  // Add the 3 explicit examples from the prompt
  csvRows.push("PRJ000001,CMP04872,Prism Automation Initiative,2017-04-23,,Active,Customer Onboarding,27,10889,17248,158.4,Content Moderation,Cyient,Vietnam,Government & Public Sector,69944,Yes,Yes");
  csvRows.push("PRJ000002,CMP04395,Sentinel Process Reengineering,2023-07-29,2024-03-16,Completed,Claims Processing,44,1069470,579652,54.2,Customer Onboarding,Tech Mahindra,South Africa,Mining & Metals,31856,No,Yes");
  csvRows.push("PRJ000003,CMP01477,Sentinel Task Automation,2021-03-10,2022-12-22,Completed,Email Automation,18,43509,23494,54.0,Finance & Accounting,EXL Service,United States,Nonprofit & NGO,5935,No,Yes");

  // Generate PRJ000004 to PRJ000510 (507 more rows, total 510 projects)
  for (let i = 4; i <= 510; i++) {
    const projectId = `PRJ${String(i).padStart(6, "0")}`;
    const companyNum = Math.floor(rand() * 90000) + 10000;
    const companyId = `CMP${companyNum}`;

    // Project Name
    const prefix = prefixes[Math.floor(rand() * prefixes.length)];
    const noun = coreNouns[Math.floor(rand() * coreNouns.length)];
    const suffix = suffixes[Math.floor(rand() * suffixes.length)];
    const projectName = `${prefix} ${noun} ${suffix}`;

    // Dates
    const startYear = Math.floor(rand() * 8) + 2018; // 2018 to 2025
    const startMonth = Math.floor(rand() * 12) + 1;
    const startDay = Math.floor(rand() * 28) + 1;
    const startDateStr = `${startYear}-${String(startMonth).padStart(2, "0")}-${String(startDay).padStart(2, "0")}`;

    // Status
    const rawStatus = statuses[Math.floor(rand() * statuses.length)];
    let projectStatus = rawStatus;
    let completionDateStr = "";

    // If completed or we decide to make it completed
    const startMs = new Date(startDateStr).getTime();
    if (projectStatus === "Completed" || rand() < 0.6) {
      projectStatus = "Completed";
      const durationDays = Math.floor(rand() * 400) + 60; // 60 to 460 days
      const compDate = new Date(startMs + durationDays * 24 * 60 * 60 * 1000);
      const cYear = compDate.getFullYear();
      const cMonth = compDate.getMonth() + 1;
      const cDay = compDate.getDate();
      completionDateStr = `${cYear}-${String(cMonth).padStart(2, "0")}-${String(cDay).padStart(2, "0")}`;
    } else {
      // For active, planning, or on hold, make sure there is no completion date
      if (projectStatus === "Completed") {
        projectStatus = "Active";
      }
    }

    const automationType = automationTypes[Math.floor(rand() * automationTypes.length)];
    const robotsDeployed = Math.floor(rand() * 85) + 3; // 3 to 88 robots

    // Financials
    const budgetUsd = Math.floor(rand() * 750000) + 8000; // $8,000 to $758,000
    // Annual savings is usually related to budget, but with variations
    const savingsMultiplier = rand() * 1.8 + 0.3; // 0.3x to 2.1x budget
    const annualSavingsUsd = Math.floor(budgetUsd * savingsMultiplier);
    const roiPercent = parseFloat(((annualSavingsUsd / budgetUsd) * 100).toFixed(1));

    const department = departments[Math.floor(rand() * departments.length)];
    const partner = partners[Math.floor(rand() * partners.length)];
    const country = countries[Math.floor(rand() * countries.length)];
    const industry = industries[Math.floor(rand() * industries.length)];

    const employeeHoursSaved = Math.floor(rand() * 85000) + 500; // 500 to 85,500 hours
    const aiEnabled = rand() > 0.4 ? "Yes" : "No";
    const cloudDeployment = rand() > 0.3 ? "Yes" : "No";

    // Escape commas if project name has commas (ours don't, but let's be safe)
    const escapedProjectName = projectName.includes(",") ? `"${projectName}"` : projectName;

    const row = [
      projectId,
      companyId,
      escapedProjectName,
      startDateStr,
      completionDateStr,
      projectStatus,
      automationType,
      robotsDeployed,
      budgetUsd,
      annualSavingsUsd,
      roiPercent,
      department,
      partner,
      country,
      industry,
      employeeHoursSaved,
      aiEnabled,
      cloudDeployment
    ].join(",");

    csvRows.push(row);
  }

  return csvRows.join("\n");
}

export function parseCSV(csvContent: string): Project[] {
  const lines = csvContent.split("\n");
  if (lines.length <= 1) return [];

  const headers = lines[0].split(",");
  const projects: Project[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Handle quoted values correctly
    const values: string[] = [];
    let insideQuote = false;
    let currentValue = "";

    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      if (char === '"') {
        insideQuote = !insideQuote;
      } else if (char === ',' && !insideQuote) {
        values.push(currentValue);
        currentValue = "";
      } else {
        currentValue += char;
      }
    }
    values.push(currentValue);

    if (values.length < headers.length) continue;

    const p: any = {};
    for (let h = 0; h < headers.length; h++) {
      const header = headers[h].trim();
      const val = values[h] ? values[h].trim() : "";

      if (header === "robots_deployed" || header === "budget_usd" || header === "annual_savings_usd" || header === "roi_percent" || header === "employee_hours_saved") {
        p[header] = parseFloat(val) || 0;
      } else {
        p[header] = val;
      }
    }
    projects.push(p as Project);
  }

  return projects;
}
