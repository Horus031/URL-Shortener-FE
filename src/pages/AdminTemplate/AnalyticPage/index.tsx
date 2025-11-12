import { getAnalyticsOverview } from "@/api/requests/analytic";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { stringToColor } from "@/utils/stringToColor";
import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import { useMemo } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";


const AnalyticPage = () => {
  //   const [selectedMetric, setSelectedMetric] = useState("clicks");
  const { data } = useQuery({
    queryKey: ["analytics"],
    queryFn: () => getAnalyticsOverview(),
  });

  const pieData = useMemo(() => {
    const browsers = data?.browsers || [];
    return browsers.map((b, i: number) => {
      const name = b.browser || `Unknown ${i}`;
      // prefer provided percentage, otherwise compute from clicks and totalClicks
      const percentage =
        typeof b.percentage === "number"
          ? Number(b.percentage.toFixed(1))
          : data?.totalClicks
          ? Number(((b.clicks / data.totalClicks) * 100).toFixed(1))
          : 0;
      return { name, value: percentage, color: stringToColor(name) };
    });
  }, [data]);

  const kpiStats = [
    {
      label: "Total Clicks",
    },
    {
      label: "Total Links",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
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
          <Button variant="outline" size="sm" className="bg-transparent gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-center w-full gap-8">
        {/* KPI Cards */}
        <div className="flex flex-col justify-between gap-4 w-full">
          {kpiStats.map((kpi, i) => (
            <Card
              key={i}
              className="p-6 border border-border h-full bg-card hover:border-accent/50 transition-colors"
            >
              <p className="text-xs text-muted-foreground uppercase font-semibold mb-2">
                {kpi.label}
              </p>
              <p className="text-3xl font-bold text-foreground mb-2">
                {kpi.label === "Total Clicks"
                  ? data?.totalClicks
                  : data?.totalLinks}
              </p>
            </Card>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="w-full">
          {/* Browser Distribution */}
          <Card className="p-6 border border-border bg-card">
            <h3 className="font-bold text-foreground mb-4">
              Browser Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => `${val}%`} />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Device Distribution */}
          {/* <Card className="p-6 border border-border bg-card">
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
        </Card> */}

          {/* Quick Stats */}
          {/* <Card className="p-6 border border-border bg-card">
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
        </Card> */}
        </div>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data?.topLinks.map((link) => (
                <tr
                  key={link.shortCode}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <p className="font-mono font-bold text-accent text-sm">
                      {`https://localhost:5001/Url/${link.shortCode}`}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm">
                      {link.clicks}
                    </span>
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
