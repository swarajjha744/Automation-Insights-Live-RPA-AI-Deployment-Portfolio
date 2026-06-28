/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useRef, SVGProps, ReactNode } from "react";
import {
  LayoutDashboard,
  Table,
  BarChart3,
  Eye,
  X,
  SlidersHorizontal,
  RotateCcw,
  Download,
  Search,
  Moon,
  Sun,
  Cpu,
  TrendingUp,
  DollarSign,
  PiggyBank,
  Sparkles,
  Clock,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Cloud,
  Layers,
  Zap,
  CheckCircle,
  HelpCircle,
  Upload,
  Code,
  Play,
  Pause,
  FileSpreadsheet,
  FileCode,
  Printer,
  User,
  UserPlus,
  LogIn,
  LogOut,
  MessageSquareCode,
  Send,
  Calendar,
  Mail,
  Phone,
  Shield,
  Briefcase,
  Workflow,
  Database,
  FileText,
  AlertTriangle,
  RefreshCw,
  Settings,
  Activity,
  GitBranch,
  Calculator,
  BrainCircuit,
  Network
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { generateCSVData, parseCSV, Project } from "./data";
import { generateSingleHTML } from "./exporter";
import { ScrollBackground } from "./ScrollBackground";

// Chart.js Global Declaration
declare const Chart: any;

const simulationStepData = {
  invoice: [
    {
      title: "Fetch Unread Invoices",
      desc: "Poll secure mail server for unread billing invoices",
      logs: [
        { type: "info", msg: "Scanning IMAP folder inbox/billing..." },
        { type: "info", msg: "Found 1 pending file: invoice_9921_USD.pdf (2.4 MB)" },
        { type: "success", msg: "Successfully pulled PDF stream. Integrity digest SHA-256 verified." }
      ],
      stats: { cpuUtilization: 24, apiLatency: 35, activeThreads: 1 }
    },
    {
      title: "OCR & Cognitive Parsing",
      desc: "Apply neural extraction to pull tabular details",
      logs: [
        { type: "info", msg: "Invoking Cognitive Extraction API via model gemini-1.5-flash..." },
        { type: "info", msg: "Mapped fields: Subtotal=$18,450.00, Tax=$1,476.00, Total=$19,926.00, Vendor=Acme Corp" },
        { type: "success", msg: "Parsing complete with 99.8% precision index." }
      ],
      stats: { cpuUtilization: 78, apiLatency: 120, activeThreads: 3 }
    },
    {
      title: "Vendor Verification",
      desc: "Crosscheck invoice with master vendor ledger",
      logs: [
        { type: "info", msg: "Querying Master Vendor Registry database..." },
        { type: "success", msg: "Vendor Acme Corp matches ID #V-4091. Payment terms net-30 confirmed." }
      ],
      stats: { cpuUtilization: 40, apiLatency: 45, activeThreads: 2 }
    },
    {
      title: "ERP Ledger Ledger Posting",
      desc: "Post structured payload into Oracle ERP",
      logs: [
        { type: "info", msg: "Initiating ERP transaction session..." },
        { type: "info", msg: "Submitting Journal Entry payload to SAP NetWeaver Gateway..." }
      ],
      errorLogs: [
        { type: "error", msg: "CRITICAL: ERP database connection timeout! SAP Gateway unreachable (Code 504)." },
        { type: "warning", msg: "TRIGGERED: Self-healing SLA policy. Provisioning backup cloud runner on GCP cluster..." },
        { type: "success", msg: "RECOVERY: Transaction session routed through active standby node. Posting success!" }
      ],
      successLogs: [
        { type: "success", msg: "Journal Entry posted. Reference document #JE-2026-9921 generated." }
      ],
      stats: { cpuUtilization: 95, apiLatency: 280, activeThreads: 4 }
    },
    {
      title: "Dispatch SLA Dispatch",
      desc: "Broadcast Slack/Email notification and log metrics",
      logs: [
        { type: "info", msg: "Transmitting audit log state to Slack channel #ops-live data..." },
        { type: "success", msg: "SLA completed in 12.8s. Savings logged: $182.50 of operational efficiency!" }
      ],
      stats: { cpuUtilization: 10, apiLatency: 25, activeThreads: 0 }
    }
  ],
  onboarding: [
    {
      title: "Ingest Webhook Form",
      desc: "Listen for new team member workspace submissions",
      logs: [
        { type: "info", msg: "Listening on global webhook endpoint /api/v1/onboarding..." },
        { type: "info", msg: "Received onboarding payload for 'Sarah Jenkins' (Software Engineer)" },
        { type: "success", msg: "Payload validated. Payload schema matches standard-employee-v4." }
      ],
      stats: { cpuUtilization: 18, apiLatency: 30, activeThreads: 1 }
    },
    {
      title: "Background Screening",
      desc: "Dispatch secure background dossier checks",
      logs: [
        { type: "info", msg: "Submitting screening request to compliance clearance API..." },
        { type: "info", msg: "Awaiting asynchronous security callback token..." },
        { type: "success", msg: "Dossier cleared. Background check returned GREEN-PASS status." }
      ],
      stats: { cpuUtilization: 45, apiLatency: 95, activeThreads: 2 }
    },
    {
      title: "Database Provisioning",
      desc: "Spin up isolated cloud schemas and access tokens",
      logs: [
        { type: "info", msg: "Spinning up developer Cloud SQL PostgreSQL database..." },
        { type: "success", msg: "Isolated developer database schema initialized." }
      ],
      stats: { cpuUtilization: 85, apiLatency: 180, activeThreads: 4 }
    },
    {
      title: "Asset Kit Allocation",
      desc: "Register hardware packages and dispatch kits",
      logs: [
        { type: "info", msg: "Connecting to internal logistics courier API..." },
        { type: "info", msg: "Allocating MacBook Pro 16'' ID #MBP-2026-98" }
      ],
      errorLogs: [
        { type: "error", msg: "CRITICAL: Requested MacBook model is out of stock in warehouse-East." },
        { type: "warning", msg: "TRIGGERED: Automated inventory failover. Routing dispatch to backup central warehouse-Midwest..." },
        { type: "success", msg: "RECOVERY: Allocated backup unit from central hub. Express courier tracking dispatched." }
      ],
      successLogs: [
        { type: "success", msg: "Assets allocated. Express shipment labels generated via DHL." }
      ],
      stats: { cpuUtilization: 60, apiLatency: 140, activeThreads: 3 }
    },
    {
      title: "CRM & Slack Notify",
      desc: "Broadcast ready-state and sync with Salesforce",
      logs: [
        { type: "info", msg: "Writing profile details into Salesforce HR-Module..." },
        { type: "success", msg: "Onboarding completed successfully. Welcome message dispatched to #general!" }
      ],
      stats: { cpuUtilization: 8, apiLatency: 20, activeThreads: 0 }
    }
  ],
  compliance: [
    {
      title: "Sync Daily Ledger",
      desc: "Extract raw bank transaction streams across providers",
      logs: [
        { type: "info", msg: "Establishing secure TLS tunnel with Plaid Banking API..." },
        { type: "info", msg: "Retrieved 1,204 raw debit/credit records..." },
        { type: "success", msg: "Synced ledger data stream successfully." }
      ],
      stats: { cpuUtilization: 30, apiLatency: 50, activeThreads: 1 }
    },
    {
      title: "Isolation Forest Issue Scan",
      desc: "Apply AI issue score models to flag irregularities",
      logs: [
        { type: "info", msg: "Feeding transactions into isolation-forest ML scanner..." },
        { type: "info", msg: "Processing records: 100% evaluated." },
        { type: "success", msg: "Scan complete. Zero suspicious compliance outliers found in this batch." }
      ],
      stats: { cpuUtilization: 90, apiLatency: 110, activeThreads: 4 }
    },
    {
      title: "Receipt Verification Match",
      desc: "Correlate payment records with submitted PDFs",
      logs: [
        { type: "info", msg: "Matching ledger with expense receipts bucket..." }
      ],
      errorLogs: [
        { type: "error", msg: "CRITICAL: Transaction #TXN-902 ($4,500.00) has no receipt attachment!" },
        { type: "warning", msg: "TRIGGERED: Smart heuristic repair. Querying vendor email database for receipt matching..." },
        { type: "success", msg: "RECOVERY: Found match invoice_902_receipt.pdf in vendor invoice inbox. Auto-attached and cleared!" }
      ],
      successLogs: [
        { type: "success", msg: "Successfully verified and matched 1,204 receipt attachments." }
      ],
      stats: { cpuUtilization: 75, apiLatency: 190, activeThreads: 3 }
    },
    {
      title: "Compliance Stamp Signature",
      desc: "Seal audits cryptographically for compliance SLA",
      logs: [
        { type: "info", msg: "Generating SHA-512 cryptographic ledger hash..." },
        { type: "success", msg: "Compliance stamp signed: 0x8f2a...de91. Audit block committed." }
      ],
      stats: { cpuUtilization: 50, apiLatency: 40, activeThreads: 2 }
    },
    {
      title: "Audit Log Distribution",
      desc: "Publish compiled reports and report completion",
      logs: [
        { type: "info", msg: "Uploading secure report to AWS S3 audit bucket..." },
        { type: "success", msg: "Compliance pipeline complete. Live Data logged to SLA Portal." }
      ],
      stats: { cpuUtilization: 10, apiLatency: 30, activeThreads: 0 }
    }
  ]
};

interface ChartComponentProps {
  type: string;
  data: any;
  options?: any;
}

// Reusable React wrapper for CDN Chart.js
function ChartComponent({ type, data, options }: ChartComponentProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (canvasRef.current && typeof Chart !== "undefined") {
      // Intelligent chart updating to prevent layout thrashing
      if (chartInstanceRef.current && chartInstanceRef.current.config?.type === type) {
        chartInstanceRef.current.data = data;
        if (options) chartInstanceRef.current.options = options;
        chartInstanceRef.current.update('none');
      } else {
        if (chartInstanceRef.current) {
          chartInstanceRef.current.destroy();
          chartInstanceRef.current = null;
        }
        try {
          chartInstanceRef.current = new Chart(canvasRef.current, {
            type,
            data,
            options,
          });
        } catch (err) {
          console.error("Failed to render Chart.js chart:", err);
        }
      }
    }
  }, [type, data, options]);

  useEffect(() => {
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[220px]">
      <canvas ref={canvasRef} />
    </div>
  );
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  company: string;
  role: string;
  signUpDate: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export default function App() {
  // ---------------------------------------------------------
  // 1. DATA AND STATE INITIALIZATION
  // ---------------------------------------------------------
  const initialCsvString = useMemo(() => generateCSVData(), []);
  const initialProjects = useMemo(() => parseCSV(initialCsvString), [initialCsvString]);

  const [csvString, setCsvString] = useState<string>(initialCsvString);
  const [allProjects, setAllProjects] = useState<Project[]>(initialProjects);

  const [isWorkflowRunning, setIsWorkflowRunning] = useState<boolean>(false);
  const [isGlobalPaused, setIsGlobalPaused] = useState<boolean>(false);
  const [selectedInspectorItem, setSelectedInspectorItem] = useState<{ type: string; data: any } | null>(null);
  const [activeTab, setActiveTab] = useState<"portal" | "dashboard" | "table" | "analytics" | "integrations" | "simulator" | "workflow" | "forecaster">("portal");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(true); // Default to Dark-first as requested

  // User Authentication & Profile States
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem("user_profile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<"signin" | "signup">("signin");
  const [showProfilePopover, setShowProfilePopover] = useState<boolean>(false);

  // Auth form states
  const [authFirstName, setAuthFirstName] = useState<string>("");
  const [authLastName, setAuthLastName] = useState<string>("");
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPhone, setAuthPhone] = useState<string>("");
  const [authDob, setAuthDob] = useState<string>("");
  const [authCompany, setAuthCompany] = useState<string>("");
  const [authRole, setAuthRole] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");

  // RPA Sandbox Simulation States
  const [simulationRunning, setSimulationRunning] = useState<boolean>(false);
  const [simulationSpeed, setSimulationSpeed] = useState<number>(1);
  const [simulationTemplate, setSimulationTemplate] = useState<"invoice" | "onboarding" | "compliance">("invoice");
  const [simulationStep, setSimulationStep] = useState<number>(-1);
  const [simulationEdgeCase, setSimulationEdgeCase] = useState<boolean>(false);
  const [simulatedLogs, setSimulatedLogs] = useState<{ id: string; time: string; type: "info" | "success" | "warning" | "error"; msg: string }[]>([]);
  const [simulatedStats, setSimulatedStats] = useState({
    recordsProcessed: 0,
    moneySaved: 0,
    activeThreads: 0,
    apiLatency: 45,
    cpuUtilization: 12
  });

  // AI Assistant Chatbot States
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      sender: "bot",
      text: "Hello! I am your Automation Insights AI Assistant. How can I help you optimize your RPA workflows or interpret the dashboard analytics today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        "What is the average ROI of RPA projects?",
        "Which departments yield the highest ROI?",
        "How do I upload custom project data?",
        "How can I contact technical support?"
      ]
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isBotTyping, setIsBotTyping] = useState<boolean>(false);

  // Additional UX States
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false);
  const [showShareToast, setShowShareToast] = useState<boolean>(false);
  const [showSaveToast, setShowSaveToast] = useState<boolean>(false);

  // Interactive ROI Simulator states
  const [simHourlyWage, setSimHourlyWage] = useState<number>(45);
  const [simHoursPerTask, setSimHoursPerTask] = useState<number>(0.5); // in hours
  const [simTasksPerWeek, setSimTasksPerWeek] = useState<number>(400);
  const [simImplementationCost, setSimImplementationCost] = useState<number>(15000);
  const [simBotCount, setSimBotCount] = useState<number>(3);

  // System System Checks state
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState<boolean>(false);
  const [diagnosticProgress, setDiagnosticProgress] = useState<number>(0);
  const [diagnosticReport, setDiagnosticReport] = useState<any | null>(null);

  // Live System Updates Feed state (for the rolling live ticker)
  const [telemetryLogs, setTelemetryLogs] = useState<Array<{ id: string; time: string; bot: string; action: string; status: "SUCCESS" | "WARNING" | "INFO"; saving: string }>>([
    { id: "log-1", time: "10:05:12 AM", bot: "Finance_Posting_Bot_01", action: "Extracted invoice #98124 and synced with Oracle ERP", status: "SUCCESS", saving: "Saved 2.5 hrs" },
    { id: "log-2", time: "10:05:45 AM", bot: "Onboarding_Queue_Bot_03", action: "Triggered compliance check for 4 new profiles", status: "SUCCESS", saving: "Saved 1.2 hrs" },
    { id: "log-3", time: "10:06:18 AM", bot: "IT_Alert_Ingestor", action: "Detected process latency spike in APAC Region 3", status: "WARNING", saving: "System alert sent" },
  ]);

  const handleSaveView = () => {
    localStorage.setItem("saved_searchQuery", searchQuery);
    localStorage.setItem("saved_filterStatus", filterStatus);
    localStorage.setItem("saved_filterDept", filterDept);
    localStorage.setItem("saved_filterIndustry", filterIndustry);
    localStorage.setItem("saved_filterCountry", filterCountry);
    localStorage.setItem("saved_filterAI", filterAI);
    localStorage.setItem("saved_filterCloud", filterCloud);
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 3000);
  };

  // Sorting State
  const [sortColumn, setSortColumn] = useState<keyof Project>("project_id");
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(25);

  // Filter States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [filterDept, setFilterDept] = useState<string>("");
  const [filterIndustry, setFilterIndustry] = useState<string>("");
  const [filterCountry, setFilterCountry] = useState<string>("");
  const [filterAI, setFilterAI] = useState<string>("");
  const [filterCloud, setFilterCloud] = useState<string>(
    localStorage.getItem("saved_filterCloud") || ""
  );

  // Compare & Selection states
  const [comparisonProjectIds, setComparisonProjectIds] = useState<string[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);

  // Portal Landing Page States
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [demoSubmitted, setDemoSubmitted] = useState<boolean>(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<number>(0);
  const [contactName, setContactName] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactMessage, setContactMessage] = useState<string>("");
  const [contactSuccess, setContactSuccess] = useState<boolean>(false);

  // Custom JS Filter state
  const [jsFilteredList, setJsFilteredList] = useState<Project[] | null>(null);

  // Integrations internal states
  const [integrationSubTab, setIntegrationSubTab] = useState<"stream" | "csv" | "js" | "html">("stream");
  
  // CSV Import States
  const [csvUploadError, setCsvUploadError] = useState<string | null>(null);
  const [csvSuccessMessage, setCsvSuccessMessage] = useState<string | null>(null);
  const [uploadedCsvText, setUploadedCsvText] = useState<string>("");
  const [parsedCsvPreview, setParsedCsvPreview] = useState<Project[]>([]);

  // JS Sandbox States
  const [jsCode, setJsCode] = useState<string>(`// Custom Script to filter/calculate dynamic stats!
// Receives standard 'projects' array.
// Return the customized list or custom JSON object to see in console!

function analyze(projects) {
  // 1. Calculate weighted ROI of AI-Enabled Projects
  const aiProjects = projects.filter(p => p.ai_enabled === "Yes");
  const nonAiProjects = projects.filter(p => p.ai_enabled === "No");
  
  const aiAvgRoi = aiProjects.reduce((acc, p) => acc + p.roi_percent, 0) / (aiProjects.length || 1);
  const nonAiAvgRoi = nonAiProjects.reduce((acc, p) => acc + p.roi_percent, 0) / (nonAiProjects.length || 1);
  
  // 2. Identify top budget project
  const topProject = [...projects].sort((a, b) => b.budget_usd - a.budget_usd)[0];
  
  // 3. Filter high-value automation projects
  const highValueProjects = projects.filter(p => p.roi_percent > 150 && p.project_status === "Completed");

  return {
    summary: {
      totalAnalyzed: projects.length,
      aiProjectsCount: aiProjects.length,
      nonAiProjectsCount: nonAiProjects.length,
      aiAvgRoiPercent: parseFloat(aiAvgRoi.toFixed(1)),
      nonAiAvgRoiPercent: parseFloat(nonAiAvgRoi.toFixed(1)),
      aiRoiPremiumFactor: parseFloat((aiAvgRoi / (nonAiAvgRoi || 1)).toFixed(2)) + "x",
      topProjectName: topProject ? topProject.project_name : "None",
      topProjectBudget: topProject ? "$" + topProject.budget_usd.toLocaleString() : "$0",
    },
    highValueCompletedCount: highValueProjects.length,
    highValueProjectsList: highValueProjects.map(p => ({
      id: p.project_id,
      name: p.project_name,
      roi: p.roi_percent + "%",
      savings: "$" + p.annual_savings_usd.toLocaleString()
    })).slice(0, 5)
  };
}

return analyze(projects);`);

  const [jsOutput, setJsOutput] = useState<string>("Run your script to see calculation outputs here...");
  const [jsError, setJsError] = useState<string | null>(null);
  const [jsLogs, setJsLogs] = useState<string[]>([]);

  // HTML Template States
  const [htmlTemplate, setHtmlTemplate] = useState<string>(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Executive Automation Summary Report</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3 { font-family: 'Space Grotesk', sans-serif; }
    </style>
</head>
<body class="bg-slate-50 p-8 text-slate-900">
    <div class="max-w-4xl mx-auto bg-white border border-slate-200 shadow-md rounded-3xl p-8">
        <!-- Logo & Header -->
        <div class="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
            <div>
                <span class="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-50 px-3 py-1 rounded-full">Executive Report</span>
                <h1 class="text-3xl font-black text-slate-900 mt-2">Automation Portfolio Summary</h1>
                <p class="text-xs text-slate-500 mt-1">Compiled in real-time from active portfolio data</p>
            </div>
            <div class="text-right">
                <p class="text-xs font-semibold text-slate-400">Total Asset Scope</p>
                <p class="text-2xl font-black text-teal-600">{{TOTAL_PROJECTS}} Projects</p>
            </div>
        </div>

        <!-- Metrics Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Average Portfolio ROI</p>
                <p class="text-2xl font-black text-slate-900 mt-1">{{AVERAGE_ROI}}%</p>
            </div>
            <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Portfolio Budget</p>
                <p class="text-2xl font-black text-slate-900 mt-1">{{TOTAL_BUDGET}}</p>
            </div>
            <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Estimated Annual Savings</p>
                <p class="text-2xl font-black text-teal-600 mt-1">{{TOTAL_SAVINGS}}</p>
            </div>
        </div>

        <!-- Section Title -->
        <h2 class="text-lg font-bold text-slate-900 mb-4 border-b pb-2">High ROI Implementations</h2>
        
        <!-- Table -->
        <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
                <thead>
                    <tr class="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b">
                        <th class="p-3">Project ID</th>
                        <th class="p-3">Project Name</th>
                        <th class="p-3">Department</th>
                        <th class="p-3">ROI</th>
                        <th class="p-3">Status</th>
                    </tr>
                </thead>
                <tbody class="divide-y text-slate-700">
                    {{PROJECTS_TABLE_ROWS}}
                </tbody>
            </table>
        </div>

        <!-- Footer -->
        <div class="mt-8 border-t pt-4 text-center text-xs text-slate-400">
            This report was custom-built using the Interactive HTML Template Integration on the Automation Insights Hub.
        </div>
    </div>
</body>
</html>`);

  // ---------------------------------------------------------
  // TELEMETRY LIVE STREAM STATE AND HOOKS
  // ---------------------------------------------------------
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [streamTicks, setStreamTicks] = useState<number>(0);
  const [streamLogs, setStreamLogs] = useState<string[]>([]);
  const isStreamingRef = useRef<boolean>(isStreaming);

  // Keep ref synchronized with state to allow the live data callback to read state without re-registering
  useEffect(() => {
    isStreamingRef.current = isStreaming;
  }, [isStreaming]);

  // Set up the live data stream once on mount
  useEffect(() => {
    if (typeof window !== "undefined" && !(window as any)._streamInitialized) {
      (window as any)._streamInitialized = true;
      (window as any).initializeRpaStream((incomingBatch: any[]) => {
        if (isStreamingRef.current) {
          setStreamTicks((prev) => prev + 1);

          setAllProjects((prevProjects) => {
            return prevProjects.map((p) => {
              const streamRow = incomingBatch.find((s) => s.project_id === p.project_id);
              if (streamRow) {
                return {
                  ...p,
                  budget_usd: Math.round(streamRow.budget_usd),
                  annual_savings_usd: Math.round(streamRow.annual_savings_usd),
                  roi_percent: parseFloat(streamRow.roi_percent.toFixed(1)),
                  robots_deployed: Math.round(streamRow.robots_deployed),
                  employee_hours_saved: Math.round(streamRow.employee_hours_saved),
                };
              }
              return p;
            });
          });

          // Add clean readable log entry
          const timestamp = new Date().toLocaleTimeString();
          const logMsg = `[Live Data Live - ${timestamp}] Synchronized metrics for ${incomingBatch.length} projects successfully.`;
          setStreamLogs((prev) => [logMsg, ...prev].slice(0, 30));
        }
      }, "/automation_projects.csv");
    }
  }, []);

  const handleCSVUpload = (text: string) => {
    try {
      setCsvUploadError(null);
      setCsvSuccessMessage(null);

      if (!text.trim()) {
        throw new Error("Uploaded CSV content is empty.");
      }

      const parsed = parseCSV(text);
      if (parsed.length === 0) {
        throw new Error("No valid records found in CSV. Please verify headers and columns.");
      }

      setParsedCsvPreview(parsed.slice(0, 5));
      setUploadedCsvText(text);
      setCsvSuccessMessage(`Successfully validated ${parsed.length} projects! Click 'Apply Dataset' to activate.`);
    } catch (err: any) {
      setCsvUploadError(err.message || "Failed to validate CSV file.");
      setParsedCsvPreview([]);
    }
  };

  const handleRunJS = () => {
    try {
      setJsError(null);
      setJsLogs([]);

      // Hook up console.log to capture logs from the sandbox
      const logsList: string[] = [];
      const customConsole = {
        log: (...args: any[]) => {
          logsList.push(
            args.map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" ")
          );
        },
      };

      // Wrap code execution inside a function context
      const sandboxFn = new Function("projects", "console", `
        try {
          ${jsCode}
        } catch (err) {
          throw new Error("Execution Error: " + err.message);
        }
      `);

      const result = sandboxFn(allProjects, customConsole);

      setJsLogs(logsList);
      setJsOutput(JSON.stringify(result, null, 2));

      // If the result contains a list of projects or is a list, allow applying it
      if (Array.isArray(result)) {
        setJsFilteredList(result);
      } else {
        setJsFilteredList(null);
      }
    } catch (err: any) {
      setJsError(err.message || "An unknown script error occurred.");
    }
  };

  // Populate filter dropdown choices
  const uniqueDropdowns = useMemo(() => {
    const depts = new Set<string>();
    const industries = new Set<string>();
    const countries = new Set<string>();
    const statuses = new Set<string>();

    allProjects.forEach((p) => {
      if (p.department) depts.add(p.department);
      if (p.industry) industries.add(p.industry);
      if (p.country) countries.add(p.country);
      if (p.project_status) statuses.add(p.project_status);
    });

    return {
      departments: Array.from(depts).sort(),
      industries: Array.from(industries).sort(),
      countries: Array.from(countries).sort(),
      statuses: Array.from(statuses).sort(),
    };
  }, [allProjects]);

  // Dark Mode side effects
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme ? savedTheme === "dark" : true; // Default to dark first!
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Live Data rolling logs simulator
  useEffect(() => {
    const bots = [
      "ERP_Finance_Bot_02", "HR_Onboarding_Queue_01", "Support_SLA_Classifier", 
      "Inventory_Audit_Agent_05", "Sales_Pipeline_Extractor_02", "Compliance_Scanner_09"
    ];
    const actions = [
      "Extracted raw invoice and cleared Oracle ERP transaction line",
      "Triggered background check protocol on 3 employee dossiers",
      "Analyzed SLA support desk inbox and auto-prioritized tickets",
      "Audited regional steel shipping ledgers for EMEA cluster",
      "Generated weekly visual performance report for executive board",
      "Refreshed operational security tokens for cloud runners",
      "Load balanced 12 complex database queues to avoid bottleneck"
    ];
    const savings = ["Saved 2.1 hrs", "Saved 1.5 hrs", "Saved 0.9 hrs", "SLA verified", "Saved 4.2 hrs", "SLA Green"];

    const interval = setInterval(() => {
      if (isGlobalPaused) return;

      const randomBot = bots[Math.floor(Math.random() * bots.length)];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const randomSaving = savings[Math.floor(Math.random() * savings.length)];
      const randomStatus = Math.random() > 0.15 ? "SUCCESS" : "WARNING";

      const newLog = {
        id: `log-${Date.now()}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        bot: randomBot,
        action: randomAction,
        status: randomStatus as "SUCCESS" | "WARNING" | "INFO",
        saving: randomSaving
      };

      setTelemetryLogs(prev => [newLog, ...prev.slice(0, 9)]);
    }, 4500);

    return () => clearInterval(interval);
  }, [isGlobalPaused]);

  // RPA Sandbox Simulation Loop Effect
  useEffect(() => {
    if (!simulationRunning) return;

    const intervalTime = 3000 / simulationSpeed;
    const timer = setInterval(() => {
      setSimulationStep((currentStep) => {
        const nextStep = currentStep + 1;
        
        // Define step index bound
        if (nextStep >= 5) {
          // Simulation ended
          setSimulationRunning(false);
          setSimulatedStats(prev => ({
            ...prev,
            cpuUtilization: 0,
            apiLatency: 10,
            activeThreads: 0
          }));
          
          const endLog = {
            id: `sim-end-${Date.now()}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            type: "success" as const,
            msg: `🎉 RPA PIPELINE COMPLETED SUCCESSFULLY: All steps executed with self-healing error handling.`
          };
          setSimulatedLogs(prev => [...prev, endLog]);
          return -1;
        }

        // Get step data
        const templateSteps = simulationStepData[simulationTemplate];
        const stepInfo = templateSteps[nextStep];

        // Format and push new logs
        const newLogsToAdd: typeof simulatedLogs = [];
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

        // Add standard step entry log
        newLogsToAdd.push({
          id: `sim-step-${nextStep}-start-${Date.now()}`,
          time: timestamp,
          type: "info" as const,
          msg: `▶ [STEP ${nextStep + 1}/5] Initiating: ${stepInfo.title}...`
        });

        // Add step logs
        stepInfo.logs.forEach((log, index) => {
          newLogsToAdd.push({
            id: `sim-step-${nextStep}-log-${index}-${Date.now()}`,
            time: timestamp,
            type: log.type as "info" | "success" | "warning" | "error",
            msg: `  ${log.msg}`
          });
        });

        // Handle edge-case branches (step 3 for invoice/onboarding, step 2 for compliance)
        const isErrorStep = (simulationTemplate === "compliance" && nextStep === 2) || 
                            (simulationTemplate !== "compliance" && nextStep === 3);

        if (isErrorStep && simulationEdgeCase) {
          stepInfo.errorLogs?.forEach((log, index) => {
            newLogsToAdd.push({
              id: `sim-step-${nextStep}-err-${index}-${Date.now()}`,
              time: timestamp,
              type: log.type as "info" | "success" | "warning" | "error",
              msg: `  ${log.msg}`
            });
          });
        } else if (isErrorStep) {
          stepInfo.successLogs?.forEach((log, index) => {
            newLogsToAdd.push({
              id: `sim-step-${nextStep}-succ-${index}-${Date.now()}`,
              time: timestamp,
              type: log.type as "info" | "success" | "warning" | "error",
              msg: `  ${log.msg}`
            });
          });
        }

        // Update logs list
        setSimulatedLogs(prev => [...prev, ...newLogsToAdd]);

        // Update simulated stats
        setSimulatedStats(prev => {
          const statsDelta = stepInfo.stats;
          const isFinal = nextStep === 4;
          const recordsAdd = isFinal ? (simulationTemplate === "compliance" ? 1204 : 1) : 0;
          const moneyAdd = isFinal ? (simulationTemplate === "compliance" ? 384 : simulationTemplate === "onboarding" ? 125 : 45) : 0;

          return {
            recordsProcessed: prev.recordsProcessed + recordsAdd,
            moneySaved: prev.moneySaved + moneyAdd,
            activeThreads: statsDelta.activeThreads,
            apiLatency: statsDelta.apiLatency,
            cpuUtilization: statsDelta.cpuUtilization
          };
        });

        return nextStep;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [simulationRunning, simulationSpeed, simulationTemplate, simulationEdgeCase]);

  const handleStartSimulation = () => {
    const initLogs = [
      {
        id: `sim-init-${Date.now()}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        type: "info" as const,
        msg: `⚙️ [SYSTEM] Ready to boot Smart Automation virtual runner...`
      },
      {
        id: `sim-init-2-${Date.now()}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        type: "info" as const,
        msg: `🚀 [SYSTEM] Target flow: "${simulationTemplate === 'invoice' ? 'Invoice Processing' : simulationTemplate === 'onboarding' ? 'Employee Onboarding' : 'Compliance & Auditing'}"`
      }
    ];
    setSimulatedLogs(initLogs);
    setSimulationStep(-1);
    setSimulationRunning(true);
  };

  const handleResetSimulation = () => {
    setSimulationRunning(false);
    setSimulationStep(-1);
    setSimulatedLogs([]);
    setSimulatedStats({
      recordsProcessed: 0,
      moneySaved: 0,
      activeThreads: 0,
      apiLatency: 45,
      cpuUtilization: 12
    });
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setFilterStatus("");
    setFilterDept("");
    setFilterIndustry("");
    setFilterCountry("");
    setFilterAI("");
    setFilterCloud("");
    setCurrentPage(1);
  };

  // User Authentication Handlers
  const handleSignIn = (e: any) => {
    e.preventDefault();
    setAuthError("");
    if (!authEmail || !authPassword) {
      setAuthError("Email and password are required.");
      return;
    }
    // Check if matching credentials exist in localStorage
    const existing = localStorage.getItem("user_profile");
    if (existing) {
      const parsed = JSON.parse(existing);
      if (parsed.email.toLowerCase() === authEmail.toLowerCase()) {
        setCurrentUser(parsed);
        setShowAuthModal(false);
        setAuthPassword("");
        return;
      }
    }

    // fallback/demo login
    const demoUser: UserProfile = {
      firstName: "Alex",
      lastName: "RPA Expert",
      email: authEmail,
      phone: "+1 (555) 019-2834",
      dob: "1988-10-24",
      company: "Automation Corp",
      role: "Lead Systems Architect",
      signUpDate: new Date().toLocaleDateString()
    };
    localStorage.setItem("user_profile", JSON.stringify(demoUser));
    setCurrentUser(demoUser);
    setShowAuthModal(false);
    setAuthPassword("");
  };

  const handleSignUp = (e: any) => {
    e.preventDefault();
    setAuthError("");
    if (!authFirstName || !authLastName || !authEmail || !authPhone || !authDob) {
      setAuthError("Please fill out all required profile information.");
      return;
    }
    if (!authPassword) {
      setAuthError("Please enter a password.");
      return;
    }

    const newUser: UserProfile = {
      firstName: authFirstName,
      lastName: authLastName,
      email: authEmail,
      phone: authPhone,
      dob: authDob,
      company: authCompany || "Enterprise Partner",
      role: authRole || "Automation Analyst",
      signUpDate: new Date().toLocaleDateString()
    };

    localStorage.setItem("user_profile", JSON.stringify(newUser));
    setCurrentUser(newUser);
    setShowAuthModal(false);
    // Clear forms
    setAuthFirstName("");
    setAuthLastName("");
    setAuthEmail("");
    setAuthPhone("");
    setAuthDob("");
    setAuthCompany("");
    setAuthRole("");
    setAuthPassword("");
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setShowProfilePopover(false);
  };

  // AI Assistant Handlers
  const triggerBotReply = (userText: string) => {
    setIsBotTyping(true);
    setTimeout(() => {
      const lower = userText.toLowerCase().trim();
      let replyText = "";
      let suggestions: string[] = [];

      if (lower.includes("roi") || lower.includes("return") || lower.includes("yield")) {
        replyText = "Across our global live data database, the average automation ROI is over **320%**.\n\nOur top yielding sectors are **Finance & Accounting** (up to 380% ROI) and **Customer Onboarding** (averaging 158.4%). Cloud-deployed workflows yield on average **14% more ROI** than legacy on-premises configurations.";
        suggestions = ["Tell me about Finance savings", "How do I upload custom data?", "How can I contact support?"];
      } else if (lower.includes("department") || lower.includes("dept") || lower.includes("industry")) {
        replyText = "Matrix analysis identifies **Customer Onboarding** and **Finance** as our highest performance clusters.\n\nFrom an industry perspective, **Banking & Financial Services** and **Mining & Metals** hold the longest-standing automation pipelines with a combined saving of over **250,000 employee hours**.";
        suggestions = ["What is the average ROI?", "How do I upload custom data?", "Can I contact support?"];
      } else if (lower.includes("upload") || lower.includes("data") || lower.includes("csv") || lower.includes("import")) {
        replyText = "You can easily upload custom process metrics! Navigate to the **Data Explorer** tab. There, click the **'Import CSV'** button to drag-and-drop your inventory file or paste a raw CSV string directly. Our parser will instantly ingest the values and update all charts.";
        suggestions = ["Where is the Data Explorer?", "What is the average ROI?", "Can I contact support?"];
      } else if (lower.includes("contact") || lower.includes("support") || lower.includes("complex") || lower.includes("assistant") || lower.includes("help") || lower.includes("email")) {
        replyText = "For complex system configurations, customized enterprise SLAs, or custom API keys, you can contact our lead engineering assistant at **support@automationinsights.com** or send a query directly through our portal's SLA quote form at the bottom.";
        suggestions = ["Submit a custom SLA quote", "Go to visual analytics"];
      } else {
        replyText = "That's an interesting question! For complex system queries, custom CSV mappings, or custom-built solutions, please contact our lead engineering assistant directly at **support@automationinsights.com**.";
        suggestions = ["What is the average ROI of RPA projects?", "How do I upload custom data?", "How can I contact support?"];
      }

      setChatMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestions
        }
      ]);
      setIsBotTyping(false);
    }, 1000);
  };

  const handleSendMessage = (e?: any) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatMessages(prev => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: userText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setChatInput("");
    triggerBotReply(userText);
  };

  const handleSuggestionClick = (text: string) => {
    setChatMessages(prev => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    triggerBotReply(text);
  };

  // ---------------------------------------------------------
  // 2. FILTERING AND SORTING ENGINE
  // ---------------------------------------------------------
  const filteredProjects = useMemo(() => {
    const search = searchQuery.toLowerCase().trim();

    return allProjects
      .filter((p) => {
        // Search across key text fields
        if (search) {
          const matchesSearch =
            p.project_name?.toLowerCase().includes(search) ||
            p.project_id?.toLowerCase().includes(search) ||
            p.company_id?.toLowerCase().includes(search) ||
            p.department?.toLowerCase().includes(search) ||
            p.implementation_partner?.toLowerCase().includes(search) ||
            p.country?.toLowerCase().includes(search) ||
            p.industry?.toLowerCase().includes(search);
          if (!matchesSearch) return false;
        }

        // Dropdowns
        if (filterStatus && p.project_status !== filterStatus) return false;
        if (filterDept && p.department !== filterDept) return false;
        if (filterIndustry && p.industry !== filterIndustry) return false;
        if (filterCountry && p.country !== filterCountry) return false;
        if (filterAI && p.ai_enabled !== filterAI) return false;
        if (filterCloud && p.cloud_deployment !== filterCloud) return false;

        return true;
      })
      .sort((a, b) => {
        let valA = a[sortColumn];
        let valB = b[sortColumn];

        if (typeof valA === "string") {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }

        if (valA < valB) return sortAsc ? -1 : 1;
        if (valA > valB) return sortAsc ? 1 : -1;
        return 0;
      });
  }, [
    allProjects,
    searchQuery,
    filterStatus,
    filterDept,
    filterIndustry,
    filterCountry,
    filterAI,
    filterCloud,
    sortColumn,
    sortAsc,
  ]);

  // Handle Sort Toggle
  const triggerSort = (column: keyof Project) => {
    if (sortColumn === column) {
      setSortAsc(!sortAsc);
    } else {
      setSortColumn(column);
      setSortAsc(true);
    }
    setCurrentPage(1);
  };

  // CSV Export handler
  const handleExportCSV = () => {
    const headers = [
      "project_id",
      "company_id",
      "project_name",
      "start_date",
      "completion_date",
      "project_status",
      "automation_type",
      "robots_deployed",
      "budget_usd",
      "annual_savings_usd",
      "roi_percent",
      "department",
      "implementation_partner",
      "country",
      "industry",
      "employee_hours_saved",
      "ai_enabled",
      "cloud_deployment"
    ];
    
    const csvRows = [headers.join(",")];
    
    filteredProjects.forEach(p => {
      const values = headers.map(header => {
        const val = p[header as keyof Project];
        const escaped = ("" + (val ?? "")).replace(/"/g, '\\"');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(","));
    });
    
    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `automation_insights_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeElement = document.activeElement;
      if (activeElement) {
        const tagName = activeElement.tagName.toLowerCase();
        if (
          tagName === "input" ||
          tagName === "textarea" ||
          tagName === "select" ||
          activeElement.hasAttribute("contenteditable")
        ) {
          return;
        }
      }

      const tabs: ("portal" | "dashboard" | "table" | "analytics" | "integrations" | "simulator" | "workflow" | "forecaster")[] = [
        "portal",
        "dashboard",
        "table",
        "analytics",
        "integrations",
        "simulator",
        "workflow",
        "forecaster"
      ];

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveTab((current) => {
          const idx = tabs.indexOf(current);
          const nextIdx = idx === 0 ? tabs.length - 1 : idx - 1;
          return tabs[nextIdx];
        });
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveTab((current) => {
          const idx = tabs.indexOf(current);
          const nextIdx = idx === tabs.length - 1 ? 0 : idx + 1;
          return tabs[nextIdx];
        });
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setCurrentPage((p) => Math.max(1, p - 1));
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setCurrentPage((p) => {
          const tPages = Math.ceil(filteredProjects.length / pageSize) || 1;
          return Math.min(tPages, p + 1);
        });
      }

      // Snapshot Export Action Shortcut
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "e") {
        e.preventDefault();
        handleExportCSV();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [filteredProjects, pageSize]);

  // Heatmap calculations
  const heatmapData = useMemo(() => {
    const depts = Array.from(new Set(allProjects.map(p => p.department).filter(Boolean)));
    const inds = Array.from(new Set(allProjects.map(p => p.industry).filter(Boolean)));
    
    depts.sort();
    inds.sort();

    const matrix: { [key: string]: { totalROI: number, count: number, avgROI: number } } = {};

    depts.forEach(dept => {
      inds.forEach(ind => {
        matrix[`${dept}||${ind}`] = { totalROI: 0, count: 0, avgROI: 0 };
      });
    });

    allProjects.forEach(p => {
      if (p.department && p.industry) {
        const key = `${p.department}||${p.industry}`;
        if (matrix[key]) {
          matrix[key].totalROI += p.roi_percent;
          matrix[key].count += 1;
        }
      }
    });

    depts.forEach(dept => {
      inds.forEach(ind => {
        const key = `${dept}||${ind}`;
        const item = matrix[key];
        if (item && item.count > 0) {
          item.avgROI = Math.round(item.totalROI / item.count);
        }
      });
    });

    const activeAvgRois = Object.values(matrix).map(item => item.avgROI).filter(roi => roi > 0);
    const maxRoi = activeAvgRois.length > 0 ? Math.max(...activeAvgRois) : 300;
    const minRoi = activeAvgRois.length > 0 ? Math.min(...activeAvgRois) : 0;

    return {
      depts,
      inds,
      matrix,
      minRoi,
      maxRoi
    };
  }, [allProjects]);

  // ---------------------------------------------------------
  // 3. STATISTICAL COMPILATIONS
  // ---------------------------------------------------------
  const stats = useMemo(() => {
    const total = filteredProjects.length;
    if (total === 0) {
      return {
        totalProjects: 0,
        activeCount: 0,
        completedCount: 0,
        avgROI: 0,
        totalBudget: 0,
        totalSavings: 0,
        netImpact: 0,
        totalHoursSaved: 0,
        totalRobots: 0,
        aiRate: 0,
        cloudRate: 0,
      };
    }

    let sumROI = 0;
    let sumBudget = 0;
    let sumSavings = 0;
    let sumHours = 0;
    let sumRobots = 0;
    let active = 0;
    let completed = 0;
    let aiCount = 0;
    let cloudCount = 0;

    filteredProjects.forEach((p) => {
      sumROI += p.roi_percent || 0;
      sumBudget += p.budget_usd || 0;
      sumSavings += p.annual_savings_usd || 0;
      sumHours += p.employee_hours_saved || 0;
      sumRobots += p.robots_deployed || 0;
      if (p.project_status === "Active") active++;
      if (p.project_status === "Completed") completed++;
      if (p.ai_enabled === "Yes") aiCount++;
      if (p.cloud_deployment === "Yes") cloudCount++;
    });

    return {
      totalProjects: total,
      activeCount: active,
      completedCount: completed,
      avgROI: parseFloat((sumROI / total).toFixed(1)),
      totalBudget: sumBudget,
      totalSavings: sumSavings,
      netImpact: sumSavings - sumBudget,
      totalHoursSaved: sumHours,
      totalRobots: sumRobots,
      aiRate: Math.round((aiCount / total) * 100),
      cloudRate: Math.round((cloudCount / total) * 100),
    };
  }, [filteredProjects]);

  // Format Helper functions
  const formatCurrency = (val: number) => {
    if (val >= 1.0e9) return `$${(val / 1.0e9).toFixed(1)}B`;
    if (val >= 1.0e6) return `$${(val / 1.0e6).toFixed(1)}M`;
    if (val >= 1.0e3) return `$${(val / 1.0e3).toFixed(0)}K`;
    return `$${val.toLocaleString()}`;
  };

  const formatHours = (val: number) => {
    if (val >= 1.0e6) return `${(val / 1.0e6).toFixed(1)}M hrs`;
    if (val >= 1.0e3) return `${(val / 1.0e3).toFixed(0)}K hrs`;
    return `${val.toLocaleString()} hrs`;
  };

  // ---------------------------------------------------------
  // 4. STANDALONE FILE DOWNLOAD EXPORTER
  // ---------------------------------------------------------
  const handleExportHTML = () => {
    try {
      const htmlContent = generateSingleHTML(csvString);
      const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", "automation_dashboard_standalone.html");
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Exporting failure:", err);
    }
  };

  // ---------------------------------------------------------
  // 5. CHART DATA PREPARATION (Chart.js Configs)
  // ---------------------------------------------------------
  const chartConfigs = useMemo(() => {
    const isDark = darkMode;
    const gridColor = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.06)";
    const textColor = isDark ? "#ffffff" : "#0f172a";

    const labelFont = {
      family: "Inter, system-ui, -apple-system, sans-serif",
      size: 11,
      weight: "bold" as const,
    };

    const tooltipConfig = {
      backgroundColor: isDark ? "#0f172a" : "#ffffff",
      titleColor: isDark ? "#ffffff" : "#0f172a",
      bodyColor: isDark ? "#e2e8f0" : "#334155",
      borderColor: isDark ? "#334155" : "#e2e8f0",
      borderWidth: 1,
      padding: 10,
      cornerRadius: 12,
      titleFont: { family: "Inter", size: 12, weight: "bold" as const },
      bodyFont: { family: "Inter", size: 12 },
    };

    // A. Projects by Department
    const deptCounts: Record<string, number> = {};
    filteredProjects.forEach((p) => {
      if (p.department) {
        deptCounts[p.department] = (deptCounts[p.department] || 0) + 1;
      }
    });
    const sortedDepts = Object.entries(deptCounts).sort((a, b) => b[1] - a[1]);
    const deptLabels = sortedDepts.map((d) => d[0]);
    const deptValues = sortedDepts.map((d) => d[1]);

    const deptChartData = {
      labels: deptLabels.slice(0, 5),
      datasets: [
        {
          data: deptValues.slice(0, 5),
          backgroundColor: ["#0ea5e9", "#0d9488", "#6366f1", "#a855f7", "#ec4899"],
          borderWidth: isDark ? 2 : 1.5,
          borderColor: isDark ? "#0f172a" : "#ffffff",
        },
      ],
    };

    const deptChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom" as const,
          labels: { 
            color: textColor, 
            font: labelFont, 
            boxWidth: 12,
            padding: 15
          },
        },
        tooltip: tooltipConfig,
      },
      cutout: "65%",
    };

    // B. Industry Financials Scale
    const industrySavings: Record<string, number> = {};
    filteredProjects.forEach((p) => {
      if (p.industry) {
        industrySavings[p.industry] = (industrySavings[p.industry] || 0) + p.annual_savings_usd;
      }
    });
    const sortedIndustries = Object.entries(industrySavings)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const indLabels = sortedIndustries.map((i) => i[0]);
    const indValues = sortedIndustries.map((i) => i[1] / 1.0e6); // Millions

    const indChartData = {
      labels: indLabels,
      datasets: [
        {
          label: "Annual Savings ($M)",
          data: indValues,
          backgroundColor: "#6366f1",
          borderRadius: 8,
          hoverBackgroundColor: "#4f46e5",
        },
      ],
    };

    const indChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { display: false },
        tooltip: tooltipConfig,
      },
      scales: {
        x: { 
          grid: { display: false }, 
          ticks: { color: textColor, font: labelFont } 
        },
        y: { 
          grid: { color: gridColor, borderDash: [4, 4] }, 
          ticks: { color: textColor, font: labelFont } 
        },
      },
    };

    // C. Country average ROI
    const countryROI: Record<string, number> = {};
    const countryCount: Record<string, number> = {};
    filteredProjects.forEach((p) => {
      if (p.country) {
        countryROI[p.country] = (countryROI[p.country] || 0) + p.roi_percent;
        countryCount[p.country] = (countryCount[p.country] || 0) + 1;
      }
    });
    const countryAvg = Object.keys(countryROI)
      .map((c) => ({
        country: c,
        avg: parseFloat((countryROI[c] / countryCount[c]).toFixed(1)),
      }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 8);

    const countryLabels = countryAvg.map((c) => c.country);
    const countryValues = countryAvg.map((c) => c.avg);

    const countryChartData = {
      labels: countryLabels,
      datasets: [
        {
          label: "Average ROI (%)",
          data: countryValues,
          backgroundColor: "#0d9488",
          borderRadius: 8,
          hoverBackgroundColor: "#0f766e",
        },
      ],
    };

    const countryChartOptions = {
      indexAxis: "y" as const,
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { display: false },
        tooltip: tooltipConfig,
      },
      scales: {
        x: { 
          grid: { color: gridColor, borderDash: [4, 4] }, 
          ticks: { color: textColor, font: labelFont } 
        },
        y: { 
          grid: { display: false }, 
          ticks: { color: textColor, font: labelFont } 
        },
      },
    };

    // D. Department Financial Scale (Budget vs Savings)
    const deptBudget: Record<string, number> = {};
    const deptSavings: Record<string, number> = {};
    filteredProjects.forEach((p) => {
      if (p.department) {
        deptBudget[p.department] = (deptBudget[p.department] || 0) + p.budget_usd;
        deptSavings[p.department] = (deptSavings[p.department] || 0) + p.annual_savings_usd;
      }
    });
    const deptFinanceLabels = Object.keys(deptBudget).sort().slice(0, 7);
    const deptBudgetValues = deptFinanceLabels.map((d) => deptBudget[d] / 1.0e6);
    const deptSavingsValues = deptFinanceLabels.map((d) => deptSavings[d] / 1.0e6);

    const financeChartData = {
      labels: deptFinanceLabels,
      datasets: [
        {
          label: "Total Budget ($M)",
          data: deptBudgetValues,
          backgroundColor: isDark ? "#475569" : "#cbd5e1",
          borderRadius: 6,
        },
        {
          label: "Annual Savings ($M)",
          data: deptSavingsValues,
          backgroundColor: "#2dd4bf",
          borderRadius: 6,
        },
      ],
    };

    const financeChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { 
          position: "bottom" as const,
          labels: { color: textColor, font: labelFont, boxWidth: 12, padding: 10 } 
        },
        tooltip: tooltipConfig,
      },
      scales: {
        x: { 
          grid: { display: false }, 
          ticks: { color: textColor, font: labelFont } 
        },
        y: { 
          grid: { color: gridColor, borderDash: [4, 4] }, 
          ticks: { color: textColor, font: labelFont } 
        },
      },
    };

    // E. Project Status rate
    const statusCounts: Record<string, number> = {};
    filteredProjects.forEach((p) => {
      statusCounts[p.project_status] = (statusCounts[p.project_status] || 0) + 1;
    });

    const statusChartData = {
      labels: Object.keys(statusCounts),
      datasets: [
        {
          data: Object.values(statusCounts),
          backgroundColor: ["#10b981", "#0ea5e9", "#f59e0b", "#64748b"],
          borderWidth: isDark ? 2 : 1.5,
          borderColor: isDark ? "#0f172a" : "#ffffff",
        },
      ],
    };

    // F. AI enabled vs Trad RPA average ROI
    const aiROI = { Yes: 0, No: 0 };
    const aiCount = { Yes: 0, No: 0 };
    filteredProjects.forEach((p) => {
      if (p.ai_enabled) {
        const key = p.ai_enabled as "Yes" | "No";
        aiROI[key] += p.roi_percent;
        aiCount[key]++;
      }
    });
    const aiROIValues = [
      aiCount.Yes > 0 ? parseFloat((aiROI.Yes / aiCount.Yes).toFixed(1)) : 0,
      aiCount.No > 0 ? parseFloat((aiROI.No / aiCount.No).toFixed(1)) : 0,
    ];

    const aiChartData = {
      labels: ["AI Enabled", "Traditional RPA Only"],
      datasets: [
        {
          data: aiROIValues,
          backgroundColor: ["#a855f7", "#475569"],
          borderRadius: 8,
          hoverBackgroundColor: ["#c084fc", "#64748b"],
        },
      ],
    };

    // G. Cloud vs On-Premise Counts
    const cloudCounts = { Yes: 0, No: 0 };
    filteredProjects.forEach((p) => {
      if (p.cloud_deployment) {
        const key = p.cloud_deployment as "Yes" | "No";
        cloudCounts[key]++;
      }
    });

    const cloudChartData = {
      labels: ["Cloud-Hosted", "On-Premise Only"],
      datasets: [
        {
          data: [cloudCounts.Yes, cloudCounts.No],
          backgroundColor: ["#2563eb", "#64748b"],
          borderWidth: isDark ? 2 : 1.5,
          borderColor: isDark ? "#0f172a" : "#ffffff",
        },
      ],
    };

    // H. Trend Analysis over time
    const trendLabels = [
      "Jun '18", "Dec '18", "Jun '19", "Dec '19", "Jun '20", "Dec '20", 
      "Jun '21", "Dec '21", "Jun '22", "Dec '22", "Jun '23", "Dec '23", 
      "Jun '24", "Dec '24", "Jun '25", "Dec '25", "Jun '26"
    ];
    const trendCheckpoints = [
      "2018-06-30", "2018-12-31", "2019-06-30", "2019-12-31", "2020-06-30", "2020-12-31",
      "2021-06-30", "2021-12-31", "2022-06-30", "2022-12-31", "2023-06-30", "2023-12-31",
      "2024-06-30", "2024-12-31", "2025-06-30", "2025-12-31", "2026-06-30"
    ];

    const activeCounts = trendCheckpoints.map(cp => {
      return filteredProjects.filter(p => p.start_date && p.start_date <= cp && (!p.completion_date || p.completion_date > cp)).length;
    });

    const completedCounts = trendCheckpoints.map(cp => {
      return filteredProjects.filter(p => p.start_date && p.start_date <= cp && p.completion_date && p.completion_date <= cp).length;
    });

    const trendChartData = {
      labels: trendLabels,
      datasets: [
        {
          label: "Active Projects",
          data: activeCounts,
          borderColor: "#0ea5e9",
          backgroundColor: isDark ? "rgba(14, 165, 233, 0.15)" : "rgba(14, 165, 233, 0.08)",
          borderWidth: 3,
          tension: 0.35,
          fill: true,
          pointRadius: 3,
          pointHoverRadius: 6,
        },
        {
          label: "Completed Projects",
          data: completedCounts,
          borderColor: "#10b981",
          backgroundColor: isDark ? "rgba(16, 185, 129, 0.15)" : "rgba(16, 185, 129, 0.08)",
          borderWidth: 3,
          tension: 0.35,
          fill: true,
          pointRadius: 3,
          pointHoverRadius: 6,
        }
      ]
    };

    const trendChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom" as const,
          labels: { color: textColor, font: labelFont, boxWidth: 12, padding: 15 }
        },
        tooltip: tooltipConfig,
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: textColor, font: labelFont }
        },
        y: {
          grid: { color: gridColor, borderDash: [4, 4] },
          ticks: { color: textColor, font: labelFont }
        }
      }
    };

    return {
      deptChartData,
      deptChartOptions,
      indChartData,
      indChartOptions,
      countryChartData,
      countryChartOptions,
      financeChartData,
      financeChartOptions,
      statusChartData,
      aiChartData,
      cloudChartData,
      trendChartData,
      trendChartOptions,
    };
  }, [filteredProjects, darkMode]);

  // Paginated Rows
  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredProjects.slice(start, start + pageSize);
  }, [filteredProjects, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredProjects.length / pageSize) || 1;

  // Render Sorting Icons helper
  const renderSortIndicator = (col: keyof Project) => {
    if (sortColumn !== col) {
      return <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />;
    }
    return sortAsc ? (
      <ChevronUp className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
    ) : (
      <ChevronDown className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
    );
  };

  return (
    <>
      <ScrollBackground />
      <div className="print:hidden bg-slate-50/60 text-slate-900 dark:bg-slate-950/60 backdrop-blur-sm dark:text-slate-100 min-h-screen transition-colors duration-200 antialiased font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]">
      {/* ---------------------------------------------------------
          HEADER
          --------------------------------------------------------- */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between min-h-[4rem] py-3 md:py-0 gap-4">
            {/* Brand on the left */}
            <div className="flex items-center space-x-3 w-full md:w-auto">
              <div className="p-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-md flex items-center justify-center">
                <svg className="w-9 h-9" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="gearGrad" x1="0" y1="0" x2="100" y2="100">
                      <stop offset="0%" stopColor="#0d9488" />
                      <stop offset="100%" stopColor="#4f46e5" />
                    </linearGradient>
                    <linearGradient id="arrowGrad" x1="0" y1="100" x2="100" y2="0">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="60%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#f97316" />
                    </linearGradient>
                    <filter id="logoGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Outer Gear Ring */}
                  <circle cx="50" cy="50" r="26" stroke="url(#gearGrad)" strokeWidth="3.5" strokeDasharray="3 3" className="opacity-30" />
                  <circle cx="50" cy="50" r="22" stroke="url(#gearGrad)" strokeWidth="4" fill="none" />

                  {/* Gear Teeth */}
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                    <rect
                      key={deg}
                      x="47.5"
                      y="21"
                      width="5"
                      height="7"
                      rx="1.5"
                      fill="url(#gearGrad)"
                      transform={`rotate(${deg}, 50, 50)`}
                    />
                  ))}

                  {/* Internal Constellation Network */}
                  <line x1="50" y1="50" x2="35" y2="35" stroke="url(#gearGrad)" strokeWidth="1" className="opacity-50" />
                  <line x1="50" y1="50" x2="65" y2="35" stroke="url(#gearGrad)" strokeWidth="1" className="opacity-50" />
                  <line x1="50" y1="50" x2="35" y2="65" stroke="url(#gearGrad)" strokeWidth="1" className="opacity-50" />
                  <line x1="50" y1="50" x2="65" y2="65" stroke="url(#gearGrad)" strokeWidth="1" className="opacity-50" />
                  <line x1="35" y1="35" x2="65" y2="35" stroke="url(#gearGrad)" strokeWidth="1" className="opacity-30" />
                  <line x1="35" y1="35" x2="35" y2="65" stroke="url(#gearGrad)" strokeWidth="1" className="opacity-30" />
                  <line x1="65" y1="35" x2="65" y2="65" stroke="url(#gearGrad)" strokeWidth="1" className="opacity-30" />
                  <line x1="35" y1="65" x2="65" y2="65" stroke="url(#gearGrad)" strokeWidth="1" className="opacity-30" />

                  {/* Central Glow Core */}
                  <circle cx="50" cy="50" r="4" fill="#ffffff" filter="url(#logoGlow)" />
                  <circle cx="50" cy="50" r="2" fill="#22d3ee" />

                  {/* Constellation Nodes */}
                  <circle cx="35" cy="35" r="2" fill="#22d3ee" filter="url(#logoGlow)" />
                  <circle cx="65" cy="35" r="2" fill="#f97316" filter="url(#logoGlow)" />
                  <circle cx="35" cy="65" r="2" fill="#818cf8" filter="url(#logoGlow)" />
                  <circle cx="65" cy="65" r="2" fill="#22d3ee" filter="url(#logoGlow)" />

                  {/* Glowing Trending Up Arrow */}
                  <path
                    d="M 22 74 L 42 54 L 48 60 L 78 30"
                    stroke="url(#arrowGrad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#logoGlow)"
                  />
                  {/* Arrow Head */}
                  <path
                    d="M 66 30 L 78 30 L 78 42"
                    fill="none"
                    stroke="url(#arrowGrad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#logoGlow)"
                  />

                  {/* Sparkle/Accent Dots */}
                  <circle cx="42" cy="54" r="1" fill="#ffffff" />
                  <circle cx="48" cy="60" r="1" fill="#ffffff" />
                </svg>
              </div>
              <div>
                <h1 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                  Automation Insights
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" title="Live System Stream"></span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-200/30">
                    Live
                  </span>
                </h1>
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">RPA & AI Deployment Portfolio</p>
              </div>
            </div>

            {/* Centered/Right tabs */}
            <div className="flex items-center overflow-x-auto max-w-full no-scrollbar">
              <nav className="flex space-x-2 p-1.5 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-full border border-slate-200/60 dark:border-slate-800/60 shadow-sm">
                {[
                  { id: "portal", label: "Portal", icon: Sparkles, iconColor: "text-purple-500 animate-pulse" },
                  { id: "dashboard", label: "Summary", icon: LayoutDashboard },
                  { id: "table", label: "Explorer", icon: Table },
                  { id: "analytics", label: "Analytics", icon: BarChart3 },
                  { id: "integrations", label: "Live Data", icon: Zap },
                  { id: "simulator", label: "Simulator", icon: Workflow },
                  { id: "workflow", label: "Workflow", icon: Network },
                  { id: "forecaster", label: "Forecaster", icon: Calculator },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`relative px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition-colors duration-300 ${
                      activeTab === tab.id
                        ? "text-white"
                        : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full shadow-md shadow-teal-500/20"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        style={{ zIndex: 0 }}
                      />
                    )}
                    <tab.icon className={`relative z-10 w-3.5 h-3.5 ${activeTab === tab.id ? 'text-white' : tab.iconColor || ''}`} />
                    <span className="hidden sm:inline relative z-10">{tab.label}</span>
                    <span className="sm:hidden relative z-10">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Theme Toggle & Share & Export */}
            <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                {/* Global Pause Button */}
                <button
                  onClick={() => setIsGlobalPaused(!isGlobalPaused)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300 shadow-sm border ${
                    isGlobalPaused 
                      ? "bg-amber-500 hover:bg-amber-600 text-white border-amber-600 shadow-amber-500/20" 
                      : "bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:scale-105"
                  }`}
                  title={isGlobalPaused ? "Resume Live Feeds" : "Pause Global Updates"}
                >
                  <Pause className={`w-3.5 h-3.5 ${isGlobalPaused ? "animate-pulse" : ""}`} />
                  <span className="hidden lg:inline">{isGlobalPaused ? "Paused" : "Pause"}</span>
                </button>
              <button
                onClick={toggleDarkMode}
                className="p-2.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-xl transition-all duration-300 hover:scale-105"
                title="Toggle Theme"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
              </button>
              
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  setShowShareToast(true);
                  setTimeout(() => setShowShareToast(false), 3000);
                }}
                className="p-2.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-xl transition-all duration-300 hover:scale-105"
                title="Share Dashboard URL"
              >
                <Sparkles className="w-4 h-4 text-purple-500 animate-pulse" />
              </button>

              <button
                onClick={handleExportHTML}
                className="flex items-center space-x-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-850 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-bold transition-all duration-300 shadow-md hover:shadow-teal-500/10 border border-slate-800 dark:border-slate-200"
                title="Download Standalone Executive HTML Summary"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Export Standalone HTML</span>
                <span className="lg:hidden">Export</span>
              </button>

              {/* User Profile / Auth Circle Button */}
              {currentUser ? (
                <div className="relative">
                  <button
                    onClick={() => setShowProfilePopover(!showProfilePopover)}
                    className="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer border border-slate-200 dark:border-slate-800 shadow-sm"
                    title="View User Profile"
                  >
                    {currentUser.firstName[0]?.toUpperCase()}{currentUser.lastName[0]?.toUpperCase()}
                  </button>
                  {showProfilePopover && (
                    <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-5 z-50 animate-slide-in text-left">
                      <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-lg font-black border border-indigo-100 dark:border-indigo-900/40">
                          {currentUser.firstName[0]?.toUpperCase()}{currentUser.lastName[0]?.toUpperCase()}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{currentUser.firstName} {currentUser.lastName}</h4>
                          <p className="text-xs text-slate-500 truncate">{currentUser.role || "RPA Analyst"}</p>
                        </div>
                      </div>

                      <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
                        <div className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          <span className="truncate">{currentUser.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>{currentUser.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>DOB: {currentUser.dob}</span>
                        </div>
                        {currentUser.company && (
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                            <span>{currentUser.company}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-[10px] text-slate-400">
                          <Shield className="w-3 h-3" />
                          <span>Member since {currentUser.signUpDate}</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <button
                          onClick={() => {
                            setShowProfilePopover(false);
                            // Populate signup state for editing
                            setAuthFirstName(currentUser.firstName);
                            setAuthLastName(currentUser.lastName);
                            setAuthEmail(currentUser.email);
                            setAuthPhone(currentUser.phone);
                            setAuthDob(currentUser.dob);
                            setAuthCompany(currentUser.company);
                            setAuthRole(currentUser.role);
                            setAuthModalTab("signup");
                            setShowAuthModal(true);
                          }}
                          className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          Edit Profile
                        </button>
                        <button
                          onClick={handleSignOut}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-lg text-xs font-bold transition-colors"
                        >
                          <LogOut className="w-3 h-3" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => {
                    setAuthModalTab("signin");
                    setShowAuthModal(true);
                  }}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer"
                  title="Sign In / Sign Up"
                >
                  <User className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------------
          MAIN CONTENT
          --------------------------------------------------------- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Floating notifications */}
        {showShareToast && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 border border-slate-800 dark:border-slate-200 animate-slide-up text-xs font-bold">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span>Dashboard share link copied to clipboard!</span>
          </div>
        )}

        {showSaveToast && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 border border-slate-800 dark:border-slate-200 animate-slide-up text-xs font-bold">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>Active filter configuration saved!</span>
          </div>
        )}

        {/* ---------------------------------------------------------
            HERO SEARCH & COLLAPSIBLE FILTERS
            --------------------------------------------------------- */}
        {activeTab !== "portal" && activeTab !== "simulator" && (() => {
          const activeFiltersCount = (filterStatus ? 1 : 0) + (filterDept ? 1 : 0) + (filterIndustry ? 1 : 0) + (filterCountry ? 1 : 0) + (filterAI ? 1 : 0) + (filterCloud ? 1 : 0);
          const lastUpdatedText = streamTicks > 0 ? "Just now" : "2 min ago";

          return (
            <div className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 mb-8 shadow-sm transition-all duration-300">
              <div className="space-y-4">
                {/* Prominent Hero Search Bar */}
                <div className="flex flex-col md:flex-row items-stretch gap-3">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                      <Search className="w-5 h-5 text-teal-500" />
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                      placeholder="Search over active RPA portfolios: index id, company, implementor, country, or department..."
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/80 text-slate-800 dark:text-white transition-all shadow-inner"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                      className={`px-5 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-all border ${
                        showAdvancedFilters
                          ? "bg-teal-500 border-teal-500 text-white shadow-md shadow-teal-500/20"
                          : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
                      }`}
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>{showAdvancedFilters ? "Hide Filters" : "Advanced Filters"}</span>
                      {activeFiltersCount > 0 && (
                        <span className="bg-white text-teal-600 dark:bg-slate-950 dark:text-teal-400 text-[10px] px-1.5 py-0.5 rounded-full font-black">
                          {activeFiltersCount}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={handleSaveView}
                      className="px-4 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors"
                      title="Save Current Filter Configuration"
                    >
                      Save View
                    </button>
                    
                    {(activeFiltersCount > 0 || searchQuery) && (
                      <button
                        onClick={handleResetFilters}
                        className="px-4 py-3.5 text-red-600 dark:text-red-400 hover:bg-red-500/10 border border-transparent rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                {/* Expander Section for Advanced Filters */}
                {showAdvancedFilters && (
                  <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {/* Status Dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Project Status</label>
                      <select
                        value={filterStatus}
                        onChange={(e) => {
                          setFilterStatus(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 text-slate-800 dark:text-slate-300"
                      >
                        <option value="">All Statuses</option>
                        {uniqueDropdowns.statuses.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Department Dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Department</label>
                      <select
                        value={filterDept}
                        onChange={(e) => {
                          setFilterDept(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 text-slate-800 dark:text-slate-300"
                      >
                        <option value="">All Departments</option>
                        {uniqueDropdowns.departments.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>

                    {/* Industry Dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Industry</label>
                      <select
                        value={filterIndustry}
                        onChange={(e) => {
                          setFilterIndustry(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 text-slate-800 dark:text-slate-300"
                      >
                        <option value="">All Industries</option>
                        {uniqueDropdowns.industries.map((i) => (
                          <option key={i} value={i}>{i}</option>
                        ))}
                      </select>
                    </div>

                    {/* Country Dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Country</label>
                      <select
                        value={filterCountry}
                        onChange={(e) => {
                          setFilterCountry(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 text-slate-800 dark:text-slate-300"
                      >
                        <option value="">All Countries</option>
                        {uniqueDropdowns.countries.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    {/* AI Enablement Dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">AI Enabled</label>
                      <select
                        value={filterAI}
                        onChange={(e) => {
                          setFilterAI(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 text-slate-800 dark:text-slate-300"
                      >
                        <option value="">All Deployments</option>
                        <option value="Yes">AI Enabled Only</option>
                        <option value="No">Traditional RPA Only</option>
                      </select>
                    </div>

                    {/* Cloud Deployment Dropdown */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Cloud Deployment</label>
                      <select
                        value={filterCloud}
                        onChange={(e) => {
                          setFilterCloud(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 text-slate-800 dark:text-slate-300"
                      >
                        <option value="">All Deployments</option>
                        <option value="Yes">Cloud Hosted Only</option>
                        <option value="No">On-Premise Only</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Results count & Quick Status Badges */}
                <div className="pt-3 border-t border-slate-200/40 dark:border-slate-800/40 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/80 text-slate-600 dark:text-slate-300">
                      <span className="h-2 w-2 bg-emerald-500 rounded-full mr-2 animate-pulse" />
                      All {allProjects.length} projects loaded • Last updated {lastUpdatedText}
                    </span>

                    {filteredProjects.length !== allProjects.length && (
                      <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold bg-teal-500/10 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400 border border-teal-500/10">
                        Filtered Selection: {filteredProjects.length} matched
                      </span>
                    )}
                  </div>

                  {/* Badges for active filters */}
                  {activeFiltersCount > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {filterStatus && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-teal-500/10 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 rounded-lg text-[10px] font-extrabold border border-teal-500/20 uppercase tracking-wider">
                          Status: {filterStatus}
                          <button onClick={() => setFilterStatus("")} className="hover:text-red-500 font-bold ml-1">×</button>
                        </span>
                      )}
                      {filterDept && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-teal-500/10 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 rounded-lg text-[10px] font-extrabold border border-teal-500/20 uppercase tracking-wider">
                          Dept: {filterDept}
                          <button onClick={() => setFilterDept("")} className="hover:text-red-500 font-bold ml-1">×</button>
                        </span>
                      )}
                      {filterIndustry && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-teal-500/10 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 rounded-lg text-[10px] font-extrabold border border-teal-500/20 uppercase tracking-wider">
                          Industry: {filterIndustry}
                          <button onClick={() => setFilterIndustry("")} className="hover:text-red-500 font-bold ml-1">×</button>
                        </span>
                      )}
                      {filterCountry && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-teal-500/10 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 rounded-lg text-[10px] font-extrabold border border-teal-500/20 uppercase tracking-wider">
                          Country: {filterCountry}
                          <button onClick={() => setFilterCountry("")} className="hover:text-red-500 font-bold ml-1">×</button>
                        </span>
                      )}
                      {filterAI && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-teal-500/10 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 rounded-lg text-[10px] font-extrabold border border-teal-500/20 uppercase tracking-wider">
                          AI: {filterAI === "Yes" ? "Enabled" : "Traditional"}
                          <button onClick={() => setFilterAI("")} className="hover:text-red-500 font-bold ml-1">×</button>
                        </span>
                      )}
                      {filterCloud && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-teal-500/10 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 rounded-lg text-[10px] font-extrabold border border-teal-500/20 uppercase tracking-wider">
                          Host: {filterCloud === "Yes" ? "Cloud" : "On-Prem"}
                          <button onClick={() => setFilterCloud("")} className="hover:text-red-500 font-bold ml-1">×</button>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* ---------------------------------------------------------
            TAB 0: PLATFORM PORTAL LANDING PAGE
            --------------------------------------------------------- */}
        {activeTab === "portal" && (
          <div className="space-y-24 py-6 animate-fade-in">
            {/* 1. HERO SECTION (THE HOOK) */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-950 p-8 md:p-12 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                {/* Left Side: Content */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center space-x-2 bg-teal-500/10 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 px-3.5 py-1.5 rounded-full border border-teal-500/20 text-xs font-black uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>Smart Automation Engine v2.4</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.1] text-slate-900 dark:text-white">
                    Maximize Operational Efficiency with{" "}
                    <span className="bg-gradient-to-r from-teal-500 via-emerald-400 to-indigo-500 bg-clip-text text-transparent">
                      Automation Insights
                    </span>
                  </h2>
                  
                  <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg font-medium leading-relaxed">
                    Incorporate robust robotic process automation & generative AI. Stop relying on stale, static spreadsheets. Query live performance live data, execute sandboxed calculations, and export standalone executive summaries.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button
                      onClick={() => setActiveTab("dashboard")}
                      className="flex items-center justify-center space-x-2 px-6 py-4 bg-gradient-to-tr from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white rounded-2xl text-sm font-black uppercase tracking-wider shadow-lg shadow-teal-500/20 hover:scale-102 transition-all duration-300 cursor-pointer"
                    >
                      <Zap className="w-4 h-4 animate-bounce" />
                      <span>Launch Systems Console</span>
                    </button>
                    <a
                      href="#quote-form"
                      className="flex items-center justify-center space-x-2 px-6 py-4 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 rounded-2xl text-sm font-black uppercase tracking-wider transition-all duration-300"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>Request Custom SLA Quote</span>
                    </a>
                  </div>

                  {/* Micro KPIs floating */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-10 border-t border-slate-200/30 dark:border-slate-800/30">
                    <div className="space-y-1">
                      <p className="text-2xl font-black text-teal-600 dark:text-teal-400">320%+</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Average Project ROI</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">15,000h</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Employee Hours Freed</p>
                    </div>
                    <div className="col-span-2 md:col-span-1 space-y-1">
                      <p className="text-2xl font-black text-purple-600 dark:text-purple-400">99.98%</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Orchestration Accuracy</p>
                    </div>
                  </div>
                </div>

                {/* Right Side: Showcase Video Loop */}
                <div className="lg:col-span-5 flex items-center justify-center">
                  <div className="relative w-full aspect-video md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden border border-slate-200/50 dark:border-slate-800/60 shadow-xl bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center">
                    <video
                      src="https://res.cloudinary.com/dhvled3nn/video/upload/v1782637695/kling_20260628_VIDEO_shot_1_2s__4356_0_rhqnj7.mp4"
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. SOCIAL PROOF / TRUST INDICATORS (THE CREDIBILITY) */}
            <div className="space-y-6 text-center">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Orchestrating Live Data for Trusted Enterprise Leaders
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                {[
                  { name: "Deloitte Operations", color: "hover:border-green-500 hover:text-green-500" },
                  { name: "PwC Digital", color: "hover:border-orange-500 hover:text-orange-500" },
                  { name: "McKinsey & Co", color: "hover:border-blue-500 hover:text-blue-500" },
                  { name: "Google Cloud", color: "hover:border-indigo-500 hover:text-indigo-500" },
                  { name: "UIPath Partner", color: "hover:border-teal-500 hover:text-teal-500" },
                  { name: "Blue Prism", color: "hover:border-cyan-500 hover:text-cyan-500" },
                ].map((logo, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/40 text-slate-400 font-extrabold text-xs tracking-wider uppercase transition-all duration-300 hover:bg-white dark:hover:bg-slate-900 cursor-pointer flex items-center justify-center shadow-inner hover:scale-105 ${logo.color}`}
                  >
                    <span>{logo.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2.5 INTERACTIVE ROI SIMULATOR & STRATEGIC SAVINGS PLANNER */}
            <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-xl space-y-8 animate-fade-in text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl -z-10" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -z-10" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800/40 pb-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/20 text-[10px] font-extrabold uppercase tracking-widest">
                    <span>⚡ Executive Tool</span>
                  </div>
                  <h3 className="text-2xl font-black tracking-tight">Interactive RPA ROI &amp; Savings Simulator</h3>
                  <p className="text-xs text-slate-400 max-w-xl">
                    Slide controls below to calculate your automated process trajectory, annual hours saved, and break-even intervals.
                  </p>
                </div>
                
                {/* Visual badge */}
                <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl flex items-center space-x-4 shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center font-black text-lg">
                    📊
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Projected 5-Yr Net Gain</p>
                    <p className="text-base font-black text-teal-400">
                      {(() => {
                        const annualSavedHours = simTasksPerWeek * simHoursPerTask * 52;
                        const annualPreCost = annualSavedHours * simHourlyWage;
                        const annualPostCost = simBotCount * 3000; // estimated runner cost
                        const annualNetSaved = Math.max(0, annualPreCost - annualPostCost);
                        const fiveYrNetGain = Math.max(0, (annualNetSaved * 5) - simImplementationCost);
                        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(fiveYrNetGain);
                      })()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Sliders Container */}
                <div className="lg:col-span-7 space-y-6 bg-slate-900/40 p-5 rounded-2xl border border-slate-800/40">
                  {/* Slider 1: Hourly Employee Rate */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <label className="font-bold text-slate-300">Average Manual Hourly Wage</label>
                      <span className="font-mono text-teal-400 font-extrabold">${simHourlyWage}/hr</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="150"
                      step="5"
                      value={simHourlyWage}
                      onChange={(e) => setSimHourlyWage(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>$15</span>
                      <span>$85</span>
                      <span>$150</span>
                    </div>
                  </div>

                  {/* Slider 2: Tasks per week */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <label className="font-bold text-slate-300">Manual Weekly Task Volume</label>
                      <span className="font-mono text-teal-400 font-extrabold">{simTasksPerWeek} tasks/wk</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="2000"
                      step="50"
                      value={simTasksPerWeek}
                      onChange={(e) => setSimTasksPerWeek(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>50</span>
                      <span>1,000</span>
                      <span>2,000</span>
                    </div>
                  </div>

                  {/* Slider 3: Average manual time per task */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <label className="font-bold text-slate-300">Average Manual Time per Task</label>
                      <span className="font-mono text-teal-400 font-extrabold">{(simHoursPerTask * 60).toFixed(0)} minutes</span>
                    </div>
                    <input
                      type="range"
                      min="0.05"
                      max="3.0"
                      step="0.05"
                      value={simHoursPerTask}
                      onChange={(e) => setSimHoursPerTask(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>3 mins</span>
                      <span>1.5 hrs</span>
                      <span>3.0 hrs</span>
                    </div>
                  </div>

                  {/* Slider 4: Implementation Capital */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <label className="font-bold text-slate-300">Estimated Bot Build Capital (CapEx)</label>
                      <span className="font-mono text-teal-400 font-extrabold">
                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(simImplementationCost)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="3000"
                      max="100000"
                      step="2500"
                      value={simImplementationCost}
                      onChange={(e) => setSimImplementationCost(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>$3,000</span>
                      <span>$50,000</span>
                      <span>$100,000</span>
                    </div>
                  </div>

                  {/* Slider 5: Bot runners */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <label className="font-bold text-slate-300">Simulated Active Runners / Bots</label>
                      <span className="font-mono text-teal-400 font-extrabold">{simBotCount} Runners</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="15"
                      step="1"
                      value={simBotCount}
                      onChange={(e) => setSimBotCount(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>1 Bot</span>
                      <span>8 Bots</span>
                      <span>15 Bots</span>
                    </div>
                  </div>
                </div>

                {/* Live Metrics Display Panel */}
                <div className="lg:col-span-5 space-y-5 flex flex-col justify-between h-full">
                  {(() => {
                    const annualSavedHours = simTasksPerWeek * simHoursPerTask * 52;
                    const annualPreCost = annualSavedHours * simHourlyWage;
                    const annualPostCost = simBotCount * 3000; // estimated runner cost
                    const annualNetSaved = Math.max(0, annualPreCost - annualPostCost);
                    const monthlySavings = annualNetSaved / 12;
                    const paybackMonths = monthlySavings > 0 ? (simImplementationCost / monthlySavings) : 99;
                    const roiPercent = simImplementationCost > 0 ? ((annualNetSaved - (simImplementationCost / 5)) / (simImplementationCost / 5)) * 100 : 0;

                    return (
                      <>
                        <div className="grid grid-cols-2 gap-4">
                          {/* Hours Saved */}
                          <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Annual Labor Saved</p>
                            <p className="text-xl font-black text-amber-400 tracking-tight mt-1">
                              {annualSavedHours.toLocaleString(undefined, { maximumFractionDigits: 0 })} hrs
                            </p>
                            <p className="text-[10px] text-slate-500 mt-1">Freeing {Math.max(1, Math.round(annualSavedHours / 1800))} Full-Time FTEs</p>
                          </div>

                          {/* Annual Savings */}
                          <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Net Annual Savings</p>
                            <p className="text-xl font-black text-emerald-400 tracking-tight mt-1">
                              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(annualNetSaved)}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-1">After bot maintenance</p>
                          </div>

                          {/* Payback period */}
                          <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Payback Duration</p>
                            <p className="text-xl font-black text-indigo-400 tracking-tight mt-1">
                              {paybackMonths > 24 ? "24+ Months" : paybackMonths <= 0 ? "Instant" : `${paybackMonths.toFixed(1)} months`}
                            </p>
                            {/* Payback dynamic progress line */}
                            <div className="h-1 w-full bg-slate-800 rounded-full mt-2 overflow-hidden">
                              <div
                                style={{ width: `${Math.min(100, Math.max(10, (1 - (Math.min(12, paybackMonths) / 12)) * 100))}%` }}
                                className="h-full bg-indigo-400 rounded-full"
                              />
                            </div>
                          </div>

                          {/* Yearly ROI */}
                          <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Strategic Year-1 ROI</p>
                            <p className="text-xl font-black text-teal-400 tracking-tight mt-1">
                              {roiPercent < 0 ? "0%" : `${Math.round(roiPercent)}%`}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-1">Amortized build CapEx</p>
                          </div>
                        </div>

                        {/* Advisor Dynamic Strategy insight */}
                        <div className="bg-gradient-to-r from-teal-950/40 to-indigo-950/40 p-5 rounded-2xl border border-indigo-900/30">
                          <p className="text-[10px] font-black uppercase text-teal-400 tracking-widest flex items-center gap-1.5 mb-1.5">
                            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                            Strategic Automation Advisory
                          </p>
                          <p className="text-xs text-slate-300 leading-relaxed font-medium">
                            {paybackMonths < 4 
                              ? "Outstanding target! Highly profitable automation candidate. Build these bots immediately to free up critical resources and achieve full payback in less than one quarter."
                              : paybackMonths < 9
                              ? "Excellent ROI metrics. This process should be standardized using pre-built API connectors. Combining Generative AI will yield even higher efficiency gains."
                              : "Moderate ROI. We advise cluster-deploying this workflow across multiple business lines to spread out capital expenditures and accelerate payback timelines."
                            }
                          </p>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* 3. FEATURES & BENEFITS (THE SOLUTION) */}
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  Cognitive Capabilities. Real-Time Live Data.
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                  Discover a unified intelligence platform engineered to audit, analyze, and optimize high-frequency process automations.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Feature 1 */}
                <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-900 space-y-4 hover:shadow-md transition-all duration-300 group">
                  <div className="p-3.5 bg-amber-500/10 text-amber-500 rounded-2xl w-fit">
                    <Clock className="w-6 h-6 animate-pulse" />
                  </div>
                  <h4 className="text-base font-black text-slate-900 dark:text-white">Live Operations Ingestion</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                    View active pipelines, live throughput metrics, and real-time transaction speeds as they process across international departments.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-900 space-y-4 hover:shadow-md transition-all duration-300 group">
                  <div className="p-3.5 bg-teal-500/10 text-teal-500 rounded-2xl w-fit">
                    <SlidersHorizontal className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
                  </div>
                  <h4 className="text-base font-black text-slate-900 dark:text-white">Granular Portfolio Filtering</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                    Drill down effortlessly by industry vertical, process deployment type, country, budget tier, AI-enablement, and implementation partner.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-900 space-y-4 hover:shadow-md transition-all duration-300 group">
                  <div className="p-3.5 bg-purple-500/10 text-purple-500 rounded-2xl w-fit">
                    <Code className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-black text-slate-900 dark:text-white">Integrated JavaScript Sandbox</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                    Run live calculations, filter datasets using inline JavaScript, and test custom process scenarios in a safe, sandboxed browser execution environment.
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-900 space-y-4 hover:shadow-md transition-all duration-300 group">
                  <div className="p-3.5 bg-indigo-500/10 text-indigo-500 rounded-2xl w-fit">
                    <Download className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
                  </div>
                  <h4 className="text-base font-black text-slate-900 dark:text-white">Executive Standalone HTML Exports</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                    Instantly bundle and download fully functional, self-contained HTML copies of the dashboard. Share offline-ready, beautiful reports with executive stakeholders.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. ABOUT THE AUTHOR / COMPANY (THE CONNECTION) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-indigo-500/20 rounded-3xl blur-2xl -z-10" />
                <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-900 space-y-6 shadow-sm text-center">
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-tr from-teal-400 to-indigo-600 flex items-center justify-center text-white text-3xl font-black shadow-md">
                    SJ
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-black text-slate-900 dark:text-white">Swaraj Jha</h4>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Solutions Architect & Director</p>
                  </div>
                  <div className="flex justify-center flex-wrap gap-1.5">
                    <span className="bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded-lg text-[10px] font-extrabold text-slate-600 dark:text-slate-400 border border-slate-200/40 dark:border-slate-800">
                      RPA Specialist
                    </span>
                    <span className="bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded-lg text-[10px] font-extrabold text-slate-600 dark:text-slate-400 border border-slate-200/40 dark:border-slate-800">
                      Cognitive Systems
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  Meet the Architects of Operational Intelligence
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                  "At Automation Insights, our vision is that robotic process automation and generative AI should be accessible, accountable, and transparent."
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                  Led by Swaraj Jha, our engineering and process intelligence group bridges the gap between fragmented old processes and smart automated systems. This platform represents our commitment to providing deep, actionable insight into enterprise performance metrics.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/80">
                    <p className="text-xl font-black text-slate-900 dark:text-white">500+</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Automation Audits</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/80">
                    <p className="text-xl font-black text-slate-900 dark:text-white">10+ Years</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise Advisory</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. SOCIAL PROOF (DETAILED) OR CASE STUDIES (THE EVIDENCE) */}
            {(() => {
              const caseStudies = [
                {
                  title: "Financial GenAI Ingestion Hub",
                  partner: "Global Capital Corp",
                  impact: "$12,400,000 Saved Annually",
                  roi: "310% ROI Realized",
                  desc: "Legacy invoice ingestion took 4 business days to clear. We deployed a cognitive document model combined with RPA queue injectors to ingest, extract, validate, and clear invoice pipelines.",
                  tech: "GenAI, Intelligent Document Parsing, SLA Live Data",
                  status: "Completed & Verified"
                },
                {
                  title: "Supply Chain Cargo Dispatch Hub",
                  partner: "EMEA Maritime Logistics",
                  impact: "Process Delay Reduced by 85%",
                  roi: "180% ROI Realized",
                  desc: "Dispatch systems struggled with real-time port live data queues, causing long detention times. Our live data system integrated container arrival webhooks directly into internal scheduling databases.",
                  tech: "Webhooks, API Dispatcher, Local Database Triggers",
                  status: "Active & Scaling"
                },
                {
                  title: "High-Velocity Talent Ingestion",
                  partner: "AeroTech Aerospace Group",
                  impact: "12,000 Hours Freed Per Year",
                  roi: "220% ROI Realized",
                  desc: "Automated candidate background verification checks across multiple government systems, reducing applicant processing latency from 3 business days to less than 2 minutes.",
                  tech: "RPA Web Scrapers, Security API Sandbox",
                  status: "Completed & Verified"
                }
              ];

              const currentCase = caseStudies[selectedCaseStudy];

              return (
                <div className="space-y-8">
                  <div className="text-center max-w-xl mx-auto space-y-3">
                    <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                      Quantifiable Enterprise Case Studies
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      Select a process audit below to review step-by-step live data, challenge summaries, and certified operational impacts.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    {/* Selector column */}
                    <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 lg:gap-3 shrink-0">
                      {caseStudies.map((cs, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedCaseStudy(index)}
                          className={`p-4 rounded-2xl border text-left transition-all duration-300 w-64 lg:w-full shrink-0 flex flex-col justify-between ${
                            selectedCaseStudy === index
                              ? "bg-teal-500 border-teal-500 text-white shadow-md shadow-teal-500/10"
                              : "bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 border-slate-200/60 dark:border-slate-800 text-slate-800 dark:text-slate-300"
                          }`}
                        >
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-1">
                              {cs.partner}
                            </p>
                            <h4 className="text-xs font-black line-clamp-1">{cs.title}</h4>
                          </div>
                          <p className="text-[10px] font-bold mt-3 opacity-90">{cs.roi}</p>
                        </button>
                      ))}
                    </div>

                    {/* Viewer column */}
                    <div className="lg:col-span-8 p-6 md:p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-900 flex flex-col justify-between shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-2xl -z-10" />
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-teal-600 dark:text-teal-400">
                              Verified Strategic Partner
                            </span>
                            <h4 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                              {currentCase.title}
                            </h4>
                          </div>
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                            {currentCase.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="p-4 rounded-2xl bg-teal-500/5 border border-teal-500/10">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Audited Impact</p>
                            <p className="text-lg font-black text-teal-600 dark:text-teal-400 mt-1">{currentCase.impact}</p>
                          </div>
                          <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Financial Premium</p>
                            <p className="text-lg font-black text-indigo-600 dark:text-indigo-400 mt-1">{currentCase.roi}</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Process Case Summary</p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                            {currentCase.desc}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                          <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 self-center uppercase tracking-widest">
                            Built With:
                          </span>
                          {currentCase.tech.split(", ").map((t, i) => (
                            <span key={i} className="bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded-lg text-[10px] font-extrabold text-slate-600 dark:text-slate-400 border border-slate-200/40 dark:border-slate-800">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* 6. PRICING OR SERVICES (THE OFFER) */}
            <div className="space-y-8">
              <div className="text-center max-w-xl mx-auto space-y-3">
                <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  Transparent Licensing Plans
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                  Start auditing and optimizing immediately. Choose the licensing tier built to accommodate your daily transaction velocity.
                </p>

                {/* Switch button */}
                <div className="inline-flex items-center p-1.5 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 mt-4">
                  <button
                    onClick={() => setBillingCycle("monthly")}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      billingCycle === "monthly"
                        ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"
                    }`}
                  >
                    Monthly Bill
                  </button>
                  <button
                    onClick={() => setBillingCycle("annual")}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 ${
                      billingCycle === "annual"
                        ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"
                    }`}
                  >
                    <span>Annual Bill</span>
                    <span className="bg-teal-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md animate-pulse">
                      Save 20%
                    </span>
                  </button>
                </div>
              </div>

              {/* Pricing Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
                {/* Plan 1 */}
                <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-900 flex flex-col justify-between shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <h4 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-wider">Developer Sandbox</h4>
                      <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">For script auditing & local live data</p>
                    </div>

                    <div className="flex items-baseline space-x-1">
                      <span className="text-4xl font-black text-slate-900 dark:text-white">$0</span>
                      <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">/ forever</span>
                    </div>

                    <ul className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Filter first 50 project rows</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Standard JS scripting sandbox</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Interactive KPI summary grids</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-slate-400">
                        <X className="w-4 h-4 text-slate-300 dark:text-slate-700 shrink-0" />
                        <span className="line-through">Download standalone HTML files</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setDemoSubmitted(true);
                      setTimeout(() => setDemoSubmitted(false), 3000);
                    }}
                    className="w-full mt-8 py-3 bg-slate-100 dark:bg-slate-950 hover:bg-slate-200 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Deploy Sandbox Env
                  </button>
                </div>

                {/* Plan 2 - Featured */}
                <div className="p-6 rounded-3xl border-2 border-teal-500 bg-white dark:bg-slate-900 flex flex-col justify-between shadow-md relative overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
                  <div className="absolute top-0 right-0 bg-teal-500 text-white text-[9px] font-black uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-sm">
                    Most Popular
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-1">
                      <h4 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-wider">Professional Suite</h4>
                      <p className="text-xs text-teal-600 dark:text-teal-400 font-bold uppercase tracking-wider">For scaling ops & departments</p>
                    </div>

                    <div className="flex items-baseline space-x-1">
                      <span className="text-4xl font-black text-slate-900 dark:text-white">
                        {billingCycle === "monthly" ? "$199" : "$159"}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">/ month</span>
                    </div>

                    <ul className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Unlimited explorer project rows</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Unlimited sandbox calculations</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Standard CSV file ingestion</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Download standalone HTML reports</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setDemoSubmitted(true);
                      setTimeout(() => setDemoSubmitted(false), 3000);
                    }}
                    className="w-full mt-8 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-teal-500/15 transition-all"
                  >
                    Select Professional Plan
                  </button>
                </div>

                {/* Plan 3 */}
                <div className="p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white dark:bg-slate-900 flex flex-col justify-between shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <h4 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-wider">Enterprise Stream</h4>
                      <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">For high frequency pipelines & systems</p>
                    </div>

                    <div className="flex items-baseline space-x-1">
                      <span className="text-4xl font-black text-slate-900 dark:text-white">
                        {billingCycle === "monthly" ? "$599" : "$479"}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">/ month</span>
                    </div>

                    <ul className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Dedicated high-frequency stream nodes</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Complete portfolio analytics engine</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Private customized CSV file schemas</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Priority 24/7 SLA Technical Support</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setDemoSubmitted(true);
                      setTimeout(() => setDemoSubmitted(false), 3000);
                    }}
                    className="w-full mt-8 py-3 bg-slate-900 dark:bg-slate-100 hover:bg-slate-850 dark:hover:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Request Enterprise Access
                  </button>
                </div>
              </div>

              {/* Toast for pricing triggers */}
              {demoSubmitted && (
                <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 border border-slate-800 dark:border-slate-200 animate-slide-up text-xs font-bold">
                  <CheckCircle className="w-4 h-4 text-teal-500 animate-bounce" />
                  <span>Deployment configuration initiated! Our architect will configure your environment.</span>
                </div>
              )}
            </div>

            {/* 7. THE FINAL CTA (THE CLOSE) */}
            <div id="quote-form" className="relative overflow-hidden rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 p-8 md:p-12 text-center text-white shadow-xl">
              <div className="absolute inset-0 bg-teal-500/5 blur-3xl rounded-full -z-10 animate-pulse" />
              <div className="max-w-2xl mx-auto space-y-8">
                <div className="space-y-3">
                  <h3 className="text-3xl font-black tracking-tight leading-tight">
                    Start Harnessing Operational Insights
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    Submit your enterprise contact coordinates below. Our solutions engineering team will deliver a customized SLA portfolio quote in less than 2 hours.
                  </p>
                </div>

                {contactSuccess ? (
                  <div className="p-6 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-center space-y-3 animate-fade-in max-w-md mx-auto">
                    <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto animate-bounce" />
                    <h4 className="text-sm font-black text-teal-300">Quote Request Received!</h4>
                    <p className="text-[11px] text-slate-300">
                      Thank you, <strong>{contactName}</strong>. A customized operational review portfolio has been dispatched to <strong>{contactEmail}</strong>.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (contactName && contactEmail) {
                        setContactSuccess(true);
                      }
                    }}
                    className="space-y-4 max-w-md mx-auto text-left"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Jane Doe"
                          className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-teal-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Business Email</label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="jane@company.com"
                          className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-teal-500"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Project Live Data Volume</label>
                      <textarea
                        rows={3}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Estimated RPA count, core database framework (Firebase vs Postgres), or general requirements..."
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-teal-500 resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-teal-500/15 transition-all duration-300"
                    >
                      Request SLA Pricing Matrix
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* 8. FOOTER (THE UTILITY) */}
            <footer className="border-t border-slate-200/40 dark:border-slate-800/80 pt-12 pb-6 text-slate-400 dark:text-slate-500 font-medium">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
                <div className="md:col-span-5 space-y-4">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl shadow-sm transition-all duration-300 hover:scale-105 flex items-center justify-center">
                      <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <linearGradient id="gearGradFooter" x1="0" y1="0" x2="100" y2="100">
                            <stop offset="0%" stopColor="#0d9488" />
                            <stop offset="100%" stopColor="#4f46e5" />
                          </linearGradient>
                          <linearGradient id="arrowGradFooter" x1="0" y1="100" x2="100" y2="0">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="60%" stopColor="#10b981" />
                            <stop offset="100%" stopColor="#f97316" />
                          </linearGradient>
                          <filter id="logoGlowFooter" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="2" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                          </filter>
                        </defs>

                        {/* Outer Gear Ring */}
                        <circle cx="50" cy="50" r="26" stroke="url(#gearGradFooter)" strokeWidth="3.5" strokeDasharray="3 3" className="opacity-30" />
                        <circle cx="50" cy="50" r="22" stroke="url(#gearGradFooter)" strokeWidth="4" fill="none" />

                        {/* Gear Teeth */}
                        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                          <rect
                            key={deg}
                            x="47.5"
                            y="21"
                            width="5"
                            height="7"
                            rx="1.5"
                            fill="url(#gearGradFooter)"
                            transform={`rotate(${deg}, 50, 50)`}
                          />
                        ))}

                        {/* Internal Constellation Network */}
                        <line x1="50" y1="50" x2="35" y2="35" stroke="url(#gearGradFooter)" strokeWidth="1" className="opacity-50" />
                        <line x1="50" y1="50" x2="65" y2="35" stroke="url(#gearGradFooter)" strokeWidth="1" className="opacity-50" />
                        <line x1="50" y1="50" x2="35" y2="65" stroke="url(#gearGradFooter)" strokeWidth="1" className="opacity-50" />
                        <line x1="50" y1="50" x2="65" y2="65" stroke="url(#gearGradFooter)" strokeWidth="1" className="opacity-50" />
                        <line x1="35" y1="35" x2="65" y2="35" stroke="url(#gearGradFooter)" strokeWidth="1" className="opacity-30" />
                        <line x1="35" y1="35" x2="35" y2="65" stroke="url(#gearGradFooter)" strokeWidth="1" className="opacity-30" />
                        <line x1="65" y1="35" x2="65" y2="65" stroke="url(#gearGradFooter)" strokeWidth="1" className="opacity-30" />
                        <line x1="35" y1="65" x2="65" y2="65" stroke="url(#gearGradFooter)" strokeWidth="1" className="opacity-30" />

                        {/* Central Glow Core */}
                        <circle cx="50" cy="50" r="4" fill="#ffffff" filter="url(#logoGlowFooter)" />
                        <circle cx="50" cy="50" r="2" fill="#22d3ee" />

                        {/* Constellation Nodes */}
                        <circle cx="35" cy="35" r="2" fill="#22d3ee" filter="url(#logoGlowFooter)" />
                        <circle cx="65" cy="35" r="2" fill="#f97316" filter="url(#logoGlowFooter)" />
                        <circle cx="35" cy="65" r="2" fill="#818cf8" filter="url(#logoGlowFooter)" />
                        <circle cx="65" cy="65" r="2" fill="#22d3ee" filter="url(#logoGlowFooter)" />

                        {/* Glowing Trending Up Arrow */}
                        <path
                          d="M 22 74 L 42 54 L 48 60 L 78 30"
                          stroke="url(#arrowGradFooter)"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          filter="url(#logoGlowFooter)"
                        />
                        {/* Arrow Head */}
                        <path
                          d="M 66 30 L 78 30 L 78 42"
                          fill="none"
                          stroke="url(#arrowGradFooter)"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          filter="url(#logoGlowFooter)"
                        />

                        {/* Sparkle/Accent Dots */}
                        <circle cx="42" cy="54" r="1" fill="#ffffff" />
                        <circle cx="48" cy="60" r="1" fill="#ffffff" />
                      </svg>
                    </div>
                    <span className="text-xs font-black tracking-tight text-slate-900 dark:text-white uppercase">
                      Automation Insights
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Connecting complex robotic process automation pipelines with beautiful cognitive live data. Audited by senior enterprise solutions architects.
                  </p>
                </div>

                <div className="md:col-span-3 space-y-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400">Interactive Console</p>
                  <ul className="space-y-1.5 text-xs">
                    <li>
                      <button onClick={() => setActiveTab("dashboard")} className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
                        Live Data Dashboard
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setActiveTab("table")} className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
                        Projects Data Table
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setActiveTab("analytics")} className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
                        Visual Graphics Hub
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setActiveTab("integrations")} className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
                        JavaScript Testing Sandbox
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="md:col-span-4 space-y-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400">Platform System Status</p>
                  <div className="flex items-center space-x-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[11px] text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wide">
                      Systems Fully Operational
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                    Continuous stream check passed 100% at {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200/20 dark:border-slate-800/30 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] gap-4">
                <p>© 2026 Automation Insights. All process metrics audited under SLA regulatory protocols.</p>
                <div className="flex space-x-4">
                  <a href="#" className="hover:underline">Privacy Policy</a>
                  <a href="#" className="hover:underline">Terms of Service</a>
                  <a href="#" className="hover:underline">SLA Matrix</a>
                </div>
              </div>
            </footer>
          </div>
        )}

        {/* ---------------------------------------------------------
            TAB 1: OVERVIEW DASHBOARD
            --------------------------------------------------------- */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            {/* Bento Grid KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Total Projects Card - Featuring Mini Donut Chart */}
              <motion.div whileHover={{ scale: 1.02, y: -5 }} transition={{ type: "spring", stiffness: 300 }} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-44 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Projects</p>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight">
                      {stats.totalProjects.toLocaleString()}
                    </h3>
                  </div>
                  
                  {/* SVG Mini Donut Chart */}
                  <div className="relative w-12 h-12 flex-shrink-0 mt-1">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" className="text-slate-100 dark:text-slate-950" strokeWidth="3.5" />
                      <circle
                        cx="18" cy="18" r="16" fill="none"
                        stroke="url(#completedGradient)"
                        strokeWidth="4"
                        strokeDasharray={`${stats.totalProjects > 0 ? (stats.completedCount / stats.totalProjects) * 100 : 0} 100`}
                      />
                      <circle
                        cx="18" cy="18" r="16" fill="none"
                        stroke="url(#activeGradient)"
                        strokeWidth="4"
                        strokeDasharray={`${stats.totalProjects > 0 ? (stats.activeCount / stats.totalProjects) * 100 : 0} 100`}
                        strokeDashoffset={`-${stats.totalProjects > 0 ? (stats.completedCount / stats.totalProjects) * 100 : 0}`}
                      />
                      <defs>
                        <linearGradient id="completedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="#059669" />
                        </linearGradient>
                        <linearGradient id="activeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="100%" stopColor="#2563eb" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Layers className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-3 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-emerald-500 mr-1.5" />{stats.completedCount} Done</span>
                  <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-cyan-400 mr-1.5" />{stats.activeCount} Active</span>
                </div>
              </motion.div>

              {/* Average ROI Card - Featuring Trend Arrow and AI Adoption Progress Bar */}
              <motion.div whileHover={{ scale: 1.02, y: -5 }} transition={{ type: "spring", stiffness: 300 }} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-44 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Average ROI</p>
                    <div className="flex items-baseline space-x-2 mt-1.5">
                      <h3 className="text-3xl font-black text-teal-600 dark:text-teal-400 tracking-tight">
                        {stats.avgROI}%
                      </h3>
                      <span className="inline-flex items-center text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-lg border border-emerald-500/10">
                        <TrendingUp className="w-3 h-3 mr-0.5" />
                        +14.2%
                      </span>
                    </div>
                  </div>
                  <div className="p-2.5 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-2xl">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] text-slate-400">
                    <span className="font-bold uppercase tracking-wider">AI Adoption Scope</span>
                    <span className="font-black text-teal-600 dark:text-teal-400">{stats.aiRate}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${stats.aiRate}%` }}
                      className="h-full bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Total Budget Card */}
              <motion.div whileHover={{ scale: 1.02, y: -5 }} transition={{ type: "spring", stiffness: 300 }} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-44 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Portfolio Budget</p>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight">
                      {formatCurrency(stats.totalBudget)}
                    </h3>
                  </div>
                  <div className="p-2.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-[11px] text-slate-400">
                  Avg Budget/Project: <strong className="text-slate-700 dark:text-slate-300">{formatCurrency(stats.totalProjects > 0 ? stats.totalBudget / stats.totalProjects : 0)}</strong>
                </div>
              </motion.div>

              {/* Annual Savings Card */}
              <motion.div whileHover={{ scale: 1.02, y: -5 }} transition={{ type: "spring", stiffness: 300 }} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col justify-between h-44 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Annual Savings Scope</p>
                    <h3 className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1.5 tracking-tight">
                      {formatCurrency(stats.totalSavings)}
                    </h3>
                  </div>
                  <div className="p-2.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl">
                    <PiggyBank className="w-5 h-5" />
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-[11px] text-slate-400">
                  Computed Net Benefit: <strong className="text-emerald-500">{formatCurrency(stats.netImpact)}</strong>
                </div>
              </motion.div>
            </div>

            {/* Main Visuals Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Primary Departments donut visual */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col justify-between h-[360px] transition-all hover:shadow-md duration-300">
                <div>
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4">
                    <Cpu className="w-4 h-4 text-teal-500" />
                    Primary Departments
                  </h3>
                  <div className="h-60 flex items-center justify-center relative">
                    <ChartComponent type="doughnut" data={chartConfigs.deptChartData} options={chartConfigs.deptChartOptions} />
                  </div>
                </div>
              </div>

              {/* Top Industries bar chart */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm lg:col-span-2 flex flex-col justify-between h-[360px] transition-all hover:shadow-md duration-300">
                <div>
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4">
                    <BarChart3 className="w-4 h-4 text-teal-500" />
                    Top Industries by Annual Savings
                  </h3>
                  <div className="h-60">
                    <ChartComponent type="bar" data={chartConfigs.indChartData} options={chartConfigs.indChartOptions} />
                  </div>
                </div>
              </div>
            </div>

            {/* Project Status Trend Analysis over Time */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col justify-between h-[400px] transition-all hover:shadow-md duration-300">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-teal-500" />
                      Project Lifecycle Evolution &amp; Trend Analysis
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Tracking the progress of active versus completed process automation implementations since 2018 (semi-annual checkpoints).
                    </p>
                  </div>
                  {/* Quick stats on the trend */}
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-cyan-500" />
                      <span>Active: {stats.activeCount}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span>Completed: {stats.completedCount}</span>
                    </div>
                  </div>
                </div>
                <div className="h-[280px]">
                  <ChartComponent type="line" data={chartConfigs.trendChartData} options={chartConfigs.trendChartOptions} />
                </div>
              </div>
            </div>

            {/* Secondary Operational Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex items-start space-x-4 transition-all hover:shadow-md duration-300">
                <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-2xl mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Labor Hours Saved</h4>
                  <p className="text-2xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight">
                    {formatHours(stats.totalHoursSaved)}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    Avg {(stats.totalProjects > 0 ? stats.totalHoursSaved / stats.totalProjects : 0).toLocaleString(undefined, { maximumFractionDigits: 0 })} hrs per automated system
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex items-start space-x-4 transition-all hover:shadow-md duration-300">
                <div className="p-3 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 rounded-2xl mt-0.5">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">AI Integration Index</h4>
                  <p className="text-2xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight">
                    {stats.aiRate}%
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    Incorporates generative & neural RPA frameworks
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex items-start space-x-4 transition-all hover:shadow-md duration-300">
                <div className="p-3 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-2xl mt-0.5">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Robots Deployed (RPA)</h4>
                  <p className="text-2xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight">
                    {stats.totalRobots.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    Avg {(stats.totalProjects > 0 ? stats.totalRobots / stats.totalProjects : 0).toFixed(1)} dynamic agents per automation sequence
                  </p>
                </div>
              </div>
            </div>

            {/* ---------------------------------------------------------
                REAL-TIME TELEMETRY STREAM & DIAGNOSTIC CENTER
                --------------------------------------------------------- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Side: Live Activity Terminal Stream */}
              <div className="lg:col-span-7 bg-slate-950 text-slate-200 rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between h-[420px] relative overflow-hidden font-mono">
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl -z-10" />
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-4 flex-shrink-0">
                  <div className="flex items-center space-x-2.5">
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400">Live Systems Activity Stream</h4>
                      <p className="text-[9px] text-slate-500">Autonomous Live Data Firehose • Active</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-1 rounded-md text-emerald-400 font-bold">
                      {(stats.totalRobots + telemetryLogs.length).toLocaleString()} Agents online
                    </span>
                  </div>
                </div>

                {/* Logs Feed Container */}
                <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 no-scrollbar text-[11px] leading-relaxed select-text">
                  {telemetryLogs.map((log) => (
                    <div 
                      key={log.id} 
                      onClick={() => {
                        if (isGlobalPaused) setSelectedInspectorItem({ type: 'Live Update Log', data: log });
                      }}
                      className={`p-2.5 rounded-xl transition-all flex items-start justify-between gap-3 animate-fade-in ${
                        isGlobalPaused 
                          ? 'bg-amber-950/40 border border-amber-900/50 hover:border-amber-500 cursor-crosshair shadow-sm hover:shadow-amber-500/10' 
                          : 'bg-slate-900/40 border border-slate-900 hover:border-slate-800'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="text-slate-500 shrink-0 text-[10px] pt-0.5">[{log.time}]</span>
                        <div className="space-y-0.5">
                          <span className="text-indigo-400 font-bold text-xs">{log.bot}</span>
                          <p className="text-slate-300 font-medium">{log.action}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0 flex flex-col items-end gap-1">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-black tracking-wider uppercase ${
                          log.status === "SUCCESS" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                        }`}>
                          {log.status}
                        </span>
                        <span className="text-[10px] text-teal-400 font-extrabold">{log.saving}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Terminal Footer */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 flex-shrink-0">
                  <span>Stream Source: WebSocket Gateway (Port 3000)</span>
                  <span className="animate-pulse text-emerald-400">● Live Connection Established</span>
                </div>
              </div>

              {/* Right Side: Process System Checks & SLA Analyzer */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col justify-between h-[420px] transition-all hover:shadow-md duration-300">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl">
                      <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Cognitive System Checks</h4>
                      <h3 className="text-base font-black text-slate-900 dark:text-white mt-0.5">Automated System Health &amp; SLA</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    Trigger an immediate, non-intrusive system check scan of your active RPA portfolios to compute error distributions, SLA breaches, and workflow latency indexes.
                  </p>

                  {/* System Check Action Block */}
                  {!isDiagnosticRunning && !diagnosticReport && (
                    <div className="p-6 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center space-y-4 bg-slate-50/30 dark:bg-slate-950/20">
                      <p className="text-xs font-semibold text-slate-400">Ready to audit {allProjects.length} active process flows.</p>
                      <button
                        onClick={() => {
                          setIsDiagnosticRunning(true);
                          setDiagnosticProgress(0);
                          const interval = setInterval(() => {
                            setDiagnosticProgress(prev => {
                              if (prev >= 100) {
                                clearInterval(interval);
                                setIsDiagnosticRunning(false);
                                // Generate system check results
                                const errRateAvg = allProjects.reduce((sum, p) => sum + (p.errorRate || 0), 0) / (allProjects.length || 1);
                                const healthScore = Math.max(75, Math.round(100 - (errRateAvg * 1.5)));
                                setDiagnosticReport({
                                  score: healthScore,
                                  scannedCount: allProjects.length,
                                  criticalBugs: allProjects.filter(p => (p.errorRate || 0) > 8).length,
                                  resolvedRate: "98.4%",
                                  time: new Date().toLocaleTimeString()
                                });
                                return 100;
                              }
                              return prev + 10;
                            });
                          }, 200);
                        }}
                        className="px-6 py-3 bg-gradient-to-tr from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-teal-500/10 cursor-pointer"
                      >
                        Trigger Real-Time System Check Audit
                      </button>
                    </div>
                  )}

                  {isDiagnosticRunning && (
                    <div className="p-8 border border-slate-200 dark:border-slate-800 rounded-2xl text-center space-y-5 bg-slate-50/50 dark:bg-slate-950/20 animate-pulse">
                      <div className="w-10 h-10 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin mx-auto" />
                      <div className="space-y-2">
                        <p className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-widest">Scanning Automation Portfolios...</p>
                        <p className="text-[10px] text-slate-400 font-mono">Compiling metrics, logs &amp; SLA targets ({diagnosticProgress}%)</p>
                      </div>
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div style={{ width: `${diagnosticProgress}%` }} className="h-full bg-gradient-to-r from-teal-500 to-indigo-600 rounded-full" />
                      </div>
                    </div>
                  )}

                  {/* System Check Results Report */}
                  {!isDiagnosticRunning && diagnosticReport && (
                    <div className="p-4 border border-slate-200/60 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-950/30 space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/80 pb-3">
                        <div>
                          <p className="text-[10px] font-black uppercase text-teal-500 tracking-wider">Audit Results Certified</p>
                          <p className="text-[9px] text-slate-400 font-mono">Scan complete at {diagnosticReport.time}</p>
                        </div>
                        <div className="text-right">
                          <span className={`text-xl font-black ${diagnosticReport.score >= 90 ? "text-emerald-500" : "text-amber-500"}`}>
                            {diagnosticReport.score}%
                          </span>
                          <p className="text-[9px] text-slate-400 font-bold uppercase">Health Index</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                        <div className="bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
                          <p className="font-extrabold text-slate-800 dark:text-slate-200">{diagnosticReport.scannedCount}</p>
                          <p className="text-[8px] text-slate-400 uppercase font-bold">Bots Verified</p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
                          <p className="font-extrabold text-rose-500">{diagnosticReport.criticalBugs}</p>
                          <p className="text-[8px] text-slate-400 uppercase font-bold">SLA Risks</p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
                          <p className="font-extrabold text-teal-400">{diagnosticReport.resolvedRate}</p>
                          <p className="text-[8px] text-slate-400 uppercase font-bold">Accuracy Index</p>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                        <strong>Advisor Recommendation:</strong> {diagnosticReport.criticalBugs > 0 
                          ? `Ensure EMEA region load-balancer is optimized. Investigate ${diagnosticReport.criticalBugs} high-latency processes inside ERP pipelines immediately.`
                          : "Outstanding system health! Your cognitive runners are operating under perfect SLA compliance. Continue regular firehose logging."
                        }
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => {
                      setDiagnosticReport(null);
                      setDiagnosticProgress(0);
                    }}
                    className="flex-1 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400 font-bold text-[10px] uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                  >
                    Reset Diagnosis
                  </button>
                  <button
                    onClick={() => {
                      alert("System Check report summary has been printed to the system console. In a production environment, this triggers a certified SLA PDF export.");
                    }}
                    className="flex-1 py-2.5 bg-slate-900 dark:bg-slate-950 hover:bg-slate-800 dark:hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-teal-400 font-bold text-[10px] uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Export SLA Report</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------
            TAB 2: DATA TABLE EXPLORER
            --------------------------------------------------------- */}
        {activeTab === "table" && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-xs gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-medium text-slate-500 dark:text-slate-400">
                    Showing <strong>{Math.min((currentPage - 1) * pageSize + 1, filteredProjects.length)}</strong> to{" "}
                    <strong>{Math.min(currentPage * pageSize, filteredProjects.length)}</strong> of{" "}
                    <strong>{filteredProjects.length.toLocaleString()}</strong> entries
                  </span>

                  {/* Actions Row */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleExportCSV}
                      className="px-2.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm shadow-teal-500/10 cursor-pointer"
                      title="Export currently filtered projects to CSV file"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV</span>
                    </button>
                    
                    <button
                      disabled={comparisonProjectIds.length < 2}
                      onClick={() => setShowComparisonModal(true)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                        comparisonProjectIds.length >= 2
                          ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-500/10 cursor-pointer"
                          : "bg-slate-200/50 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed"
                      }`}
                      title="Compare up to 3 selected projects side-by-side"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>Compare ({comparisonProjectIds.length}/3)</span>
                    </button>
                    {comparisonProjectIds.length > 0 && (
                      <button
                        onClick={() => setComparisonProjectIds([])}
                        className="text-[11px] font-extrabold text-red-500 hover:text-red-600 px-1 py-1"
                      >
                        Clear Selection
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-slate-500 dark:text-slate-400">Show:</span>
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(parseInt(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5 text-slate-800 dark:text-white outline-none"
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </select>
                </div>
              </div>

              {/* Table wrapper */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <th className="p-4 w-12 text-center text-[10px] text-slate-400 select-none">Select</th>
                      <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => triggerSort("project_id")}>
                        <div className="flex items-center space-x-1">
                          <span>ID</span> {renderSortIndicator("project_id")}
                        </div>
                      </th>
                      <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 w-1/4" onClick={() => triggerSort("project_name")}>
                        <div className="flex items-center space-x-1">
                          <span>Project Name</span> {renderSortIndicator("project_name")}
                        </div>
                      </th>
                      <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => triggerSort("department")}>
                        <div className="flex items-center space-x-1">
                          <span>Department</span> {renderSortIndicator("department")}
                        </div>
                      </th>
                      <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => triggerSort("budget_usd")}>
                        <div className="flex items-center space-x-1">
                          <span>Budget</span> {renderSortIndicator("budget_usd")}
                        </div>
                      </th>
                      <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => triggerSort("annual_savings_usd")}>
                        <div className="flex items-center space-x-1">
                          <span>Savings</span> {renderSortIndicator("annual_savings_usd")}
                        </div>
                      </th>
                      <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => triggerSort("roi_percent")}>
                        <div className="flex items-center space-x-1">
                          <span>ROI</span> {renderSortIndicator("roi_percent")}
                        </div>
                      </th>
                      <th className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => triggerSort("project_status")}>
                        <div className="flex items-center space-x-1">
                          <span>Status</span> {renderSortIndicator("project_status")}
                        </div>
                      </th>
                      <th className="p-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-800">
                    {paginatedProjects.map((p) => {
                      let badgeColor = "";
                      if (p.project_status === "Completed") {
                        badgeColor = "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300";
                      } else if (p.project_status === "Active") {
                        badgeColor = "bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300";
                      } else if (p.project_status === "On Hold") {
                        badgeColor = "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300";
                      } else {
                        badgeColor = "bg-slate-100 text-slate-800 dark:bg-slate-850/40 dark:text-slate-300";
                      }

                      return (
                        <tr
                          key={p.project_id}
                          onClick={() => {
                            if (isGlobalPaused) {
                              setSelectedInspectorItem({ type: 'Project Record', data: p });
                            } else {
                              setSelectedProject(p);
                            }
                          }}
                          className={`transition-colors border-b border-slate-100 dark:border-slate-800/80 ${isGlobalPaused ? 'cursor-crosshair hover:bg-amber-50 dark:hover:bg-amber-900/20' : 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                        >
                          <td className="p-4 text-center" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="checkbox"
                              checked={comparisonProjectIds.includes(p.project_id)}
                              disabled={!comparisonProjectIds.includes(p.project_id) && comparisonProjectIds.length >= 3}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  if (comparisonProjectIds.length < 3) {
                                    setComparisonProjectIds([...comparisonProjectIds, p.project_id]);
                                  }
                                } else {
                                  setComparisonProjectIds(comparisonProjectIds.filter(id => id !== p.project_id));
                                }
                              }}
                              className="w-4 h-4 rounded text-teal-600 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus:ring-teal-500 cursor-pointer"
                            />
                          </td>
                          <td className="p-4 font-mono font-bold text-xs text-slate-500 dark:text-slate-400">{p.project_id}</td>
                          <td className="p-4 font-semibold text-slate-900 dark:text-white truncate max-w-xs">{p.project_name}</td>
                          <td className="p-4 text-slate-600 dark:text-slate-300">{p.department || "-"}</td>
                          <td className="p-4 font-medium text-slate-800 dark:text-slate-200">${p.budget_usd.toLocaleString()}</td>
                          <td className="p-4 font-medium text-slate-800 dark:text-slate-200">${p.annual_savings_usd.toLocaleString()}</td>
                          <td className="p-4 font-bold text-teal-600 dark:text-teal-400">{p.roi_percent}%</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 text-[11px] font-semibold rounded-full ${badgeColor}`}>
                              {p.project_status}
                            </span>
                          </td>
                          <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => setSelectedProject(p)}
                              className="p-1 text-slate-400 hover:text-teal-500 rounded-lg bg-slate-100 dark:bg-slate-800/50 hover:bg-teal-500/10 transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Table Empty State */}
              {filteredProjects.length === 0 && (
                <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500 dark:text-slate-400">
                  <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400 mb-4">
                    <DatabaseBackupIcon className="w-8 h-8" />
                  </div>
                  <p className="font-bold text-base">No Matching Projects Found</p>
                  <p className="text-xs text-slate-400 mt-1">Try resetting or loosening your search query or filters.</p>
                </div>
              )}

              {/* Table Footer / Pagination Controls */}
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className={`px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                      currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    Prev
                  </button>

                  {/* Range indicators */}
                  {Array.from({ length: Math.min(3, totalPages) }, (_, idx) => {
                    let pageNum = currentPage;
                    if (currentPage === 1) pageNum = 1 + idx;
                    else if (currentPage === totalPages) pageNum = Math.max(1, totalPages - 2 + idx);
                    else pageNum = currentPage - 1 + idx;

                    if (pageNum > totalPages) return null;

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                          pageNum === currentPage
                            ? "bg-teal-500 border-teal-500 text-white"
                            : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className={`px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                      currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------
            TAB 3: COMPREHENSIVE VISUAL ANALYTICS
            --------------------------------------------------------- */}
        {activeTab === "analytics" && (
          <div className="space-y-6">
            {/* AI Smart Issues Feed */}
            <div className="bg-gradient-to-r from-teal-500/10 to-indigo-500/10 dark:from-teal-900/20 dark:to-indigo-900/20 p-6 rounded-2xl border border-teal-500/20 backdrop-blur-md shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 bg-gradient-to-b from-teal-400 to-indigo-500 h-full"></div>
              <div className="flex items-center gap-2 mb-3">
                <BrainCircuit className="w-5 h-5 text-indigo-500 animate-pulse" />
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  AI Smart Issues
                </h3>
                <span className="ml-auto text-[10px] bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300 px-2 py-0.5 rounded-md font-medium flex items-center gap-1">
                  <Activity className="w-3 h-3" /> Live Feed
                </span>
              </div>
              <div className="space-y-3">
                {stats.avgROI > 100 && (
                  <div className="bg-white/60 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700/50 flex items-start gap-3">
                    <TrendingUp className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">Portfolio Overperformance Detected</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">The current portfolio is yielding an average ROI of <strong className="text-emerald-500">{stats.avgROI}%</strong>, which is {(stats.avgROI - 100).toFixed(1)}% above the baseline target.</p>
                    </div>
                  </div>
                )}
                {stats.activeCount > stats.completedCount && (
                  <div className="bg-white/60 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700/50 flex items-start gap-3">
                    <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">Pipeline Bottleneck Warning</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">There are currently <strong className="text-amber-500">{stats.activeCount} active projects</strong> compared to {stats.completedCount} completed. Consider halting new ingests.</p>
                    </div>
                  </div>
                )}
                {heatmapData.depts.length > 0 && heatmapData.inds.length > 0 && (
                  <div className="bg-white/60 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700/50 flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">High-Value Cluster Identified</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Analysis shows top potential savings within <strong className="text-indigo-400">Finance & Customer Onboarding</strong> clusters in the <strong className="text-indigo-400">Banking</strong> sector.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            {/* Grid 1: Country ROI & Department Financials */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-teal-500" />
                    Average ROI (%) by Country
                  </h3>
                  <span className="text-xs bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300 px-2 py-0.5 rounded-md font-medium">
                    Geographic Efficiency
                  </span>
                </div>
                <div className="h-72">
                  <ChartComponent type="bar" data={chartConfigs.countryChartData} options={chartConfigs.countryChartOptions} />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-teal-500" />
                    Financial Scale by Department
                  </h3>
                  <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 px-2 py-0.5 rounded-md font-medium">
                    Budget vs Savings
                  </span>
                </div>
                <div className="h-72">
                  <ChartComponent type="bar" data={chartConfigs.financeChartData} options={chartConfigs.financeChartOptions} />
                </div>
              </div>
            </div>

            {/* Grid 2: Mini breakdowns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-teal-500" />
                    Project Status Rate
                  </h3>
                  <div className="h-60 flex items-center justify-center">
                    <ChartComponent type="pie" data={chartConfigs.statusChartData} options={chartConfigs.deptChartOptions} />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                    <Zap className="w-4 h-4 text-teal-500" />
                    AI Integration ROI Premium
                  </h3>
                  <div className="h-60 flex items-center justify-center">
                    <ChartComponent type="bar" data={chartConfigs.aiChartData} options={chartConfigs.indChartOptions} />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                    <Cloud className="w-4 h-4 text-teal-500" />
                    Deployment Model Split
                  </h3>
                  <div className="h-60 flex items-center justify-center">
                    <ChartComponent type="doughnut" data={chartConfigs.cloudChartData} options={chartConfigs.deptChartOptions} />
                  </div>
                </div>
              </div>
            </div>

            {/* Heatmap Row */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-4 h-4 text-teal-500" />
                    ROI Distribution Heatmap (Department &times; Industry)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Matrix analysis mapping average return-on-investment across corporate sectors to isolate high-yield automation opportunities.
                  </p>
                </div>
                {/* Heatmap Legend */}
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>Low ROI</span>
                  <div className="flex h-3 w-24 rounded overflow-hidden border border-slate-200 dark:border-slate-800">
                    <div className="flex-1 bg-teal-500/10" />
                    <div className="flex-1 bg-teal-500/30" />
                    <div className="flex-1 bg-teal-500/60" />
                    <div className="flex-1 bg-teal-500/90" />
                  </div>
                  <span>High ROI</span>
                </div>
              </div>

              {/* Grid Layout for Heatmap */}
              <div className="overflow-x-auto">
                <div className="min-w-[800px] p-1">
                  <div className="grid grid-cols-12 gap-1.5 text-center text-[11px] font-bold">
                    {/* Top left corner label */}
                    <div className="col-span-2 text-left text-slate-400 p-2 uppercase tracking-wider self-end font-mono">
                      Dept \ Industry
                    </div>
                    {/* Industry Headers */}
                    {heatmapData.inds.map((ind, i) => (
                      <div key={i} className="col-span-2 text-slate-500 dark:text-slate-400 p-2 truncate font-bold text-[10px] uppercase tracking-wider" title={ind}>
                        {ind}
                      </div>
                    ))}
                  </div>

                  {/* Heatmap Cells */}
                  <div className="space-y-1.5 mt-2">
                    {heatmapData.depts.map((dept, dIdx) => (
                      <div key={dIdx} className="grid grid-cols-12 gap-1.5 items-stretch">
                        {/* Row Header (Department) */}
                        <div className="col-span-2 bg-slate-50/50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800/40 text-left font-bold text-slate-700 dark:text-slate-300 truncate text-[11px] flex items-center" title={dept}>
                          {dept}
                        </div>

                        {/* Intersection Cells */}
                        {heatmapData.inds.map((ind, iIdx) => {
                          const key = `${dept}||${ind}`;
                          const cell = heatmapData.matrix[key];
                          const hasData = cell && cell.count > 0;
                          
                          // Color calculation
                          let style = {};
                          if (hasData) {
                            const pct = heatmapData.maxRoi > heatmapData.minRoi 
                              ? (cell.avgROI - heatmapData.minRoi) / (heatmapData.maxRoi - heatmapData.minRoi) 
                              : 0.5;
                            const isHighContrast = pct > 0.45;
                            style = {
                              backgroundColor: `rgba(20, 184, 166, ${Math.max(0.12, Math.min(0.95, 0.12 + pct * 0.83))})`,
                              color: isHighContrast ? '#ffffff' : 'inherit'
                            };
                          }

                          return (
                            <div
                              key={iIdx}
                              className={`col-span-2 p-3 rounded-xl border flex flex-col items-center justify-center transition-all hover:scale-[1.03] duration-200 text-center relative ${
                                hasData 
                                  ? 'border-transparent text-slate-800 dark:text-slate-100 shadow-sm' 
                                  : 'border-slate-100 dark:border-slate-800/40 bg-slate-50/20 dark:bg-slate-900/10 text-slate-300 dark:text-slate-700'
                              }`}
                              style={style}
                              title={`${dept} & ${ind}: ${hasData ? `${cell.avgROI}% Avg ROI (${cell.count} Projects)` : 'No projects'}`}
                            >
                              {hasData ? (
                                <>
                                  <span className="font-extrabold text-[12px]">{cell.avgROI}%</span>
                                  <span className="text-[9px] font-semibold opacity-80 mt-0.5">{cell.count} {cell.count === 1 ? 'proj' : 'projs'}</span>
                                </>
                              ) : (
                                <span className="font-mono text-xs opacity-40">-</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------
            INTEGRATIONS & TELEMETRY CONTROL PANEL
            --------------------------------------------------------- */}
        {activeTab === "integrations" && (
          <div className="space-y-6 animate-fade-in">
            {/* Top Cards: System Status & Core Features */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-6 shadow-md border border-slate-700/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isStreaming ? "bg-green-400" : "bg-slate-400"}`}></span>
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isStreaming ? "bg-green-500" : "bg-slate-500"}`}></span>
                  </span>
                  <p className="text-xs font-bold uppercase tracking-widest text-teal-400">
                    {isStreaming ? "Live Firehose Streaming" : "Interactive Integrations Sandbox"}
                  </p>
                </div>
                <h2 className="text-2xl font-black tracking-tight">System Data Flow & Customization</h2>
                <p className="text-xs text-slate-300 max-w-2xl">
                  Connect live operational metrics streams, ingest external automation portfolios, audit custom scripts in JS sandboxes, or export customized offline dashboard templates.
                </p>
              </div>

              <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-2xl">
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Dataset Scope</p>
                  <p className="text-lg font-black text-teal-400">{allProjects.length} Projects</p>
                </div>
                <div className="h-8 w-[1px] bg-white/10" />
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Stream State</p>
                  <p className={`text-sm font-bold uppercase ${isStreaming ? "text-green-400 animate-pulse" : "text-slate-400"}`}>
                    {isStreaming ? "Active" : "Paused"}
                  </p>
                </div>
              </div>
            </div>

            {/* Sub-tab Selection */}
            <div className="flex flex-wrap border-b border-slate-200 dark:border-slate-800 gap-2">
              <button
                onClick={() => setIntegrationSubTab("stream")}
                className={`px-5 py-2.5 font-bold text-xs uppercase tracking-wider border-b-2 flex items-center space-x-2 transition-all ${
                  integrationSubTab === "stream"
                    ? "border-teal-500 text-teal-600 dark:text-teal-400"
                    : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Live System Updates</span>
              </button>
              <button
                onClick={() => setIntegrationSubTab("csv")}
                className={`px-5 py-2.5 font-bold text-xs uppercase tracking-wider border-b-2 flex items-center space-x-2 transition-all ${
                  integrationSubTab === "csv"
                    ? "border-teal-500 text-teal-600 dark:text-teal-400"
                    : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>CSV Ingestion Engine</span>
              </button>
              <button
                onClick={() => setIntegrationSubTab("js")}
                className={`px-5 py-2.5 font-bold text-xs uppercase tracking-wider border-b-2 flex items-center space-x-2 transition-all ${
                  integrationSubTab === "js"
                    ? "border-teal-500 text-teal-600 dark:text-teal-400"
                    : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>JS Script Sandbox</span>
              </button>
              <button
                onClick={() => setIntegrationSubTab("html")}
                className={`px-5 py-2.5 font-bold text-xs uppercase tracking-wider border-b-2 flex items-center space-x-2 transition-all ${
                  integrationSubTab === "html"
                    ? "border-teal-500 text-teal-600 dark:text-teal-400"
                    : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>HTML Exporter & Template</span>
              </button>
            </div>

            {/* Render Subtab Contents */}
            {integrationSubTab === "stream" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Stream controls card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5 lg:col-span-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <Clock className="w-4 h-4 text-teal-500" />
                    Live Update Controls
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Toggle the live streaming live data flow. The stream will dynamically update metrics for active projects (such as Budgets, Savings, and Robots) using the official background execution live data stream.
                  </p>

                  <div className="bg-slate-50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-500">Status:</span>
                      <span className={`font-bold ${isStreaming ? "text-green-500" : "text-slate-400"}`}>
                        {isStreaming ? "● CONNECTED" : "○ PAUSED / DISCONNECTED"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-500">Updates Count:</span>
                      <span className="font-mono font-bold text-slate-800 dark:text-white">{streamTicks} ticks</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsStreaming(!isStreaming)}
                    className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 transition-all ${
                      isStreaming
                        ? "bg-amber-500 hover:bg-amber-600 text-white"
                        : "bg-teal-600 hover:bg-teal-700 text-white shadow-md hover:shadow-teal-600/20"
                    }`}
                  >
                    <Play className={`w-4 h-4 ${isStreaming ? "animate-spin" : ""}`} />
                    <span>{isStreaming ? "Pause Live System Updates" : "Connect Live System Updates"}</span>
                  </button>
                </div>

                {/* Right Scrolling log console card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm lg:col-span-2 flex flex-col h-[320px]">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Code className="w-4 h-4 text-teal-500" />
                      Live Activity Logs
                    </h3>
                    <button
                      onClick={() => setStreamLogs([])}
                      className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
                    >
                      Clear Logs
                    </button>
                  </div>

                  <div className="bg-slate-950 text-slate-300 font-mono text-xs p-4 rounded-2xl overflow-y-auto flex-1 space-y-1.5 border border-slate-800/80 shadow-inner">
                    {streamLogs.length === 0 ? (
                      <p className="text-slate-500 italic">No logs generated. Connect the live data flow above to trigger real-time updates...</p>
                    ) : (
                      streamLogs.map((log, idx) => (
                        <p key={idx} className={idx === 0 ? "text-green-400 font-semibold" : "text-slate-400"}>
                          {log}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {integrationSubTab === "csv" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Drag & Drop Upload Zone */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <Upload className="w-4 h-4 text-teal-500" />
                    CSV File Drag-and-Drop Importer
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Import custom automation projects CSV spreadsheets. Uploaded files must match the baseline header parameters (project_id, budget_usd, etc.) for accurate data matching.
                  </p>

                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          if (event.target?.result) {
                            handleCSVUpload(event.target.result as string);
                          }
                        };
                        reader.readAsText(file);
                      }
                    }}
                    className="border-2 border-dashed border-slate-300 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-500 rounded-3xl p-10 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-900/30 group relative"
                  >
                    <input
                      type="file"
                      accept=".csv"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            if (event.target?.result) {
                              handleCSVUpload(event.target.result as string);
                            }
                          };
                          reader.readAsText(file);
                        }
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center space-y-3">
                      <div className="p-3 bg-teal-500/10 text-teal-600 rounded-full group-hover:scale-110 transition-transform">
                        <Upload className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Drag & Drop CSV Spreadsheet here, or <span className="text-teal-500">browse local files</span>
                      </p>
                      <p className="text-[10px] text-slate-400">Supports standard UTF-8 Comma-Separated Values (.csv) formats</p>
                    </div>
                  </div>

                  {/* Upload Success or Error Message Display */}
                  {csvUploadError && (
                    <div className="p-3 bg-red-100 text-red-800 dark:bg-red-950/30 dark:text-red-300 rounded-xl text-xs font-semibold flex items-center space-x-2">
                      <span className="h-1.5 w-1.5 bg-red-500 rounded-full" />
                      <span>{csvUploadError}</span>
                    </div>
                  )}

                  {csvSuccessMessage && (
                    <div className="p-3 bg-green-100 text-green-800 dark:bg-green-950/30 dark:text-green-300 rounded-xl text-xs font-semibold flex items-center space-x-2">
                      <span className="h-1.5 w-1.5 bg-green-500 rounded-full" />
                      <span>{csvSuccessMessage}</span>
                    </div>
                  )}

                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        if (uploadedCsvText) {
                          setCsvString(uploadedCsvText);
                          setAllProjects(parseCSV(uploadedCsvText));
                          setCsvSuccessMessage("Imported CSV loaded as active dataset! Dashboard updated successfully.");
                        }
                      }}
                      disabled={!uploadedCsvText}
                      className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-teal-600/15"
                    >
                      Apply Imported CSV
                    </button>
                    <button
                      onClick={() => {
                        setCsvString(initialCsvString);
                        setAllProjects(initialProjects);
                        setUploadedCsvText("");
                        setParsedCsvPreview([]);
                        setCsvSuccessMessage("Dashboard restored to baseline 510 projects dataset.");
                      }}
                      className="py-2.5 px-4 bg-slate-200 hover:bg-slate-300 dark:bg-slate-850 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold text-slate-800 dark:text-white transition-colors"
                    >
                      Reset to Baseline
                    </button>
                  </div>
                </div>

                {/* CSV Parser Output preview */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Table className="w-4 h-4 text-teal-500" />
                      Data Upload Preview
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                      A visual snapshot of the first 5 records validated from your CSV. Inspect the parsed schema values before loading them permanently into the live metrics visualization grid.
                    </p>

                    {parsedCsvPreview.length === 0 ? (
                      <div className="h-44 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-center bg-slate-50/50 dark:bg-slate-900/30 text-xs italic text-slate-400">
                        Upload or drag a CSV file to inspect preview records...
                      </div>
                    ) : (
                      <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                        <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
                          <thead>
                            <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
                              <th className="p-3">ID</th>
                              <th className="p-3">Project Name</th>
                              <th className="p-3">Dept</th>
                              <th className="p-3">Budget</th>
                              <th className="p-3">ROI</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {parsedCsvPreview.map((p, idx) => (
                              <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-850/30">
                                <td className="p-3 font-mono font-bold text-[10px] text-slate-400">{p.project_id}</td>
                                <td className="p-3 font-semibold truncate max-w-[120px]">{p.project_name}</td>
                                <td className="p-3">{p.department}</td>
                                <td className="p-3 font-medium">${p.budget_usd?.toLocaleString()}</td>
                                <td className="p-3 font-bold text-teal-600 dark:text-teal-400">{p.roi_percent}%</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {integrationSubTab === "js" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Editor textarea and run actions */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Code className="w-4 h-4 text-teal-500" />
                      High-Performance Script Sandbox
                    </h3>
                    <span className="text-[10px] font-bold uppercase text-teal-600 bg-teal-50 dark:bg-teal-950/40 dark:text-teal-400 px-2 py-0.5 rounded-md">
                      JavaScript Context
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Write custom scripts to analyze or manipulate active dataset models. The execute loop exposes a read-only <code className="font-mono bg-slate-100 dark:bg-slate-800 p-0.5 rounded text-teal-600 dark:text-teal-400">projects</code> variable containing the entire portfolio.
                  </p>

                  <textarea
                    value={jsCode}
                    onChange={(e) => setJsCode(e.target.value)}
                    className="w-full h-80 bg-slate-950 text-slate-200 font-mono text-xs p-4 rounded-2xl border border-slate-800 shadow-inner focus:ring-1 focus:ring-teal-500 focus:border-teal-500 focus:outline-none"
                    spellCheck="false"
                  />

                  {jsError && (
                    <div className="p-3 bg-red-100 text-red-800 dark:bg-red-950/30 dark:text-red-300 rounded-xl text-xs font-semibold">
                      {jsError}
                    </div>
                  )}

                  <div className="flex space-x-3">
                    <button
                      onClick={handleRunJS}
                      className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-teal-600/15 flex items-center justify-center space-x-2"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Execute Custom Script</span>
                    </button>
                    <button
                      onClick={() => {
                        setJsCode(`// Custom Script to filter/calculate dynamic stats!
// Receives standard 'projects' array.
// Return the customized list or custom JSON object to see in console!

function analyze(projects) {
  // 1. Calculate weighted ROI of AI-Enabled Projects
  const aiProjects = projects.filter(p => p.ai_enabled === "Yes");
  const nonAiProjects = projects.filter(p => p.ai_enabled === "No");
  
  const aiAvgRoi = aiProjects.reduce((acc, p) => acc + p.roi_percent, 0) / (aiProjects.length || 1);
  const nonAiAvgRoi = nonAiProjects.reduce((acc, p) => acc + p.roi_percent, 0) / (nonAiProjects.length || 1);
  
  // 2. Identify top budget project
  const topProject = [...projects].sort((a, b) => b.budget_usd - a.budget_usd)[0];
  
  // 3. Filter high-value automation projects
  const highValueProjects = projects.filter(p => p.roi_percent > 150 && p.project_status === "Completed");

  return {
    summary: {
      totalAnalyzed: projects.length,
      aiProjectsCount: aiProjects.length,
      nonAiProjectsCount: nonAiProjects.length,
      aiAvgRoiPercent: parseFloat(aiAvgRoi.toFixed(1)),
      nonAiAvgRoiPercent: parseFloat(nonAiAvgRoi.toFixed(1)),
      aiRoiPremiumFactor: parseFloat((aiAvgRoi / (nonAiAvgRoi || 1)).toFixed(2)) + "x",
      topProjectName: topProject ? topProject.project_name : "None",
      topProjectBudget: topProject ? "$" + topProject.budget_usd.toLocaleString() : "$0",
    },
    highValueCompletedCount: highValueProjects.length,
    highValueProjectsList: highValueProjects.map(p => ({
      id: p.project_id,
      name: p.project_name,
      roi: p.roi_percent + "%",
      savings: "$" + p.annual_savings_usd.toLocaleString()
    })).slice(0, 5)
  };
}

return analyze(projects);`);
                        setJsOutput("Run your script to see calculation outputs here...");
                        setJsError(null);
                        setJsLogs([]);
                      }}
                      className="py-2.5 px-4 bg-slate-200 hover:bg-slate-300 dark:bg-slate-850 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold text-slate-800 dark:text-white transition-colors"
                    >
                      Reset Template
                    </button>
                  </div>
                </div>

                {/* Compiler results panel */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col h-[540px]">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-teal-500" />
                      Execution Outputs & Logs
                    </h3>
                  </div>

                  <div className="flex-1 flex flex-col space-y-4">
                    <div className="flex-1 bg-slate-950 text-slate-300 font-mono text-xs p-4 rounded-2xl overflow-y-auto border border-slate-800 shadow-inner">
                      <p className="text-slate-500 border-b border-slate-800 pb-1.5 mb-2 uppercase text-[10px] font-bold tracking-wider flex items-center gap-1.5">
                        <Code className="w-3 h-3" /> Returned Value (JSON Structure)
                      </p>
                      <pre className="whitespace-pre-wrap">{jsOutput}</pre>
                    </div>

                    <div className="h-44 bg-slate-950 text-slate-300 font-mono text-xs p-4 rounded-2xl overflow-y-auto border border-slate-800 shadow-inner">
                      <p className="text-slate-500 border-b border-slate-800 pb-1.5 mb-2 uppercase text-[10px] font-bold tracking-wider flex items-center gap-1.5">
                        <Clock className="w-3 h-3" /> Console Output Stream
                      </p>
                      {jsLogs.length === 0 ? (
                        <p className="text-slate-500 italic">No logs generated. Write some console.log statements inside your script to map outputs here...</p>
                      ) : (
                        jsLogs.map((log, idx) => <p key={idx} className="text-slate-400">{log}</p>)
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {integrationSubTab === "html" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* HTML source view */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-teal-500" />
                      Summary Report Template
                    </h3>
                    <span className="text-[10px] font-bold uppercase text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400 px-2 py-0.5 rounded-md">
                      HTML/CSS Engine
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Refine the standalone HTML layout template. Dynamic data bindings like <code className="font-mono bg-slate-100 dark:bg-slate-800 p-0.5 rounded text-teal-600 dark:text-teal-400">{"{{TOTAL_PROJECTS}}"}</code>, <code className="font-mono bg-slate-100 dark:bg-slate-800 p-0.5 rounded text-teal-600 dark:text-teal-400">{"{{AVERAGE_ROI}}"}</code> are mapped in real-time when executing exports.
                  </p>

                  <textarea
                    value={htmlTemplate}
                    onChange={(e) => setHtmlTemplate(e.target.value)}
                    className="w-full h-[360px] bg-slate-950 text-slate-200 font-mono text-xs p-4 rounded-2xl border border-slate-800 shadow-inner focus:ring-1 focus:ring-teal-500 focus:border-teal-500 focus:outline-none"
                    spellCheck="false"
                  />

                  <div className="flex space-x-3">
                    <button
                      onClick={handleExportHTML}
                      className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:shadow-teal-600/15 flex items-center justify-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Executive HTML Report</span>
                    </button>
                  </div>
                </div>

                {/* Exporter info panel and details */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-teal-500" />
                      Template Engine Reference Guide
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Our custom-built offline exporter integrates your active visual filters directly into a standalone layout context. The generated dashboard executes completely server-less and contains nested high-contrast typography, interactive modals, and localized data bindings.
                    </p>

                    <div className="bg-slate-50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
                      <h4 className="text-[11px] font-bold uppercase text-slate-400 tracking-wider">Dynamic Binds Config</h4>
                      <ul className="text-xs space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside">
                        <li><code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">{"{{TOTAL_PROJECTS}}"}</code>: Count of active dataset</li>
                        <li><code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">{"{{AVERAGE_ROI}}"}</code>: Computed average ROI percentage</li>
                        <li><code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">{"{{TOTAL_BUDGET}}"}</code>: Currency formatted budget scope</li>
                        <li><code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">{"{{TOTAL_SAVINGS}}"}</code>: Currency formatted estimated annual savings</li>
                        <li><code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">{"{{PROJECTS_TABLE_ROWS}}"}</code>: Evaluated table row markup injected dynamically</li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 bg-teal-500/5 dark:bg-teal-950/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 rounded-2xl flex items-start space-x-3 text-xs leading-relaxed">
                    <Sparkles className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Pro-Tip</span>: Customize the theme variables inside tailwind config object inside the head tags of the HTML template view to render customized corporate branded portfolios!
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "simulator" && (
          <div className="space-y-6 animate-fade-in">
            {/* 1. Header & Configuration Controls */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/20 text-[10px] font-black uppercase tracking-wider">
                    <Workflow className="w-3.5 h-3.5 animate-pulse" />
                    <span>Real-Time Process Sandbox</span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                    Test Simulator
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                    Test Automated workflows in a real-time sandboxed environment. Toggle edge case errors to experience self-healing SLA failovers and observe live live data impact metrics.
                  </p>
                </div>

                {/* Configuration controls */}
                <div className="flex flex-wrap items-center gap-4">
                  {/* Select Template */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Automation Pipeline</label>
                    <select
                      value={simulationTemplate}
                      onChange={(e) => {
                        setSimulationTemplate(e.target.value as any);
                        handleResetSimulation();
                      }}
                      disabled={simulationRunning}
                      className="bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/80 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:opacity-60"
                    >
                      <option value="invoice">💳 Invoice & Expense Processing</option>
                      <option value="onboarding">👥 Customer Onboarding Pipeline</option>
                      <option value="compliance">⚖️ Compliance & Reconciliation Audit</option>
                    </select>
                  </div>

                  {/* Speed */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Execution Speed</label>
                    <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200/50 dark:border-slate-800/80">
                      {[1, 2, 5].map((speed) => (
                        <button
                          key={speed}
                          onClick={() => setSimulationSpeed(speed)}
                          className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                            simulationSpeed === speed
                              ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm"
                              : "text-slate-500 hover:text-slate-950 dark:text-slate-400"
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Failover Policy */}
                  <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-200/50 dark:border-slate-800/80 mt-4 sm:mt-0">
                    <input
                      type="checkbox"
                      id="edgeCaseToggle"
                      checked={simulationEdgeCase}
                      onChange={(e) => setSimulationEdgeCase(e.target.checked)}
                      className="rounded text-teal-600 focus:ring-teal-500 h-4 w-4 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 cursor-pointer"
                    />
                    <label htmlFor="edgeCaseToggle" className="flex flex-col cursor-pointer">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Simulate Failure</span>
                      <span className="text-[9px] text-slate-400">Test self-healing SLA</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Control Deck Button Group */}
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/80">
                {!simulationRunning ? (
                  <button
                    onClick={handleStartSimulation}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-teal-500/10 hover:scale-102 transition-all cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    <span>Run Simulation</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setSimulationRunning(false)}
                    className="flex items-center space-x-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-amber-500/10 hover:scale-102 transition-all cursor-pointer"
                  >
                    <Pause className="w-4 h-4" />
                    <span>Pause Run</span>
                  </button>
                )}
                <button
                  onClick={handleResetSimulation}
                  className="flex items-center space-x-2 px-4 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-200/40 dark:border-slate-700/60 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Sandbox</span>
                </button>

                {simulationRunning && (
                  <div className="ml-auto flex items-center space-x-2 text-xs font-bold text-teal-600 dark:text-teal-400">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                    </span>
                    <span className="animate-pulse">Active Robot Executing...</span>
                  </div>
                )}
              </div>
            </div>

            {/* 2. Live Live Data Impact Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {/* Financial Impact */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Est. Cash Saved</p>
                    <p className="text-xl font-black text-slate-900 dark:text-white mt-1">
                      ${simulatedStats.moneySaved.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-1.5 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-lg">
                    <DollarSign className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3 text-[9px] font-semibold text-emerald-500 flex items-center gap-1">
                  <span>Cumulative financial return</span>
                </div>
              </div>

              {/* Records Committed */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Processed Runs</p>
                    <p className="text-xl font-black text-slate-900 dark:text-white mt-1">
                      {simulatedStats.recordsProcessed}
                    </p>
                  </div>
                  <div className="p-1.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3 text-[9px] font-semibold text-indigo-500">
                  Transaction integrity index
                </div>
              </div>

              {/* CPU Core Threading */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Active Threads</p>
                    <p className="text-xl font-black text-slate-900 dark:text-white mt-1">
                      {simulatedStats.activeThreads} <span className="text-xs font-normal text-slate-400">cores</span>
                    </p>
                  </div>
                  <div className="p-1.5 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-lg">
                    <Cpu className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3 text-[9px] font-semibold text-sky-500">
                  Dynamic compute loading
                </div>
              </div>

              {/* Endpoint Latency */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">API Latency</p>
                    <p className="text-xl font-black text-slate-900 dark:text-white mt-1">
                      {simulatedStats.apiLatency} <span className="text-xs font-normal text-slate-400">ms</span>
                    </p>
                  </div>
                  <div className="p-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-lg">
                    <Activity className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3 text-[9px] font-semibold text-amber-500">
                  Endpoint gateway ping
                </div>
              </div>

              {/* Engine CPU Load */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col justify-between col-span-2 md:col-span-1">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Compute Load</p>
                    <span className="text-xs font-black text-slate-800 dark:text-white">{simulatedStats.cpuUtilization}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-full h-1.5 mt-2">
                    <div
                      className="bg-gradient-to-r from-teal-500 to-indigo-600 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${simulatedStats.cpuUtilization}%` }}
                    />
                  </div>
                </div>
                <div className="mt-2 text-[9px] font-semibold text-slate-400">
                  Virtual sandbox overhead
                </div>
              </div>
            </div>

            {/* 3. Centerpiece: Animated Interactive SVG/HTML Pipeline Chart */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 p-8 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
                Active Process Node Mapping
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative">
                {simulationStepData[simulationTemplate].map((step, idx) => {
                  const isCurrent = simulationStep === idx;
                  const isCompleted = simulationStep > idx || (simulationStep === -1 && idx === -1);
                  const isUpcoming = simulationStep < idx && !isCurrent;
                  
                  // Fail state evaluation
                  const isErrorStep = (simulationTemplate === "compliance" && idx === 2) || 
                                      (simulationTemplate !== "compliance" && idx === 3);
                  const isFailedStep = isCurrent && isErrorStep && simulationEdgeCase;

                  return (
                    <div key={idx} className="relative flex flex-col items-center">
                      {/* Interactive Visual Card */}
                      <div
                        className={`w-full p-5 rounded-2xl border transition-all duration-500 relative z-10 flex flex-col justify-between h-44 ${
                          isCurrent
                            ? isFailedStep
                              ? "bg-red-500/5 border-red-500 shadow-md shadow-red-500/10 ring-2 ring-red-500/20"
                              : "bg-teal-500/5 border-teal-500 shadow-md shadow-teal-500/10 ring-2 ring-teal-500/20"
                            : isCompleted && simulationStep !== -1
                            ? "bg-slate-50 dark:bg-slate-950/30 border-emerald-500/50 dark:border-emerald-500/30 text-slate-600 dark:text-slate-400"
                            : "bg-slate-50/50 dark:bg-slate-950/10 border-slate-200/60 dark:border-slate-850 text-slate-400 dark:text-slate-500"
                        }`}
                      >
                        <div className="space-y-2">
                          {/* Node Icon/Step Header */}
                          <div className="flex items-center justify-between">
                            <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                              isCurrent
                                ? isFailedStep
                                  ? "bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400"
                                  : "bg-teal-100 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400"
                                : isCompleted && simulationStep !== -1
                                ? "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400"
                                : "bg-slate-200/50 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
                            }`}>
                              Node {idx + 1}
                            </span>

                            {/* State Badge/Indicator */}
                            {isCurrent && (
                              <span className="flex h-2.5 w-2.5 relative">
                                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isFailedStep ? "bg-red-400" : "bg-teal-400"}`}></span>
                                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isFailedStep ? "bg-red-500" : "bg-teal-500"}`}></span>
                              </span>
                            )}
                            {isCompleted && simulationStep !== -1 && (
                              <CheckCircle className="w-4 h-4 text-emerald-500" />
                            )}
                          </div>

                          <h4 className={`text-sm font-black tracking-tight ${
                            isCurrent
                              ? isFailedStep ? "text-red-600 dark:text-red-400" : "text-teal-600 dark:text-teal-400"
                              : isUpcoming
                              ? "text-slate-400 dark:text-slate-650"
                              : "text-slate-800 dark:text-slate-200"
                          }`}>
                            {step.title}
                          </h4>
                          <p className="text-[10px] leading-relaxed opacity-80 font-medium">
                            {step.desc}
                          </p>
                        </div>

                        {/* Interactive Failover Banner */}
                        {isFailedStep && (
                          <div className="mt-2 py-1 px-2 bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/30 rounded-lg text-[9px] text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider animate-pulse flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 flex-shrink-0" />
                            <span>SLA Recovery Active</span>
                          </div>
                        )}
                      </div>

                      {/* Connection Line to next node (Desktop) */}
                      {idx < 4 && (
                        <div className="hidden lg:block absolute left-[90%] top-1/2 -translate-y-1/2 w-[40%] h-[2px] z-0">
                          <svg className="w-full h-2" overflow="visible">
                            <line
                              x1="0"
                              y1="4"
                              x2="100%"
                              y2="4"
                              stroke={isCompleted ? "#10b981" : isCurrent ? "#0d9488" : "#334155"}
                              strokeWidth="2.5"
                              strokeDasharray={isCurrent ? "4 4" : "none"}
                              opacity={isUpcoming ? "0.2" : "1"}
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. Console Logs & System Monitoring Terminal */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Scrolling Console Terminal */}
              <div className="lg:col-span-2 bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl flex flex-col h-[460px] overflow-hidden">
                {/* Terminal Header */}
                <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest pl-2">
                      EXECUTION-ACTIVITY-LOGS
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setSimulatedLogs([])}
                      className="text-[10px] font-mono font-bold text-slate-500 hover:text-slate-300 uppercase transition-colors"
                    >
                      Clear Shell
                    </button>
                  </div>
                </div>

                {/* Log Stream Area */}
                <div className="flex-1 p-6 overflow-y-auto font-mono text-xs space-y-2 scrollbar-thin scrollbar-thumb-slate-800">
                  {simulatedLogs.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-2 select-none">
                      <Workflow className="w-8 h-8 opacity-25" />
                      <p className="italic text-[11px]">Shell is currently idle. Start a test run to see live logs.</p>
                    </div>
                  ) : (
                    simulatedLogs.map((log) => {
                      let colorClass = "text-slate-300";
                      if (log.type === "success") colorClass = "text-green-400";
                      else if (log.type === "warning") colorClass = "text-amber-400";
                      else if (log.type === "error") colorClass = "text-red-400 font-bold";

                      return (
                        <div key={log.id} className="flex items-start space-x-3 leading-relaxed transition-all duration-300 animate-fade-in hover:bg-white/5 py-0.5 px-1 rounded">
                          <span className="text-slate-600 text-[10px] select-none">{log.time}</span>
                          <span className={colorClass}>{log.msg}</span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Cognitive Health Monitoring Checklist */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">
                    SLA Compliance Monitors
                  </h4>

                  <div className="space-y-3">
                    {[
                      { name: "Cognitive AI Parser", status: simulationStep >= 1 ? "ONLINE" : "STANDBY", val: "Gemini 1.5", color: "text-emerald-500" },
                      { name: "ERP API Gateway", status: simulationRunning && simulationStep === 3 && simulationEdgeCase ? "DEGRADED" : "ONLINE", val: "SAP / Oracle", color: "text-emerald-500" },
                      { name: "Cryptography Signer", status: simulationStep >= 3 ? "ONLINE" : "STANDBY", val: "SHA-512", color: "text-emerald-500" },
                      { name: "Slack SLA Reporter", status: "ONLINE", val: "Slack Webhook", color: "text-emerald-500" }
                    ].map((mon, idx) => (
                      <div key={idx} className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200/20 dark:border-slate-800/80 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-black text-slate-800 dark:text-slate-200">{mon.name}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{mon.val}</p>
                        </div>
                        <div className="text-right">
                          <span className={`text-[10px] font-black uppercase tracking-wider ${
                            mon.status === "DEGRADED" ? "text-red-500" : mon.status === "ONLINE" ? "text-green-500" : "text-slate-400"
                          }`}>
                            {mon.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------
            NEW FEATURE: WORKFLOW DESIGNER
            --------------------------------------------------------- */}
        {activeTab === "workflow" && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm min-h-[600px] flex flex-col relative overflow-hidden">
            {/* Background grids */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
            
            <div className="relative z-10 flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Network className="w-6 h-6 text-teal-500" />
                  Interactive Workflow Pipeline
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Visualize data flow between cognitive bots and ERP systems.</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition">
                  Load Template
                </button>
                <button 
                  onClick={() => {
                    setIsWorkflowRunning(true);
                    setTimeout(() => setIsWorkflowRunning(false), 3000);
                  }}
                  disabled={isWorkflowRunning}
                  className="px-4 py-2 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition shadow-lg shadow-teal-500/20 flex items-center gap-2"
                >
                  <Play className="w-3 h-3 fill-current" /> {isWorkflowRunning ? "Running..." : "Run Flow"}
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 flex items-center justify-center">
              {/* Nodes Graph */}
              <div className="flex flex-col md:flex-row items-center gap-12 w-full max-w-5xl">
                
                {/* Node 1 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                  className="bg-white dark:bg-slate-900 p-4 rounded-2xl border-2 border-indigo-500/30 w-48 shadow-lg shadow-indigo-500/10 flex flex-col items-center text-center z-10"
                >
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-3">
                    <Mail className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Email Ingestion</h4>
                  <p className="text-[10px] text-slate-500 mt-1">IMAP Listener (Port 993)</p>
                </motion.div>

                {/* Animated Line */}
                <div className="hidden md:block flex-1 h-[2px] bg-slate-200 dark:bg-slate-800 relative">
                  <motion.div 
                    initial={{ left: 0, opacity: 0 }}
                    animate={isWorkflowRunning ? { left: "100%", opacity: [0, 1, 0] } : { left: 0, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-teal-400 rounded-full shadow-[0_0_10px_2px_rgba(45,212,191,0.5)] z-0"
                  />
                </div>

                {/* Node 2 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                  className="bg-white dark:bg-slate-900 p-4 rounded-2xl border-2 border-teal-500/30 w-48 shadow-lg shadow-teal-500/10 flex flex-col items-center text-center z-10"
                >
                  <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/50 rounded-xl flex items-center justify-center mb-3">
                    <BrainCircuit className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">OCR & NLP</h4>
                  <p className="text-[10px] text-slate-500 mt-1">Gemini 1.5 Cognitive Extraction</p>
                </motion.div>

                {/* Animated Line */}
                <div className="hidden md:block flex-1 h-[2px] bg-slate-200 dark:bg-slate-800 relative">
                  <motion.div 
                    initial={{ left: 0, opacity: 0 }}
                    animate={isWorkflowRunning ? { left: "100%", opacity: [0, 1, 0] } : { left: 0, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: 0.5, ease: "linear" }}
                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-indigo-400 rounded-full shadow-[0_0_10px_2px_rgba(99,102,241,0.5)] z-0"
                  />
                </div>

                {/* Node 3 */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                  className="bg-white dark:bg-slate-900 p-4 rounded-2xl border-2 border-purple-500/30 w-48 shadow-lg shadow-purple-500/10 flex flex-col items-center text-center z-10"
                >
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center mb-3">
                    <Database className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">ERP Sync</h4>
                  <p className="text-[10px] text-slate-500 mt-1">Oracle/SAP NetWeaver</p>
                </motion.div>
                
              </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------
            NEW FEATURE: ROI FORECASTER
            --------------------------------------------------------- */}
        {activeTab === "forecaster" && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Calculator className="w-6 h-6 text-teal-500" />
                  Predictive ROI Forecaster
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Simulate multi-year cost vs savings scenarios for new RPA deployments.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="space-y-6">
                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5">
                  <div>
                    <label className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
                      <span>Employee Hourly Wage</span>
                      <span className="text-teal-600 dark:text-teal-400">${simHourlyWage} / hr</span>
                    </label>
                    <input type="range" min="15" max="150" value={simHourlyWage} onChange={(e) => setSimHourlyWage(Number(e.target.value))} className="w-full accent-teal-500" />
                  </div>
                  <div>
                    <label className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
                      <span>Hours per Task</span>
                      <span className="text-teal-600 dark:text-teal-400">{simHoursPerTask} hrs</span>
                    </label>
                    <input type="range" min="0.1" max="5" step="0.1" value={simHoursPerTask} onChange={(e) => setSimHoursPerTask(Number(e.target.value))} className="w-full accent-teal-500" />
                  </div>
                  <div>
                    <label className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
                      <span>Tasks per Week</span>
                      <span className="text-teal-600 dark:text-teal-400">{simTasksPerWeek}</span>
                    </label>
                    <input type="range" min="50" max="2000" step="50" value={simTasksPerWeek} onChange={(e) => setSimTasksPerWeek(Number(e.target.value))} className="w-full accent-teal-500" />
                  </div>
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                    <label className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
                      <span>RPA Implementation Cost</span>
                      <span className="text-indigo-500">${simImplementationCost.toLocaleString()}</span>
                    </label>
                    <input type="range" min="5000" max="100000" step="1000" value={simImplementationCost} onChange={(e) => setSimImplementationCost(Number(e.target.value))} className="w-full accent-indigo-500" />
                  </div>
                  <div>
                    <label className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
                      <span>Bot Maintenance (Annual)</span>
                      <span className="text-indigo-500">${(simImplementationCost * 0.15).toLocaleString()}</span>
                    </label>
                    <div className="text-[10px] text-slate-500">Calculated as 15% of implementation cost</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">5-Year Break-Even Analysis</h3>
                      <p className="text-xs text-slate-500 mt-1">Cumulative Human Cost vs. Bot Cost</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">Projected Net Savings (5 Yrs)</div>
                      <div className="text-2xl font-black text-emerald-500 mt-1">
                        ${(((simHourlyWage * simHoursPerTask * simTasksPerWeek * 52) * 5) - (simImplementationCost + (simImplementationCost * 0.15 * 5))).toLocaleString(undefined, {maximumFractionDigits: 0})}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 relative min-h-[300px]">
                    <ChartComponent 
                      type="line" 
                      data={{
                        labels: ["Year 0", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5"],
                        datasets: [
                          {
                            label: "Cumulative Human Cost ($)",
                            data: [0, 1, 2, 3, 4, 5].map(y => y * (simHourlyWage * simHoursPerTask * simTasksPerWeek * 52)),
                            borderColor: "#ec4899",
                            backgroundColor: "transparent",
                            borderWidth: 2,
                            tension: 0.3
                          },
                          {
                            label: "Cumulative Bot Cost ($)",
                            data: [0, 1, 2, 3, 4, 5].map(y => y === 0 ? simImplementationCost : simImplementationCost + (y * simImplementationCost * 0.15)),
                            borderColor: "#2dd4bf",
                            backgroundColor: "rgba(45, 212, 191, 0.1)",
                            borderWidth: 2,
                            fill: true,
                            tension: 0.3
                          }
                        ]
                      }} 
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                          legend: { position: "bottom", labels: { color: darkMode ? "#fff" : "#000", font: { family: "Inter", size: 11, weight: "bold" } } }
                        },
                        scales: {
                          y: { grid: { color: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)", borderDash: [4, 4] }, ticks: { color: darkMode ? "#fff" : "#000" } },
                          x: { grid: { display: false }, ticks: { color: darkMode ? "#fff" : "#000" } }
                        }
                      }} 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ---------------------------------------------------------
          TELEMETRY INSPECTOR VIEWPORT MODAL
          --------------------------------------------------------- */}
      <AnimatePresence>
        {selectedInspectorItem && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md print:hidden"
          >
            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-amber-500/30 overflow-hidden flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-800 bg-amber-50/50 dark:bg-amber-950/20">
                <div>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                    <Search className="w-5 h-5 text-amber-500" />
                    Detailed View Panel
                  </h2>
                  <p className="text-xs text-amber-600 dark:text-amber-500 mt-1 font-mono uppercase tracking-wider">
                    Target: {selectedInspectorItem.type}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedInspectorItem(null)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content: Detailed Data Information */}
              <div className="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-slate-950/50 font-mono text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(selectedInspectorItem.data).map(([key, val], idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1 hover:border-amber-400 dark:hover:border-amber-600 transition-colors group">
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold group-hover:text-amber-500 transition-colors">{key.replace(/_/g, " ")}</span>
                      <span className="text-slate-800 dark:text-slate-200 break-all">{String(val)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------------------------------------------------
          PROJECT DETAIL MODAL
          --------------------------------------------------------- */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              {/* Background Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
                aria-hidden="true"
                onClick={() => setSelectedProject(null)}
              />

              {/* Centering span for desktop layout */}
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
                &#8203;
              </span>

              {/* Modal Body Container */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="inline-block align-bottom bg-white dark:bg-slate-900 rounded-3xl text-left overflow-hidden shadow-2xl sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full border border-slate-200 dark:border-slate-800 relative z-10"
              >
              <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-xl">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">{selectedProject.project_name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      ID: {selectedProject.project_id} | Company: {selectedProject.company_id}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Parameter Column */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">Project Parameters</h4>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Department</p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">{selectedProject.department || "-"}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Industry</p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">{selectedProject.industry || "-"}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Automation Type</p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">{selectedProject.automation_type || "-"}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Partner</p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">
                          {selectedProject.implementation_partner || "-"}
                        </p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Country</p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">{selectedProject.country || "-"}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Project Status</p>
                        <span
                          className={`inline-block text-xs font-semibold mt-1 px-2 py-0.5 rounded-full ${
                            selectedProject.project_status === "Completed"
                              ? "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300"
                              : selectedProject.project_status === "Active"
                              ? "bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300"
                              : selectedProject.project_status === "On Hold"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                              : "bg-slate-100 text-slate-800 dark:bg-slate-850/40 dark:text-slate-300"
                          }`}
                        >
                          {selectedProject.project_status}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 pt-2">Lifecycle Dates</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Start Date</p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">{selectedProject.start_date || "-"}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Completion Date</p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">
                          {selectedProject.completion_date || "Ongoing / In Progress"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Financial Column */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Financial Outcomes</h4>

                    <div className="bg-slate-50 dark:bg-slate-800/30 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500">Total Budget</span>
                        <span className="text-sm font-bold text-slate-800 dark:text-white">
                          ${selectedProject.budget_usd.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500">Annual Savings</span>
                        <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                          ${selectedProject.annual_savings_usd.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 pt-2">
                        <span className="text-xs font-medium text-slate-500">Estimated ROI</span>
                        <span
                          className={`text-base font-black ${
                            selectedProject.roi_percent >= 100
                              ? "text-green-600 dark:text-green-400"
                              : "text-teal-600 dark:text-teal-400"
                          }`}
                        >
                          {selectedProject.roi_percent}%
                        </span>
                      </div>
                    </div>

                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 pt-2">Operational Scope</h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl text-center">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Robots</p>
                        <p className="text-base font-extrabold text-slate-800 dark:text-white mt-0.5">
                          {selectedProject.robots_deployed.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl text-center">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">AI Integration</p>
                        <p className="text-base font-extrabold text-slate-800 dark:text-white mt-0.5">{selectedProject.ai_enabled}</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl text-center">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Cloud Host</p>
                        <p className="text-base font-extrabold text-slate-800 dark:text-white mt-0.5">
                          {selectedProject.cloud_deployment === "Yes" ? "Cloud" : "Local"}
                        </p>
                      </div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl flex justify-between items-center px-4">
                      <span className="text-xs font-medium text-slate-500">Labor Hours Reallocated</span>
                      <span className="text-sm font-extrabold text-slate-800 dark:text-white">
                        {selectedProject.employee_hours_saved.toLocaleString()} hours
                      </span>
                    </div>
                  </div>
                </div>
              </div>

               <div className="bg-slate-50 dark:bg-slate-900/50 p-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5 shadow-sm shadow-teal-500/10 cursor-pointer"
                  title="Open browser print dialog for a printer-friendly layout"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Project</span>
                </button>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
      </AnimatePresence>

    {/* Side-by-Side Project Comparison Modal */}
    {showComparisonModal && (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-fade-in text-slate-900 dark:text-white">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
            <div>
              <h2 className="text-lg font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-teal-500" />
                Side-by-Side RPA Project Comparison
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Analyzing operational live data &amp; investment ratios for selected enterprise projects.
              </p>
            </div>
            <button
              onClick={() => setShowComparisonModal(false)}
              className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto p-6 space-y-6">
            {(() => {
              const projectsToCompare = allProjects.filter(p => comparisonProjectIds.includes(p.project_id));
              if (projectsToCompare.length === 0) {
                return (
                  <div className="text-center py-12 text-slate-500">
                    No projects selected for comparison. Please select up to 3 projects in the Data Explorer table.
                  </div>
                );
              }

              const comparisonRows = [
                { label: "Project ID", key: "project_id", class: "font-mono font-bold text-teal-600 dark:text-teal-400" },
                { label: "Project Name", key: "project_name", class: "font-bold text-slate-900 dark:text-white" },
                { label: "Department", key: "department" },
                { label: "Industry", key: "industry" },
                { label: "Project Status", key: "project_status", isStatus: true },
                { label: "Budget (USD)", key: "budget_usd", isCurrency: true, class: "font-semibold" },
                { label: "Annual Savings", key: "annual_savings_usd", isCurrency: true, class: "font-semibold text-emerald-600 dark:text-emerald-400" },
                { label: "ROI Percent", key: "roi_percent", isRoi: true, class: "font-black text-indigo-600 dark:text-indigo-400 text-base" },
                { label: "Robots Deployed", key: "robots_deployed", isNumber: true },
                { label: "Employee Hours Saved", key: "employee_hours_saved", isNumber: true },
                { label: "AI Enabled", key: "ai_enabled", isAi: true },
                { label: "Cloud Deployment", key: "cloud_deployment", isCloud: true },
                { label: "Implementation Partner", key: "implementation_partner" },
                { label: "Country", key: "country" },
                { label: "Start Date", key: "start_date" },
                { label: "Completion Date", key: "completion_date" },
              ];

              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-950/40">
                  {/* Labels Column */}
                  <div className="lg:col-span-3 bg-slate-100/50 dark:bg-slate-900/50 p-4 border-r border-b lg:border-b-0 border-slate-200 dark:border-slate-800 space-y-4 font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 hidden lg:block">
                    <div className="h-16 flex items-center">Feature / Metric</div>
                    {comparisonRows.map((row, idx) => (
                      <div key={idx} className="h-12 flex items-center border-t border-slate-200/50 dark:border-slate-800/40">
                        {row.label}
                      </div>
                    ))}
                  </div>

                  {/* Projects Columns */}
                  <div className={`lg:col-span-9 grid grid-cols-1 md:grid-cols-${projectsToCompare.length} divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800`}>
                    {projectsToCompare.map((p) => (
                      <div key={p.project_id} className="p-4 space-y-4 text-xs font-medium text-slate-700 dark:text-slate-300">
                        {/* Header in column */}
                        <div className="h-16 flex flex-col justify-center">
                          <p className="text-[10px] uppercase font-black tracking-widest text-teal-600 dark:text-teal-400">{p.project_id}</p>
                          <h4 className="text-sm font-black text-slate-900 dark:text-white line-clamp-1">{p.project_name}</h4>
                        </div>

                        {/* Compare Rows */}
                        {comparisonRows.map((row, idx) => {
                          const val = p[row.key as keyof Project];
                          let displayVal: ReactNode = String(val ?? "-");

                          if (row.isCurrency && typeof val === "number") {
                            displayVal = "$" + val.toLocaleString();
                          } else if (row.isRoi && typeof val === "number") {
                            displayVal = val + "%";
                          } else if (row.isNumber && typeof val === "number") {
                            displayVal = val.toLocaleString();
                          } else if (row.isStatus) {
                            let statusColor = "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300";
                            if (val === "Completed") statusColor = "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300";
                            if (val === "Active") statusColor = "bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300";
                            if (val === "On Hold") statusColor = "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300";
                            displayVal = (
                              <span className={`px-2.5 py-0.5 font-bold uppercase text-[10px] rounded-full tracking-wider ${statusColor}`}>
                                {String(val)}
                              </span>
                            );
                          } else if (row.isAi) {
                            displayVal = (
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${val === "Yes" ? "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400" : "bg-slate-100 text-slate-500 dark:bg-slate-800/40 dark:text-slate-400"}`}>
                                {val === "Yes" ? "AI Enabled" : "Traditional"}
                              </span>
                            );
                          } else if (row.isCloud) {
                            displayVal = (
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${val === "Yes" ? "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400" : "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400"}`}>
                                {val === "Yes" ? "Cloud Host" : "On-Prem"}
                              </span>
                            );
                          }

                          return (
                            <div key={idx} className="h-12 flex items-center border-t border-slate-200/50 dark:border-slate-800/40">
                              <span className="lg:hidden font-extrabold uppercase tracking-wider text-[10px] text-slate-400 w-24 shrink-0">{row.label}: </span>
                              <span className={`${row.class || ""} truncate`}>{displayVal}</span>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500 font-medium">
              Note: This data calculates ROI with a standard enterprise cost base of $100k/engineer-year.
            </span>
            <button
              onClick={() => setShowComparisonModal(false)}
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-850 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black uppercase tracking-wider transition-colors shadow-md cursor-pointer"
            >
              Close View
            </button>
          </div>
        </div>
      </div>
    )}

    {/* Print-only Wrapper */}
    {selectedProject && (
      <div className="hidden print:block p-10 bg-white text-black font-sans text-sm space-y-6">
        <div className="border-b-2 border-slate-900 pb-4 mb-4">
          <h1 className="text-2xl font-black uppercase tracking-tight">{selectedProject.project_name}</h1>
          <p className="text-xs text-slate-500 font-mono mt-1">Project Live Data ID: {selectedProject.project_id}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1 mb-3">Project Parameters</h3>
            <table className="w-full text-xs">
              <tbody>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Department</td><td className="py-2">{selectedProject.department}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Industry</td><td className="py-2">{selectedProject.industry}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Status</td><td className="py-2">{selectedProject.project_status}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Automation Type</td><td className="py-2">{selectedProject.automation_type}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Partner</td><td className="py-2">{selectedProject.implementation_partner}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Country</td><td className="py-2">{selectedProject.country}</td></tr>
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b pb-1 mb-3">Financial &amp; Operational Metrics</h3>
            <table className="w-full text-xs">
              <tbody>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Total Budget (USD)</td><td className="py-2 font-mono">${selectedProject.budget_usd.toLocaleString()}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Annual Savings (USD)</td><td className="py-2 font-mono text-emerald-600">${selectedProject.annual_savings_usd.toLocaleString()}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Calculated ROI</td><td className="py-2 font-black text-indigo-600">{selectedProject.roi_percent}%</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Robots Deployed</td><td className="py-2">{selectedProject.robots_deployed.toLocaleString()}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">AI Integration</td><td className="py-2">{selectedProject.ai_enabled === "Yes" ? "Enabled" : "Traditional"}</td></tr>
                <tr className="border-b border-slate-100"><td className="font-bold py-2 pr-4 text-slate-500">Labor Hours Saved</td><td className="py-2">{selectedProject.employee_hours_saved.toLocaleString()} hours</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="border-t border-slate-300 pt-6 mt-12 text-center text-[10px] text-slate-400 font-mono">
          Generated and printed automatically from the Automation Insights Live Data Portal on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}.
        </div>
      </div>
    )}

    {/* ---------------------------------------------------------
        USER AUTHENTICATION MODAL (SIGN IN & SIGN UP)
        --------------------------------------------------------- */}
    {showAuthModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-slide-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-600 to-indigo-600 px-6 py-5 text-white flex items-center justify-between">
            <div>
              <h3 className="text-base font-black uppercase tracking-wider">
                {authModalTab === "signin" ? "Account Sign In" : "Create Account / Profile"}
              </h3>
              <p className="text-[10px] text-slate-200">Access advanced RPA live data benefits</p>
            </div>
            <button
              onClick={() => {
                setShowAuthModal(false);
                setAuthError("");
              }}
              className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6">
            {authError && (
              <div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-xl text-xs font-bold border border-rose-100 dark:border-rose-900/30">
                {authError}
              </div>
            )}

            {/* Tab Toggles */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthModalTab("signin");
                  setAuthError("");
                }}
                className={`py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-all ${
                  authModalTab === "signin"
                    ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-950 dark:text-slate-400"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthModalTab("signup");
                  setAuthError("");
                }}
                className={`py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-all ${
                  authModalTab === "signup"
                    ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-950 dark:text-slate-400"
                }`}
              >
                Sign Up / Profile
              </button>
            </div>

            {authModalTab === "signin" ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Password</label>
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="submit"
                    className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md shadow-teal-500/10 cursor-pointer"
                  >
                    Authenticate
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      // Login directly as pre-configured demo account
                      const demoUser: UserProfile = {
                        firstName: "Alex",
                        lastName: "RPA Expert",
                        email: "alex.demo@automationinsights.com",
                        phone: "+1 (555) 019-2834",
                        dob: "1988-10-24",
                        company: "Automation Corp",
                        role: "Lead Systems Architect",
                        signUpDate: new Date().toLocaleDateString()
                      };
                      localStorage.setItem("user_profile", JSON.stringify(demoUser));
                      setCurrentUser(demoUser);
                      setShowAuthModal(false);
                      setAuthError("");
                    }}
                    className="w-full py-2.5 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/20 dark:hover:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                  >
                    Quick Demo Access
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-4 max-h-[460px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
                {/* Auto-Fill Action Helper for Hackathon/Demo */}
                <div className="flex items-center justify-between p-3.5 bg-teal-500/10 dark:bg-teal-950/20 rounded-2xl border border-teal-500/10 mb-2">
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase text-teal-600 dark:text-teal-400">Hackathon Review Mode</p>
                    <p className="text-[9px] text-slate-500">Auto-fill all profile details with a single click</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthFirstName("Sarah");
                      setAuthLastName("Jenkins");
                      setAuthEmail("sarah.jenkins@enterprise-insights.com");
                      setAuthPhone("+1 (415) 882-1920");
                      setAuthDob("1992-04-15");
                      setAuthCompany("Enterprise Analytics Corp");
                      setAuthRole("Director of Digital Transformation");
                      setAuthPassword("DemoPass123!");
                    }}
                    className="px-2.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-[9px] uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                  >
                    Auto-Fill
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">First Name *</label>
                    <input
                      type="text"
                      required
                      value={authFirstName}
                      onChange={(e) => setAuthFirstName(e.target.value)}
                      placeholder="Alex"
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Last Name *</label>
                    <input
                      type="text"
                      required
                      value={authLastName}
                      onChange={(e) => setAuthLastName(e.target.value)}
                      placeholder="Doe"
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                      placeholder="+1 (555) 012-3456"
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Date of Birth *</label>
                    <input
                      type="date"
                      required
                      value={authDob}
                      onChange={(e) => setAuthDob(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Company</label>
                    <input
                      type="text"
                      value={authCompany}
                      onChange={(e) => setAuthCompany(e.target.value)}
                      placeholder="Automation Corp"
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Role / Position</label>
                    <input
                      type="text"
                      value={authRole}
                      onChange={(e) => setAuthRole(e.target.value)}
                      placeholder="Lead Solutions Architect"
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Account Password *</label>
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-2 bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-700 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Register Profile
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    )}

    {/* ---------------------------------------------------------
        AI ASSISTANT CHATBOT (BOTTOM RIGHT CORNER)
        --------------------------------------------------------- */}
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Mini Chat Window */}
      {isChatOpen && (
        <div className="mb-4 w-96 max-h-[500px] h-[450px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-in">
          {/* Bot Header */}
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950 dark:from-indigo-950 dark:to-slate-950 p-4 text-white flex items-center justify-between border-b border-slate-200/20">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-400 to-indigo-500 flex items-center justify-center font-black text-sm text-slate-900 relative">
                🤖
                <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider">Insights AI Assistant</h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  <span className="text-[9px] text-slate-300">Active Support Agent</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Message List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50 dark:bg-slate-950/40 no-scrollbar">
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white rounded-tr-none shadow-md"
                      : "bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 border border-slate-200/60 dark:border-slate-800 rounded-tl-none shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                <span className="text-[9px] text-slate-400 dark:text-slate-500 mt-1 px-1">{msg.timestamp}</span>

                {/* Suggestions */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                    {msg.suggestions.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSuggestionClick(s)}
                        className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 border border-slate-200/50 dark:border-slate-800/80 rounded-lg text-[10px] font-bold text-teal-600 dark:text-teal-400 transition-colors text-left"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isBotTyping && (
              <div className="flex flex-col items-start">
                <div className="bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-400 border border-slate-200/60 dark:border-slate-800 rounded-2xl rounded-tl-none px-4 py-2 text-[10px] flex items-center space-x-1 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  <span className="pl-1">Assistant is formulating reply...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type your automation question..."
              className="flex-1 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 dark:text-white"
            />
            <button
              type="submit"
              disabled={!chatInput.trim()}
              className="p-2 bg-gradient-to-tr from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white rounded-xl transition-all shadow-md disabled:opacity-40 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Pulsing Toggle Floating Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-all duration-300 relative group cursor-pointer border border-white/20"
        title="Open Support Assistant Bot"
      >
        {isChatOpen ? (
          <X className="w-6 h-6 animate-pulse" />
        ) : (
          <>
            <MessageSquareCode className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-teal-500 text-[9px] text-white font-extrabold items-center justify-center">
                1
              </span>
            </span>
          </>
        )}
      </button>
    </div>
    </div>
  </>
);
}

// Fallback Database Backup Icon component
function DatabaseBackupIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
      <path d="M12 12V21" />
    </svg>
  );
}
