import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const clicksData = [
  { date: "Day 1", clicks: 120, users: 45, conversionRate: 2.4 },
  { date: "Day 2", clicks: 200, users: 65, conversionRate: 3.1 },
  { date: "Day 3", clicks: 150, users: 52, conversionRate: 2.8 },
  { date: "Day 4", clicks: 320, users: 98, conversionRate: 3.9 },
  { date: "Day 5", clicks: 280, users: 87, conversionRate: 3.5 },
  { date: "Day 6", clicks: 410, users: 125, conversionRate: 4.2 },
  { date: "Day 7", clicks: 350, users: 112, conversionRate: 3.8 },
];

const browserData = [
  { name: "Chrome", value: 45, color: "#f59e0b" },
  { name: "Safari", value: 25, color: "#3b82f6" },
  { name: "Firefox", value: 20, color: "#ef4444" },
  { name: "Others", value: 10, color: "#8b5cf6" },
];

const deviceData = [
  { name: "Mobile", value: 52 },
  { name: "Desktop", value: 40 },
  { name: "Tablet", value: 8 },
];

const topLinks = [
  {
    id: 1,
    short: "linkzap.co/proj1",
    clicks: 1250,
    users: 340,
    conversionRate: 4.2,
    trend: "+12%",
  },
  {
    id: 2,
    short: "linkzap.co/web",
    clicks: 890,
    users: 210,
    conversionRate: 3.8,
    trend: "+8%",
  },
  {
    id: 3,
    short: "linkzap.co/sale",
    clicks: 756,
    users: 189,
    conversionRate: 3.2,
    trend: "+15%",
  },
  {
    id: 4,
    short: "linkzap.co/docs",
    clicks: 634,
    users: 156,
    conversionRate: 2.9,
    trend: "+5%",
  },
];

const AnalyticPage = () => {
  const [dateRange, setDateRange] = useState("7days");
//   const [selectedMetric, setSelectedMetric] = useState("clicks");

  const kpiStats = [
    {
      label: "Total Clicks",
      value: "14,234",
      change: "+12%",
      color: "text-blue-600",
    },
    {
      label: "Active Users",
      value: "1,234",
      change: "+8%",
      color: "text-green-600",
    },
    {
      label: "Total Links",
      value: "3,456",
      change: "+15%",
      color: "text-purple-600",
    },
    {
      label: "Avg Clicks/Day",
      value: "2,031",
      change: "+5%",
      color: "text-orange-600",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header with Controls */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Analytics Dashboard
          </h1>
          <p className="text-muted-foreground">
            Track overall platform performance and user engagement
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors flex items-center gap-2"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Last Year</option>
          </select>
          <Button variant="outline" size="sm" className="bg-transparent gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {kpiStats.map((kpi, i) => (
          <Card
            key={i}
            className="p-6 border border-border bg-card hover:border-accent/50 transition-colors"
          >
            <p className="text-xs text-muted-foreground uppercase font-semibold mb-2">
              {kpi.label}
            </p>
            <p className="text-3xl font-bold text-foreground mb-2">
              {kpi.value}
            </p>
            <div className="flex items-center gap-1">
              <TrendingUp className={`w-4 h-4 ${kpi.color}`} />
              <p className={`text-xs font-medium ${kpi.color}`}>
                {kpi.change} vs last period
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Clicks and Users Over Time */}
        <Card className="p-6 border border-border bg-card">
          <h3 className="font-bold text-foreground mb-4">
            Performance Metrics
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={clicksData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="clicks"
                fill="var(--accent)"
                radius={[8, 8, 0, 0]}
              />
              <Bar
                dataKey="users"
                fill="var(--primary)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Browser Distribution */}
        <Card className="p-6 border border-border bg-card">
          <h3 className="font-bold text-foreground mb-4">
            Browser Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={browserData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {browserData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Device Distribution */}
        <Card className="p-6 border border-border bg-card">
          <h3 className="font-bold text-foreground mb-4">
            Device Type Distribution
          </h3>
          <div className="space-y-4">
            {deviceData.map((device, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {device.name}
                  </span>
                  <span className="text-sm font-bold text-accent">
                    {device.value}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-accent rounded-full h-2 transition-all"
                    style={{ width: `${device.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6 border border-border bg-card">
          <h3 className="font-bold text-foreground mb-4">Key Insights</h3>
          <div className="space-y-3">
            {[
              {
                label: "Avg Click Rate",
                value: "3.4%",
                insight: "Peak on Day 6",
              },
              {
                label: "Mobile Traffic",
                value: "52%",
                insight: "Growing trend",
              },
              { label: "User Retention", value: "78%", insight: "Above avg" },
              { label: "Response Time", value: "124ms", insight: "Optimal" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex items-between justify-between p-3 bg-muted/50 rounded-lg"
              >
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {stat.label}
                  </p>
                  <p className="font-bold text-foreground">{stat.value}</p>
                </div>
                <span className="text-xs text-accent font-medium">
                  {stat.insight}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Links */}
      <Card className="border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="font-bold text-foreground">Top Performing Links</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Short Link
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                  Total Clicks
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                  Unique Users
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                  Conversion
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {topLinks.map((link) => (
                <tr
                  key={link.id}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <p className="font-mono font-bold text-accent text-sm">
                      {link.short}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm">
                      {link.clicks}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="text-sm font-medium text-foreground">
                      {link.users}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="text-sm font-medium text-foreground">
                      {link.conversionRate}%
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="text-sm font-medium text-green-600">
                      {link.trend}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AnalyticPage;
