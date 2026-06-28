/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function generateSingleHTML(csvData: string): string {
  // We will build a complete, beautiful, standalone HTML dashboard.
  // It will have Tailwind, Chart.js, Lucide Icons (via CDN), and the embedded CSV data.
  
  return `<!DOCTYPE html>
<html lang="en" class="">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Automation Projects Dashboard</title>
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
                    },
                    colors: {
                        slate: {
                            950: '#030712',
                        }
                    }
                }
            }
        }
    </script>
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    <!-- Chart.js CDN -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <!-- Lucide Icons CDN -->
    <script src="https://unpkg.com/lucide@latest"></script>
    
    <style>
        body {
            font-family: 'Inter', sans-serif;
            transition: background-color 0.3s ease, color 0.3s ease;
        }
        /* Custom scrollbar */
        ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: #94a3b8;
            border-radius: 4px;
        }
        .dark ::-webkit-scrollbar-thumb {
            background: #475569;
        }
    </style>
</head>
<body class="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 min-h-screen">
    
    <!-- Navigation / Header -->
    <header class="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <!-- Logo / Title -->
                <div class="flex items-center space-x-3">
                    <div class="p-2 bg-teal-600 rounded-xl text-white">
                        <i data-lucide="cpu" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <h1 class="text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                            Automation Insights <span class="text-xs font-semibold bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300 px-2 py-0.5 rounded-full">v1.2</span>
                        </h1>
                        <p class="text-xs text-slate-500 dark:text-slate-400">RPA & AI Deployment Dashboard</p>
                    </div>
                </div>

                <!-- Right Header Actions -->
                <div class="flex items-center space-x-4">
                    <!-- Dark Mode Toggle -->
                    <button id="themeToggleBtn" onclick="toggleTheme()" class="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-xl transition-all hover:scale-105" title="Toggle Dark/Light Theme">
                        <i id="themeIcon" data-lucide="moon" class="w-5 h-5"></i>
                    </button>
                    <!-- Export Button -->
                    <button onclick="downloadRawCSV()" class="hidden sm:flex items-center space-x-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-xl text-sm font-medium transition-all" title="Download Raw Dataset as CSV">
                        <i data-lucide="download" class="w-4 h-4"></i>
                        <span>Export CSV</span>
                    </button>
                </div>
            </div>
        </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <!-- Tab Navigation Bar -->
        <div class="flex border-b border-slate-200 dark:border-slate-800 mb-6">
            <button onclick="switchTab('dashboard')" id="tab-dashboard" class="px-6 py-3 font-semibold text-sm border-b-2 border-teal-500 text-teal-600 dark:text-teal-400 flex items-center space-x-2 transition-all">
                <i data-lucide="layout-dashboard" class="w-4 h-4"></i>
                <span>Summary Dashboard</span>
            </button>
            <button onclick="switchTab('table')" id="tab-table" class="px-6 py-3 font-semibold text-sm border-b-2 border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center space-x-2 transition-all">
                <i data-lucide="table" class="w-4 h-4"></i>
                <span>Data Explorer</span>
            </button>
            <button onclick="switchTab('analytics')" id="tab-analytics" class="px-6 py-3 font-semibold text-sm border-b-2 border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center space-x-2 transition-all">
                <i data-lucide="bar-chart-3" class="w-4 h-4"></i>
                <span>Visual Analytics</span>
            </button>
        </div>

        <!-- Filter Panel -->
        <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 mb-6 shadow-sm">
            <div class="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <i data-lucide="sliders-horizontal" class="w-4 h-4 text-teal-500"></i>
                    Query Filters & Search
                </h2>
                <button onclick="clearAllFilters()" class="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1">
                    <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                    Reset All Filters
                </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <!-- Search -->
                <div class="md:col-span-2 relative">
                    <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Full-Text Search</label>
                    <div class="relative">
                        <span class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                            <i data-lucide="search" class="w-4 h-4"></i>
                        </span>
                        <input type="text" id="searchInput" oninput="onFilterChange()" placeholder="Search project names, ids, partners, etc..." class="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 text-slate-800 dark:text-white">
                    </div>
                </div>

                <!-- Status Filter -->
                <div>
                    <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Project Status</label>
                    <select id="statusFilter" onchange="onFilterChange()" class="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 dark:text-white">
                        <option value="">All Statuses</option>
                    </select>
                </div>

                <!-- Department Filter -->
                <div>
                    <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Department</label>
                    <select id="deptFilter" onchange="onFilterChange()" class="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 dark:text-white">
                        <option value="">All Departments</option>
                    </select>
                </div>

                <!-- Industry Filter -->
                <div>
                    <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Industry</label>
                    <select id="industryFilter" onchange="onFilterChange()" class="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 dark:text-white">
                        <option value="">All Industries</option>
                    </select>
                </div>

                <!-- Country Filter -->
                <div>
                    <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Country</label>
                    <select id="countryFilter" onchange="onFilterChange()" class="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 dark:text-white">
                        <option value="">All Countries</option>
                    </select>
                </div>

                <!-- AI Enabled Filter -->
                <div>
                    <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">AI Integration</label>
                    <select id="aiFilter" onchange="onFilterChange()" class="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 dark:text-white">
                        <option value="">All Projects</option>
                        <option value="Yes">AI Enabled</option>
                        <option value="No">Non-AI Only</option>
                    </select>
                </div>

                <!-- Cloud Deployment Filter -->
                <div>
                    <label class="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Cloud Deployment</label>
                    <select id="cloudFilter" onchange="onFilterChange()" class="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-slate-800 dark:text-white">
                        <option value="">All Deployments</option>
                        <option value="Yes">Cloud Deployed</option>
                        <option value="No">On-Premise Only</option>
                    </select>
                </div>
            </div>
            
            <!-- Filter active counts and feedback -->
            <div id="filterCountContainer" class="mt-4 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                <span id="filteredStats">Showing 0 of 0 projects</span>
                <div id="activeFiltersBadgeList" class="flex flex-wrap gap-2"></div>
            </div>
        </div>

        <!-- TAB 1: SUMMARY DASHBOARD -->
        <div id="tabContent-dashboard" class="space-y-6">
            <!-- Summary Bento Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <!-- KPI 1 -->
                <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Projects</p>
                        <h3 id="statTotalProjects" class="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">0</h3>
                        <p class="text-xs text-slate-400 dark:text-slate-500 mt-1" id="statActiveRatio">0 active / 0 on-hold</p>
                    </div>
                    <div class="p-4 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-xl">
                        <i data-lucide="folders" class="w-6 h-6"></i>
                    </div>
                </div>

                <!-- KPI 2 -->
                <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Average ROI</p>
                        <h3 id="statAvgROI" class="text-3xl font-extrabold text-teal-600 dark:text-teal-400 mt-1">0%</h3>
                        <p class="text-xs text-slate-400 dark:text-slate-500 mt-1" id="statAIROI">AI projects average higher</p>
                    </div>
                    <div class="p-4 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-xl">
                        <i data-lucide="trending-up" class="w-6 h-6"></i>
                    </div>
                </div>

                <!-- KPI 3 -->
                <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Budget</p>
                        <h3 id="statTotalBudget" class="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">$0</h3>
                        <p class="text-xs text-slate-400 dark:text-slate-500 mt-1" id="statAvgBudget">Avg: $0</p>
                    </div>
                    <div class="p-4 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl">
                        <i data-lucide="dollar-sign" class="w-6 h-6"></i>
                    </div>
                </div>

                <!-- KPI 4 -->
                <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Annual Savings</p>
                        <h3 id="statTotalSavings" class="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">$0</h3>
                        <p class="text-xs text-slate-400 dark:text-slate-500 mt-1" id="statNetImpact">Net impact: $0</p>
                    </div>
                    <div class="p-4 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                        <i data-lucide="piggy-bank" class="w-6 h-6"></i>
                    </div>
                </div>
            </div>

            <!-- Dashboard Mini Charts Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- Left Column: Department Distribution -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                    <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                        <i data-lucide="pie-chart" class="w-4 h-4 text-teal-500"></i>
                        Department Distribution
                    </h3>
                    <div class="relative h-64 flex items-center justify-center">
                        <canvas id="miniDeptChart"></canvas>
                    </div>
                </div>

                <!-- Middle Column: Financials Scale (Industry) -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm lg:col-span-2">
                    <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                        <i data-lucide="bar-chart-3" class="w-4 h-4 text-teal-500"></i>
                        Top Industries by Annual Savings
                    </h3>
                    <div class="relative h-64">
                        <canvas id="miniIndustryChart"></canvas>
                    </div>
                </div>
            </div>

            <!-- Stats Bottom Info Grid -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- Metric Card 1: Hours Saved -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex items-start space-x-4">
                    <div class="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl mt-1">
                        <i data-lucide="clock" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Labor Hours Saved</h4>
                        <p id="statTotalHoursSaved" class="text-2xl font-black text-slate-900 dark:text-white mt-1">0 hrs</p>
                        <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5" id="statAvgHoursSaved">Average of 0 hours per project</p>
                    </div>
                </div>

                <!-- Metric Card 2: AI Automation Impact -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex items-start space-x-4">
                    <div class="p-3 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 rounded-xl mt-1">
                        <i data-lucide="sparkles" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">AI Integration Index</h4>
                        <p id="statAIEnablementRate" class="text-2xl font-black text-slate-900 dark:text-white mt-1">0%</p>
                        <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5" id="statAIROIPremium">AI projects generate higher average ROI</p>
                    </div>
                </div>

                <!-- Metric Card 3: Robots Deployed -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex items-start space-x-4">
                    <div class="p-3 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-xl mt-1">
                        <i data-lucide="toy-brick" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Robots Deployed (RPA)</h4>
                        <p id="statTotalRobots" class="text-2xl font-black text-slate-900 dark:text-white mt-1">0</p>
                        <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5" id="statAvgRobots">Average of 0.0 robots per implementation</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- TAB 2: DATA EXPLORER -->
        <div id="tabContent-table" class="hidden space-y-4">
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <!-- Table Controls / Stats -->
                <div class="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-xs">
                    <span class="font-medium text-slate-500 dark:text-slate-400" id="tableRecordCount">Showing 0 to 0 of 0 entries</span>
                    <div class="flex items-center space-x-2">
                        <span class="text-slate-500 dark:text-slate-400">Show:</span>
                        <select id="pageSizeSelect" onchange="changePageSize()" class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5 text-slate-800 dark:text-white outline-none">
                            <option value="10">10</option>
                            <option value="25" selected>25</option>
                            <option value="50">50</option>
                            <option value="100">100</option>
                        </select>
                    </div>
                </div>

                <!-- Table Container -->
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                <th class="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onclick="handleSort('project_id')">
                                    <div class="flex items-center space-x-1">
                                        <span>ID</span> <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5"></i>
                                    </div>
                                </th>
                                <th class="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 w-1/4" onclick="handleSort('project_name')">
                                    <div class="flex items-center space-x-1">
                                        <span>Project Name</span> <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5"></i>
                                    </div>
                                </th>
                                <th class="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onclick="handleSort('department')">
                                    <div class="flex items-center space-x-1">
                                        <span>Department</span> <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5"></i>
                                    </div>
                                </th>
                                <th class="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onclick="handleSort('budget_usd')">
                                    <div class="flex items-center space-x-1">
                                        <span>Budget</span> <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5"></i>
                                    </div>
                                </th>
                                <th class="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onclick="handleSort('annual_savings_usd')">
                                    <div class="flex items-center space-x-1">
                                        <span>Savings</span> <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5"></i>
                                    </div>
                                </th>
                                <th class="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onclick="handleSort('roi_percent')">
                                    <div class="flex items-center space-x-1">
                                        <span>ROI</span> <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5"></i>
                                    </div>
                                </th>
                                <th class="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onclick="handleSort('project_status')">
                                    <div class="flex items-center space-x-1">
                                        <span>Status</span> <i data-lucide="chevrons-up-down" class="w-3.5 h-3.5"></i>
                                    </div>
                                </th>
                                <th class="p-4 text-right">Details</th>
                            </tr>
                        </thead>
                        <tbody id="projectTableBody" class="text-sm divide-y divide-slate-100 dark:divide-slate-800">
                            <!-- Populated dynamically -->
                        </tbody>
                    </table>
                </div>

                <!-- Table Empty State -->
                <div id="tableEmptyState" class="hidden flex flex-col items-center justify-center p-12 text-center text-slate-500 dark:text-slate-400">
                    <div class="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400 mb-4">
                        <i data-lucide="database-backup" class="w-8 h-8"></i>
                    </div>
                    <p class="font-bold text-base">No Matching Projects Found</p>
                    <p class="text-xs text-slate-400 mt-1">Try resetting or loosening your search query or filters.</p>
                </div>

                <!-- Table Footer / Pagination -->
                <div class="p-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span class="text-xs text-slate-500 dark:text-slate-400" id="tablePaginationText">Page 1 of 1</span>
                    <div class="flex items-center space-x-2" id="paginationControls">
                        <!-- Buttons dynamically added -->
                    </div>
                </div>
            </div>
        </div>

        <!-- TAB 3: VISUAL ANALYTICS -->
        <div id="tabContent-analytics" class="hidden space-y-6">
            <!-- Grid 1: Main Chart Analytics -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- Chart A: Average ROI by Country -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                            <i data-lucide="globe-2" class="w-4 h-4 text-teal-500"></i>
                            Average ROI (%) by Country
                        </h3>
                        <span class="text-xs bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300 px-2 py-0.5 rounded-md font-medium">Efficiency Index</span>
                    </div>
                    <div class="relative h-72">
                        <canvas id="roiCountryChart"></canvas>
                    </div>
                </div>

                <!-- Chart B: Department Budget vs Annual Savings -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                            <i data-lucide="scale" class="w-4 h-4 text-teal-500"></i>
                            Department Financial Scale (USD)
                        </h3>
                        <span class="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 px-2 py-0.5 rounded-md font-medium">Budget vs Savings</span>
                    </div>
                    <div class="relative h-72">
                        <canvas id="deptFinancialsChart"></canvas>
                    </div>
                </div>
            </div>

            <!-- Grid 2: Sub-analytics Charts -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- Chart C: Project Success Ratio -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                            <i data-lucide="shield-check" class="w-4 h-4 text-teal-500"></i>
                            Project Status Rate
                        </h3>
                        <div class="relative h-60 flex items-center justify-center">
                            <canvas id="statusDonutChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Chart D: AI Enabled ROI Multiplier -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                            <i data-lucide="cpu" class="w-4 h-4 text-teal-500"></i>
                            AI Integration ROI Premium
                        </h3>
                        <div class="relative h-60 flex items-center justify-center">
                            <canvas id="aiRoiPremiumChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Chart E: Cloud Deployment Distribution -->
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                            <i data-lucide="cloud" class="w-4 h-4 text-teal-500"></i>
                            Deployment Model Split
                        </h3>
                        <div class="relative h-60 flex items-center justify-center">
                            <canvas id="cloudDeploymentChart"></canvas>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Project Detail Modal -->
    <div id="projectDetailModal" class="fixed inset-0 z-50 overflow-y-auto hidden" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <!-- Background Overlay -->
            <div class="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity" aria-hidden="true" onclick="closeModal()"></div>

            <!-- Modal Panel -->
            <div class="inline-block align-bottom bg-white dark:bg-slate-900 rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full border border-slate-200 dark:border-slate-800">
                <!-- Modal Top Header -->
                <div class="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="p-2 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-xl">
                            <i data-lucide="layers" class="w-6 h-6"></i>
                        </div>
                        <div>
                            <h3 class="text-base font-bold text-slate-900 dark:text-white" id="modalProjectName">Project Name Placeholder</h3>
                            <p class="text-xs text-slate-500 dark:text-slate-400" id="modalProjectId">PRJ000000 | CMP00000</p>
                        </div>
                    </div>
                    <button onclick="closeModal()" class="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>

                <!-- Modal Body -->
                <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- Left Details Column -->
                        <div class="space-y-4">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">Project Parameters</h4>
                            
                            <div class="grid grid-cols-2 gap-4">
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Department</p>
                                    <p id="modalDept" class="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Industry</p>
                                    <p id="modalIndustry" class="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Automation Type</p>
                                    <p id="modalAutoType" class="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Partner</p>
                                    <p id="modalPartner" class="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Country</p>
                                    <p id="modalCountry" class="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Project Status</p>
                                    <span id="modalStatus" class="inline-block text-xs font-semibold mt-0.5">-</span>
                                </div>
                            </div>

                            <h4 class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 pt-2">Lifecycle Dates</h4>
                            <div class="grid grid-cols-2 gap-4">
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Start Date</p>
                                    <p id="modalStartDate" class="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Completion Date</p>
                                    <p id="modalCompletionDate" class="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                            </div>
                        </div>

                        <!-- Right Financials / Technical Column -->
                        <div class="space-y-4">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Financial Outcomes</h4>
                            
                            <div class="bg-slate-50 dark:bg-slate-800/30 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-3">
                                <div class="flex items-center justify-between">
                                    <span class="text-xs font-medium text-slate-500">Total Budget</span>
                                    <span id="modalBudget" class="text-sm font-bold text-slate-800 dark:text-white">-</span>
                                </div>
                                <div class="flex items-center justify-between">
                                    <span class="text-xs font-medium text-slate-500">Annual Savings</span>
                                    <span id="modalSavings" class="text-sm font-bold text-indigo-600 dark:text-indigo-400">-</span>
                                </div>
                                <div class="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 pt-2">
                                    <span class="text-xs font-medium text-slate-500">Estimated ROI</span>
                                    <span id="modalROI" class="text-base font-black text-teal-600 dark:text-teal-400">-</span>
                                </div>
                            </div>

                            <h4 class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 pt-2">Operational Scope</h4>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl text-center">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Robots Deployed</p>
                                    <p id="modalRobots" class="text-base font-extrabold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl text-center">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">AI Integration</p>
                                    <p id="modalAI" class="text-base font-extrabold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                                <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl text-center">
                                    <p class="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Cloud Host</p>
                                    <p id="modalCloud" class="text-base font-extrabold text-slate-800 dark:text-white mt-0.5">-</p>
                                </div>
                            </div>
                            <div class="bg-slate-50 dark:bg-slate-800/30 p-3 rounded-xl flex justify-between items-center px-4">
                                <span class="text-xs font-medium text-slate-500">Labor Hours Reallocated</span>
                                <span id="modalHours" class="text-sm font-extrabold text-slate-800 dark:text-white">-</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Modal Bottom Actions -->
                <div class="bg-slate-50 dark:bg-slate-900/50 p-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                    <button onclick="closeModal()" class="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-xl text-sm font-semibold transition-colors">
                        Close Details
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Embedded CSV Data & Core JavaScript Core -->
    <script>
        // EMBEDDED CSV STRING DATA LITERAL
        const rawCSVData = \`${csvData}\`;

        // GLOBAL APPLICATION STATE
        let allProjects = [];
        let filteredProjects = [];
        let currentTab = 'dashboard';
        let sortColumn = 'project_id';
        let sortAsc = true;
        let currentPage = 1;
        let pageSize = 25;
        
        // Active Chart References for updates and destruction
        let miniDeptChartObj = null;
        let miniIndustryChartObj = null;
        let roiCountryChartObj = null;
        let deptFinancialsChartObj = null;
        let statusDonutChartObj = null;
        let aiRoiPremiumChartObj = null;
        let cloudDeploymentChartObj = null;

        // PARSE RAW EMBEDDED CSV DATA
        function parseEmbeddedCSV(csv) {
            const lines = csv.split('\\n');
            if (lines.length <= 1) return [];

            const headers = lines[0].split(',').map(h => h.trim());
            const parsed = [];

            for (let i = 1; i < lines.length; i++) {
                const line = lines[i].trim();
                if (!line) continue;

                // Handle quoted columns with potential commas
                const values = [];
                let inQuote = false;
                let buffer = "";

                for (let j = 0; j < line.length; j++) {
                    const char = line[j];
                    if (char === '"') {
                        inQuote = !inQuote;
                    } else if (char === ',' && !inQuote) {
                        values.push(buffer);
                        buffer = "";
                    } else {
                        buffer += char;
                    }
                }
                values.push(buffer);

                if (values.length < headers.length) continue;

                const project = {};
                for (let h = 0; h < headers.length; h++) {
                    const header = headers[h];
                    const val = values[h] ? values[h].trim() : "";

                    if (["robots_deployed", "budget_usd", "annual_savings_usd", "roi_percent", "employee_hours_saved"].includes(header)) {
                        project[header] = parseFloat(val) || 0;
                    } else {
                        project[header] = val;
                    }
                }
                parsed.push(project);
            }
            return parsed;
        }

        // INITIALIZATION
        window.addEventListener('DOMContentLoaded', () => {
            // Parse CSV
            allProjects = parseEmbeddedCSV(rawCSVData);
            filteredProjects = [...allProjects];

            // Setup Theme from LocalStorage or Preferences
            if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
                document.getElementById('themeIcon').setAttribute('data-lucide', 'sun');
            } else {
                document.documentElement.classList.remove('dark');
                document.getElementById('themeIcon').setAttribute('data-lucide', 'moon');
            }

            // Populate Filter Select Elements with Unique Values
            populateFilterOptions();

            // Render Entire Dashboard
            updateFilteredData();
            
            // Re-render Lucide Icons
            lucide.createIcons();
        });

        // POPULATE DROPDOWNS
        function populateFilterOptions() {
            const depts = new Set();
            const industries = new Set();
            const countries = new Set();
            const statuses = new Set();

            allProjects.forEach(p => {
                if (p.department) depts.add(p.department);
                if (p.industry) industries.add(p.industry);
                if (p.country) countries.add(p.country);
                if (p.project_status) statuses.add(p.project_status);
            });

            const populateSelect = (elementId, items) => {
                const select = document.getElementById(elementId);
                // Retain first (Default) option
                while (select.options.length > 1) {
                    select.remove(1);
                }
                Array.from(items).sort().forEach(item => {
                    const opt = document.createElement('option');
                    opt.value = item;
                    opt.textContent = item;
                    select.appendChild(opt);
                });
            };

            populateSelect('statusFilter', statuses);
            populateSelect('deptFilter', depts);
            populateSelect('industryFilter', industries);
            populateSelect('countryFilter', countries);
        }

        // TAB SWITCHING
        function switchTab(tabId) {
            currentTab = tabId;
            
            // Update tabs UI
            ['dashboard', 'table', 'analytics'].forEach(id => {
                const btn = document.getElementById('tab-' + id);
                if (id === tabId) {
                    btn.classList.add('border-teal-500', 'text-teal-600', 'dark:text-teal-400');
                    btn.classList.remove('border-transparent', 'text-slate-500', 'dark:text-slate-400');
                    document.getElementById('tabContent-' + id).classList.remove('hidden');
                } else {
                    btn.classList.remove('border-teal-500', 'text-teal-600', 'dark:text-teal-400');
                    btn.classList.add('border-transparent', 'text-slate-500', 'dark:text-slate-400');
                    document.getElementById('tabContent-' + id).classList.add('hidden');
                }
            });

            // Re-render charts or table as needed to handle canvas resize
            if (tabId === 'dashboard' || tabId === 'analytics') {
                renderAllCharts();
            } else if (tabId === 'table') {
                renderProjectsTable();
            }
        }

        // THEMING (DARK MODE)
        function toggleTheme() {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.theme = 'light';
                document.getElementById('themeIcon').setAttribute('data-lucide', 'moon');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.theme = 'dark';
                document.getElementById('themeIcon').setAttribute('data-lucide', 'sun');
            }
            lucide.createIcons();
            
            // Re-render charts so that text colors update in Chart.js
            renderAllCharts();
        }

        // CSV DOWNLOADING
        function downloadRawCSV() {
            const blob = new Blob([rawCSVData], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.setAttribute("href", url);
            link.setAttribute("download", "automation_projects_dataset.csv");
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }

        // FILTER EVENT HANDLER
        function onFilterChange() {
            updateFilteredData();
        }

        // CLEAR FILTERS
        function clearAllFilters() {
            document.getElementById('searchInput').value = '';
            document.getElementById('statusFilter').value = '';
            document.getElementById('deptFilter').value = '';
            document.getElementById('industryFilter').value = '';
            document.getElementById('countryFilter').value = '';
            document.getElementById('aiFilter').value = '';
            document.getElementById('cloudFilter').value = '';
            
            updateFilteredData();
        }

        // PROCESS FILTERING LOGIC
        function updateFilteredData() {
            const searchVal = document.getElementById('searchInput').value.toLowerCase().trim();
            const statusVal = document.getElementById('statusFilter').value;
            const deptVal = document.getElementById('deptFilter').value;
            const industryVal = document.getElementById('industryFilter').value;
            const countryVal = document.getElementById('countryFilter').value;
            const aiVal = document.getElementById('aiFilter').value;
            const cloudVal = document.getElementById('cloudFilter').value;

            filteredProjects = allProjects.filter(p => {
                // Search filter
                if (searchVal) {
                    const matchesSearch = 
                        (p.project_name && p.project_name.toLowerCase().includes(searchVal)) ||
                        (p.project_id && p.project_id.toLowerCase().includes(searchVal)) ||
                        (p.company_id && p.company_id.toLowerCase().includes(searchVal)) ||
                        (p.department && p.department.toLowerCase().includes(searchVal)) ||
                        (p.implementation_partner && p.implementation_partner.toLowerCase().includes(searchVal)) ||
                        (p.country && p.country.toLowerCase().includes(searchVal)) ||
                        (p.industry && p.industry.toLowerCase().includes(searchVal));
                    if (!matchesSearch) return false;
                }

                // Field filters
                if (statusVal && p.project_status !== statusVal) return false;
                if (deptVal && p.department !== deptVal) return false;
                if (industryVal && p.industry !== industryVal) return false;
                if (countryVal && p.country !== countryVal) return false;
                if (aiVal && p.ai_enabled !== aiVal) return false;
                if (cloudVal && p.cloud_deployment !== cloudVal) return false;

                return true;
            });

            // Sort data according to current sort options
            sortFilteredData();

            // Refresh UI Stats & Tabs
            renderKPIStats();
            renderActiveFilterBadges();
            
            currentPage = 1; // Reset to page 1
            if (currentTab === 'dashboard' || currentTab === 'analytics') {
                renderAllCharts();
            } else if (currentTab === 'table') {
                renderProjectsTable();
            }
        }

        // FILTER BADGES
        function renderActiveFilterBadges() {
            const list = document.getElementById('activeFiltersBadgeList');
            list.innerHTML = '';

            const activeFilters = [];
            const ids = [
                { id: 'statusFilter', label: 'Status' },
                { id: 'deptFilter', label: 'Dept' },
                { id: 'industryFilter', label: 'Industry' },
                { id: 'countryFilter', label: 'Country' },
                { id: 'aiFilter', label: 'AI', map: val => val === 'Yes' ? 'AI Enabled' : 'No AI' },
                { id: 'cloudFilter', label: 'Cloud', map: val => val === 'Yes' ? 'Cloud' : 'On-Premise' }
            ];

            ids.forEach(item => {
                const el = document.getElementById(item.id);
                if (el && el.value) {
                    const text = item.map ? item.map(el.value) : el.value;
                    activeFilters.push({ id: item.id, text: \`\${item.label}: \${text}\` });
                }
            });

            activeFilters.forEach(badge => {
                const badgeEl = document.createElement('span');
                badgeEl.className = 'inline-flex items-center gap-1 px-2.5 py-1 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded-lg font-medium';
                badgeEl.innerHTML = \`
                    \${badge.text}
                    <button onclick="removeFilter('\${badge.id}')" class="hover:text-red-500 font-bold ml-1 outline-none">×</button>
                \`;
                list.appendChild(badgeEl);
            });
        }

        function removeFilter(elementId) {
            document.getElementById(elementId).value = '';
            updateFilteredData();
        }

        // RENDER KPI STATS ON HEADERS
        function renderKPIStats() {
            const total = filteredProjects.length;
            document.getElementById('statTotalProjects').textContent = total.toLocaleString();
            document.getElementById('filteredStats').textContent = \`Filtered results: \${total.toLocaleString()} projects of \${allProjects.length.toLocaleString()}\`;

            const activeCount = filteredProjects.filter(p => p.project_status === 'Active').length;
            const onHoldCount = filteredProjects.filter(p => p.project_status === 'On Hold').length;
            document.getElementById('statActiveRatio').textContent = \`\${activeCount.toLocaleString()} active / \${onHoldCount.toLocaleString()} on-hold\`;

            // Totals and averages
            let totalROI = 0;
            let totalBudget = 0;
            let totalSavings = 0;
            let totalHoursSaved = 0;
            let totalRobots = 0;
            let aiEnabledCount = 0;

            filteredProjects.forEach(p => {
                totalROI += p.roi_percent || 0;
                totalBudget += p.budget_usd || 0;
                totalSavings += p.annual_savings_usd || 0;
                totalHoursSaved += p.employee_hours_saved || 0;
                totalRobots += p.robots_deployed || 0;
                if (p.ai_enabled === 'Yes') aiEnabledCount++;
            });

            const avgROI = total > 0 ? (totalROI / total).toFixed(1) : 0;
            document.getElementById('statAvgROI').textContent = \`\${avgROI}%\`;

            const formatCurrency = (value) => {
                if (value >= 1.0e+9) return '$' + (value / 1.0e+9).toFixed(1) + 'B';
                if (value >= 1.0e+6) return '$' + (value / 1.0e+6).toFixed(1) + 'M';
                if (value >= 1.0e+3) return '$' + (value / 1.0e+3).toFixed(0) + 'K';
                return '$' + value.toLocaleString();
            };

            const formatHours = (value) => {
                if (value >= 1.0e+6) return (value / 1.0e+6).toFixed(1) + 'M hours';
                if (value >= 1.0e+3) return (value / 1.0e+3).toFixed(0) + 'K hours';
                return value.toLocaleString() + ' hours';
            };

            document.getElementById('statTotalBudget').textContent = formatCurrency(totalBudget);
            document.getElementById('statAvgBudget').textContent = \`Avg: \${formatCurrency(total > 0 ? totalBudget / total : 0)}\`;

            document.getElementById('statTotalSavings').textContent = formatCurrency(totalSavings);
            const netSavings = totalSavings - totalBudget;
            document.getElementById('statNetImpact').textContent = \`Net impact: \${formatCurrency(netSavings)}\`;

            document.getElementById('statTotalHoursSaved').textContent = formatHours(totalHoursSaved);
            document.getElementById('statAvgHoursSaved').textContent = \`Average: \${(total > 0 ? totalHoursSaved / total : 0).toLocaleString(undefined, {maximumFractionDigits:0})} hrs/project\`;

            const aiRate = total > 0 ? ((aiEnabledCount / total) * 100).toFixed(0) : 0;
            document.getElementById('statAIEnablementRate').textContent = \`\${aiRate}%\`;

            document.getElementById('statTotalRobots').textContent = totalRobots.toLocaleString();
            document.getElementById('statAvgRobots').textContent = \`Average: \${total > 0 ? (totalRobots / total).toFixed(1) : 0} robots\`;
        }

        // SORTING
        function handleSort(column) {
            if (sortColumn === column) {
                sortAsc = !sortAsc;
            } else {
                sortColumn = column;
                sortAsc = true;
            }
            sortFilteredData();
            renderProjectsTable();
        }

        function sortFilteredData() {
            filteredProjects.sort((a, b) => {
                let valA = a[sortColumn];
                let valB = b[sortColumn];

                if (typeof valA === 'string') {
                    valA = valA.toLowerCase();
                    valB = valB.toLowerCase();
                }

                if (valA < valB) return sortAsc ? -1 : 1;
                if (valA > valB) return sortAsc ? 1 : -1;
                return 0;
            });
        }

        // PAGINATION & TABLE PAGE SIZE
        function changePageSize() {
            pageSize = parseInt(document.getElementById('pageSizeSelect').value);
            currentPage = 1;
            renderProjectsTable();
        }

        // RENDER DATA EXPLORER TABLE
        function renderProjectsTable() {
            const tableBody = document.getElementById('projectTableBody');
            const emptyState = document.getElementById('tableEmptyState');
            tableBody.innerHTML = '';

            const total = filteredProjects.length;
            if (total === 0) {
                emptyState.classList.remove('hidden');
                document.getElementById('tableRecordCount').textContent = 'Showing 0 to 0 of 0 entries';
                document.getElementById('tablePaginationText').textContent = 'Page 1 of 1';
                document.getElementById('paginationControls').innerHTML = '';
                return;
            }
            emptyState.classList.add('hidden');

            const startIndex = (currentPage - 1) * pageSize;
            const endIndex = Math.min(startIndex + pageSize, total);
            const paginatedItems = filteredProjects.slice(startIndex, endIndex);

            document.getElementById('tableRecordCount').textContent = \`Showing \${(startIndex + 1).toLocaleString()} to \${endIndex.toLocaleString()} of \${total.toLocaleString()} entries\`;

            paginatedItems.forEach(p => {
                const tr = document.createElement('tr');
                tr.className = 'hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer border-b border-slate-100 dark:border-slate-800/80';
                tr.onclick = () => openProjectModal(p);

                let statusBadge = '';
                if (p.project_status === 'Completed') {
                    statusBadge = '<span class="px-2 py-0.5 bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300 text-[11px] font-semibold rounded-full">Completed</span>';
                } else if (p.project_status === 'Active') {
                    statusBadge = '<span class="px-2 py-0.5 bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300 text-[11px] font-semibold rounded-full">Active</span>';
                } else if (p.project_status === 'On Hold') {
                    statusBadge = '<span class="px-2 py-0.5 bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 text-[11px] font-semibold rounded-full">On Hold</span>';
                } else {
                    statusBadge = '<span class="px-2 py-0.5 bg-slate-100 text-slate-800 dark:bg-slate-850/40 dark:text-slate-300 text-[11px] font-semibold rounded-full">Planning</span>';
                }

                tr.innerHTML = \`
                    <td class="p-4 font-mono font-bold text-xs text-slate-500 dark:text-slate-400">\${p.project_id}</td>
                    <td class="p-4 font-semibold text-slate-900 dark:text-white truncate max-w-xs">\${p.project_name}</td>
                    <td class="p-4 text-slate-600 dark:text-slate-300">\${p.department || '-'}</td>
                    <td class="p-4 font-medium text-slate-800 dark:text-slate-200">\$\${p.budget_usd.toLocaleString()}</td>
                    <td class="p-4 font-medium text-slate-800 dark:text-slate-200">\$\${p.annual_savings_usd.toLocaleString()}</td>
                    <td class="p-4 font-bold text-teal-600 dark:text-teal-400">\${p.roi_percent}%</td>
                    <td class="p-4">\${statusBadge}</td>
                    <td class="p-4 text-right">
                        <button onclick="event.stopPropagation(); openProjectModalByString('\${p.project_id}')" class="p-1 text-slate-400 hover:text-teal-500 rounded-lg bg-slate-100 dark:bg-slate-800/50 hover:bg-teal-500/10 transition-colors">
                            <i data-lucide="eye" class="w-4 h-4"></i>
                        </button>
                    </td>
                \`;
                tableBody.appendChild(tr);
            });

            // Pagination UI
            const totalPages = Math.ceil(total / pageSize);
            document.getElementById('tablePaginationText').textContent = \`Page \${currentPage.toLocaleString()} of \${totalPages.toLocaleString()}\`;

            const paginationControls = document.getElementById('paginationControls');
            paginationControls.innerHTML = '';

            // Previous Button
            const prevBtn = document.createElement('button');
            prevBtn.className = \`px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors \${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}\`;
            prevBtn.disabled = currentPage === 1;
            prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; renderProjectsTable(); } };
            prevBtn.textContent = 'Prev';
            paginationControls.appendChild(prevBtn);

            // Display Pages around Current Page
            let startPage = Math.max(1, currentPage - 1);
            let endPage = Math.min(totalPages, startPage + 2);
            if (endPage - startPage < 2) {
                startPage = Math.max(1, endPage - 2);
            }

            for (let i = startPage; i <= endPage; i++) {
                const pageBtn = document.createElement('button');
                pageBtn.className = \`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors \${i === currentPage ? 'bg-teal-500 border-teal-500 text-white' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'}\`;
                pageBtn.textContent = i;
                pageBtn.onclick = () => { currentPage = i; renderProjectsTable(); };
                paginationControls.appendChild(pageBtn);
            }

            // Next Button
            const nextBtn = document.createElement('button');
            nextBtn.className = \`px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors \${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}\`;
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.onclick = () => { if (currentPage < totalPages) { currentPage++; renderProjectsTable(); } };
            nextBtn.textContent = 'Next';
            paginationControls.appendChild(nextBtn);

            lucide.createIcons();
        }

        // HELPER TO LAUNCH DETAILS MODAL BY ID
        function openProjectModalByString(projectId) {
            const proj = allProjects.find(p => p.project_id === projectId);
            if (proj) openProjectModal(proj);
        }

        // RENDER CHARTS USING CHART.JS
        function renderAllCharts() {
            const isDark = document.documentElement.classList.contains('dark');
            const gridColor = isDark ? '#334155' : '#e2e8f0';
            const textColor = isDark ? '#f1f5f9' : '#0f172a';

            // Chart data preparation
            // Chart 1: Projects by Department
            const deptCounts = {};
            filteredProjects.forEach(p => {
                if (p.department) {
                    deptCounts[p.department] = (deptCounts[p.department] || 0) + 1;
                }
            });
            const sortedDepts = Object.entries(deptCounts).sort((a,b) => b[1] - a[1]);
            const deptLabels = sortedDepts.map(d => d[0]);
            const deptValues = sortedDepts.map(d => d[1]);

            // Chart 2: Top Industries by Annual Savings (Aggregated)
            const industrySavings = {};
            filteredProjects.forEach(p => {
                if (p.industry) {
                    industrySavings[p.industry] = (industrySavings[p.industry] || 0) + p.annual_savings_usd;
                }
            });
            const sortedIndustries = Object.entries(industrySavings).sort((a,b) => b[1] - a[1]).slice(0, 8);
            const indLabels = sortedIndustries.map(i => i[0]);
            const indValues = sortedIndustries.map(i => i[1] / 1.0e+6); // Millions

            // Chart 3: Average ROI by Country
            const countryROI = {};
            const countryCount = {};
            filteredProjects.forEach(p => {
                if (p.country) {
                    countryROI[p.country] = (countryROI[p.country] || 0) + p.roi_percent;
                    countryCount[p.country] = (countryCount[p.country] || 0) + 1;
                }
            });
            const countryAvgROI = [];
            Object.keys(countryROI).forEach(c => {
                countryAvgROI.push([c, countryROI[c] / countryCount[c]]);
            });
            countryAvgROI.sort((a,b) => b[1] - a[1]);
            const countryLabels = countryAvgROI.map(c => c[0]);
            const countryValues = countryAvgROI.map(c => parseFloat(c[1].toFixed(1)));

            // Chart 4: Budget vs Savings by Department
            const deptBudget = {};
            const deptSavings = {};
            filteredProjects.forEach(p => {
                if (p.department) {
                    deptBudget[p.department] = (deptBudget[p.department] || 0) + p.budget_usd;
                    deptSavings[p.department] = (deptSavings[p.department] || 0) + p.annual_savings_usd;
                }
            });
            const deptFinanceLabels = Object.keys(deptBudget).sort();
            const deptBudgetValues = deptFinanceLabels.map(d => deptBudget[d] / 1.0e+6); // Millions
            const deptSavingsValues = deptFinanceLabels.map(d => deptSavings[d] / 1.0e+6); // Millions

            // Chart 5: Project Status Breakdown
            const statusCounts = {};
            filteredProjects.forEach(p => {
                statusCounts[p.project_status] = (statusCounts[p.project_status] || 0) + 1;
            });

            // Chart 6: AI Enabled ROI Comparison
            const aiROI = { Yes: 0, No: 0 };
            const aiCount = { Yes: 0, No: 0 };
            filteredProjects.forEach(p => {
                if (p.ai_enabled) {
                    aiROI[p.ai_enabled] += p.roi_percent;
                    aiCount[p.ai_enabled]++;
                }
            });
            const aiROIValues = [
                aiCount.Yes > 0 ? parseFloat((aiROI.Yes / aiCount.Yes).toFixed(1)) : 0,
                aiCount.No > 0 ? parseFloat((aiROI.No / aiCount.No).toFixed(1)) : 0
            ];

            // Chart 7: Cloud Deployment Count
            const cloudCounts = { Yes: 0, No: 0 };
            filteredProjects.forEach(p => {
                if (p.cloud_deployment) {
                    cloudCounts[p.cloud_deployment]++;
                }
            });

            // PALETTE SELECTIONS
            const colorsTeal = ['#0d9488', '#14b8a6', '#2dd4bf', '#5eead4', '#99f6e4', '#ccfbf1', '#0f766e', '#115e59', '#134e4a', '#042f2e'];
            const colorsMixed = ['#0d9488', '#2563eb', '#4f46e5', '#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#e11d48', '#d97706', '#059669'];

            // Clean & Instanciate Dashboard Mini Charts (Tab 1)
            if (currentTab === 'dashboard') {
                const ctxMiniDept = document.getElementById('miniDeptChart');
                if (ctxMiniDept) {
                    if (miniDeptChartObj) miniDeptChartObj.destroy();
                    miniDeptChartObj = new Chart(ctxMiniDept, {
                        type: 'doughnut',
                        data: {
                            labels: deptLabels.slice(0, 5),
                            datasets: [{
                                data: deptValues.slice(0, 5),
                                backgroundColor: colorsTeal.slice(0, 5),
                                borderWidth: isDark ? 2 : 1,
                                borderColor: isDark ? '#1e293b' : '#ffffff'
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    position: 'bottom',
                                    labels: { color: textColor, font: { size: 10, family: 'Inter' }, boxWidth: 10 }
                                }
                            }
                        }
                    });
                }

                const ctxMiniInd = document.getElementById('miniIndustryChart');
                if (ctxMiniInd) {
                    if (miniIndustryChartObj) miniIndustryChartObj.destroy();
                    miniIndustryChartObj = new Chart(ctxMiniInd, {
                        type: 'bar',
                        data: {
                            labels: indLabels.slice(0, 6),
                            datasets: [{
                                label: 'Savings ($ Millions)',
                                data: indValues.slice(0, 6),
                                backgroundColor: '#4f46e5',
                                borderRadius: 6
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: { display: false }
                            },
                            scales: {
                                x: { grid: { display: false }, ticks: { color: textColor, font: { size: 10 } } },
                                y: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 10 } } }
                            }
                        }
                    });
                }
            }

            // Clean & Instanciate Analytics Tab Charts (Tab 3)
            if (currentTab === 'analytics') {
                const ctxRoiCountry = document.getElementById('roiCountryChart');
                if (ctxRoiCountry) {
                    if (roiCountryChartObj) roiCountryChartObj.destroy();
                    roiCountryChartObj = new Chart(ctxRoiCountry, {
                        type: 'bar',
                        data: {
                            labels: countryLabels.slice(0, 8),
                            datasets: [{
                                label: 'Average ROI (%)',
                                data: countryValues.slice(0, 8),
                                backgroundColor: '#14b8a6',
                                borderRadius: 6
                            }]
                        },
                        options: {
                            indexAxis: 'y',
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: { display: false }
                            },
                            scales: {
                                x: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 10 } } },
                                y: { grid: { display: false }, ticks: { color: textColor, font: { size: 10 } } }
                            }
                        }
                    });
                }

                const ctxDeptFin = document.getElementById('deptFinancialsChart');
                if (ctxDeptFin) {
                    if (deptFinancialsChartObj) deptFinancialsChartObj.destroy();
                    deptFinancialsChartObj = new Chart(ctxDeptFin, {
                        type: 'bar',
                        data: {
                            labels: deptFinanceLabels.slice(0, 7),
                            datasets: [
                                {
                                    label: 'Budget ($M)',
                                    data: deptBudgetValues.slice(0, 7),
                                    backgroundColor: '#94a3b8',
                                    borderRadius: 4
                                },
                                {
                                    label: 'Savings ($M)',
                                    data: deptSavingsValues.slice(0, 7),
                                    backgroundColor: '#6366f1',
                                    borderRadius: 4
                                }
                            ]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: { labels: { color: textColor, font: { size: 10 } } }
                            },
                            scales: {
                                x: { grid: { display: false }, ticks: { color: textColor, font: { size: 10 } } },
                                y: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 10 } } }
                            }
                        }
                    });
                }

                const ctxStatus = document.getElementById('statusDonutChart');
                if (ctxStatus) {
                    if (statusDonutChartObj) statusDonutChartObj.destroy();
                    statusDonutChartObj = new Chart(ctxStatus, {
                        type: 'pie',
                        data: {
                            labels: Object.keys(statusCounts),
                            datasets: [{
                                data: Object.values(statusCounts),
                                backgroundColor: ['#10b981', '#0ea5e9', '#f59e0b', '#64748b'],
                                borderWidth: isDark ? 2 : 1,
                                borderColor: isDark ? '#1e293b' : '#ffffff'
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    position: 'bottom',
                                    labels: { color: textColor, font: { size: 10 }, boxWidth: 10 }
                                }
                            }
                        }
                    });
                }

                const ctxAiRoi = document.getElementById('aiRoiPremiumChart');
                if (ctxAiRoi) {
                    if (aiRoiPremiumChartObj) aiRoiPremiumChartObj.destroy();
                    aiRoiPremiumChartObj = new Chart(ctxAiRoi, {
                        type: 'bar',
                        data: {
                            labels: ['AI Enabled', 'Traditional RPA'],
                            datasets: [{
                                label: 'Average ROI (%)',
                                data: aiROIValues,
                                backgroundColor: ['#a855f7', '#64748b'],
                                borderRadius: 6,
                                barWidth: 30
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: { display: false }
                            },
                            scales: {
                                x: { grid: { display: false }, ticks: { color: textColor, font: { size: 10 } } },
                                y: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 10 } } }
                            }
                        }
                    });
                }

                const ctxCloud = document.getElementById('cloudDeploymentChart');
                if (ctxCloud) {
                    if (cloudDeploymentChartObj) cloudDeploymentChartObj.destroy();
                    cloudDeploymentChartObj = new Chart(ctxCloud, {
                        type: 'doughnut',
                        data: {
                            labels: ['Cloud Infrastructure', 'On-Premise Host'],
                            datasets: [{
                                data: [cloudCounts.Yes, cloudCounts.No],
                                backgroundColor: ['#2563eb', '#94a3b8'],
                                borderWidth: isDark ? 2 : 1,
                                borderColor: isDark ? '#1e293b' : '#ffffff'
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    position: 'bottom',
                                    labels: { color: textColor, font: { size: 10 }, boxWidth: 10 }
                                }
                            }
                        }
                    });
                }
            }
        }

        // DETAIL MODAL LOGIC
        function openProjectModal(p) {
            document.getElementById('modalProjectName').textContent = p.project_name;
            document.getElementById('modalProjectId').textContent = \`ID: \${p.project_id} | Co: \${p.company_id}\`;
            document.getElementById('modalDept').textContent = p.department || '-';
            document.getElementById('modalIndustry').textContent = p.industry || '-';
            document.getElementById('modalAutoType').textContent = p.automation_type || '-';
            document.getElementById('modalPartner').textContent = p.implementation_partner || '-';
            document.getElementById('modalCountry').textContent = p.country || '-';
            
            // Status Tag styling
            const statusEl = document.getElementById('modalStatus');
            statusEl.textContent = p.project_status;
            statusEl.className = 'inline-block text-xs font-semibold px-2.5 py-1 rounded-full mt-0.5 ';
            if (p.project_status === 'Completed') {
                statusEl.classList.add('bg-green-100', 'text-green-800', 'dark:bg-green-950/40', 'dark:text-green-300');
            } else if (p.project_status === 'Active') {
                statusEl.classList.add('bg-sky-100', 'text-sky-800', 'dark:bg-sky-950/40', 'dark:text-sky-300');
            } else if (p.project_status === 'On Hold') {
                statusEl.classList.add('bg-amber-100', 'text-amber-800', 'dark:bg-amber-950/40', 'dark:text-amber-300');
            } else {
                statusEl.classList.add('bg-slate-100', 'text-slate-800', 'dark:bg-slate-850/40', 'dark:text-slate-300');
            }

            document.getElementById('modalStartDate').textContent = p.start_date || '-';
            document.getElementById('modalCompletionDate').textContent = p.completion_date || 'Ongoing';

            document.getElementById('modalBudget').textContent = \`\$\${p.budget_usd.toLocaleString()}\`;
            document.getElementById('modalSavings').textContent = \`\$\${p.annual_savings_usd.toLocaleString()}\`;
            
            const roiEl = document.getElementById('modalROI');
            roiEl.textContent = \`\${p.roi_percent}%\`;
            if (p.roi_percent >= 100) {
                roiEl.className = 'text-base font-black text-green-600 dark:text-green-400';
            } else {
                roiEl.className = 'text-base font-black text-teal-600 dark:text-teal-400';
            }

            document.getElementById('modalRobots').textContent = p.robots_deployed.toLocaleString();
            document.getElementById('modalAI').textContent = p.ai_enabled;
            document.getElementById('modalCloud').textContent = p.cloud_deployment === 'Yes' ? 'Cloud' : 'On-Prem';
            document.getElementById('modalHours').textContent = \`\${p.employee_hours_saved.toLocaleString()} hours\`;

            document.getElementById('projectDetailModal').classList.remove('hidden');
        }

        function closeModal() {
            document.getElementById('projectDetailModal').classList.add('hidden');
        }
    </script>
</body>
</html>`;
}
