import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BarChart3, Check, Copy, Edit2, Search, Trash2 } from "lucide-react";
import { useState } from "react";

const LinkPage = () => {
  const [links, setLinks] = useState([
    {
      id: 1,
      short: "linkzap.co/proj1",
      long: "https://github.com/my-project",
      clicks: 42,
      created: "Dec 15, 2024",
      active: true,
      category: "Projects",
    },
    {
      id: 2,
      short: "linkzap.co/web",
      long: "https://mywebsite.com/about",
      clicks: 128,
      created: "Dec 10, 2024",
      active: true,
      category: "Personal",
    },
    {
      id: 3,
      short: "linkzap.co/sale",
      long: "https://mystore.com/holiday-sale",
      clicks: 234,
      created: "Dec 1, 2024",
      active: false,
      category: "Marketing",
    },
    {
      id: 4,
      short: "linkzap.co/docs",
      long: "https://documentation.example.com",
      clicks: 89,
      created: "Nov 28, 2024",
      active: true,
      category: "Documentation",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("created");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [selectedLinks, setSelectedLinks] = useState<Set<number>>(new Set());

  // Filter and search logic
  const filteredLinks = links
    .filter((link) => {
      const matchesSearch =
        link.short.toLowerCase().includes(searchTerm.toLowerCase()) ||
        link.long.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        filterStatus === "all" ||
        (filterStatus === "active" && link.active) ||
        (filterStatus === "inactive" && !link.active);
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "clicks") return b.clicks - a.clicks;
      if (sortBy === "created")
        return new Date(b.created).getTime() - new Date(a.created).getTime();
      return 0;
    });

  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);
  const avgClicks = Math.round(totalClicks / links.length);
  const totalActive = links.filter((link) => link.active).length;

  const handleCopy = (short: string, id: number) => {
    navigator.clipboard.writeText(short);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleToggleSelect = (id: number) => {
    const newSelected = new Set(selectedLinks);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedLinks(newSelected);
  };

  const handleDeleteLink = (id: number) => {
    setLinks(links.filter((link) => link.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">My Links</h1>
        <p className="text-muted-foreground">
          Manage and track all your shortened URLs
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Links", value: links.length.toString() },
          { label: "Total Clicks", value: totalClicks.toString() },
          { label: "Avg Clicks/Link", value: avgClicks.toString() },
          { label: "Active Links", value: totalActive.toString() },
        ].map((stat, i) => (
          <Card key={i} className="p-4 border border-border bg-card">
            <p className="text-xs text-muted-foreground uppercase font-semibold mb-2">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="mb-6 space-y-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by short URL or original link..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
          >
            <option value="all">All Links</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors"
          >
            <option value="created">Newest First</option>
            <option value="clicks">Most Clicked</option>
          </select>
        </div>
      </div>

      {/* Links Table */}
      <Card className="border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={
                      selectedLinks.size === filteredLinks.length &&
                      filteredLinks.length > 0
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedLinks(
                          new Set(filteredLinks.map((l) => l.id))
                        );
                      } else {
                        setSelectedLinks(new Set());
                      }
                    }}
                    className="rounded border border-border"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Short Link
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Original URL
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">
                  Clicks
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Created
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredLinks.length > 0 ? (
                filteredLinks.map((link) => (
                  <tr
                    key={link.id}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedLinks.has(link.id)}
                        onChange={() => handleToggleSelect(link.id)}
                        className="rounded border border-border"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <p className="font-mono font-bold text-accent text-sm">
                          {link.short}
                        </p>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0"
                          onClick={() => handleCopy(link.short, link.id)}
                        >
                          {copiedId === link.id ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p
                        className="text-sm text-muted-foreground truncate max-w-md"
                        title={link.long}
                      >
                        {link.long}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm">
                        {link.clicks}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          link.active
                            ? "bg-green-500/10 text-green-600"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {link.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {link.created}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 bg-transparent"
                        >
                          <BarChart3 className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 bg-transparent"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 text-destructive bg-transparent hover:bg-destructive/10"
                          onClick={() => handleDeleteLink(link.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-8 text-center text-muted-foreground"
                  >
                    No links found matching your criteria
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Selected Actions */}
      {selectedLinks.size > 0 && (
        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            {selectedLinks.size} links selected
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedLinks(new Set())}
          >
            Clear Selection
          </Button>
        </div>
      )}
    </div>
  );
};

export default LinkPage;
