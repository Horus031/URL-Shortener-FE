// ...existing code...
import { getAllUrls } from "@/api/requests/url";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { User } from "@/types/user";
import { useQuery } from "@tanstack/react-query";
import { Check, Copy, Search } from "lucide-react";
import { useState, useMemo } from "react";
// ...existing code...

const LinkPage = () => {
  const storedUser: User = JSON.parse(localStorage.getItem("user") ?? "null");
  const { data } = useQuery({
    queryKey: ["links"],
    queryFn: () => getAllUrls(1, undefined, storedUser.userId),
  })

  // normalize raw api data and ensure createdAt is a Date
  const allLinks = useMemo(() => {
    const raw = data?.links || [];
    return raw.map((l) => ({
      ...l,
      createdAt: l.createdAt ? new Date(l.createdAt) : new Date(0),
    }));
  }, [data]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("created");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedLinks, setSelectedLinks] = useState<Set<number>>(new Set());

  // filtered + sorted view based on searchTerm and sortBy
  const displayLinks = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    let filtered = allLinks;
    if (term) {
      filtered = filtered.filter((link) => {
        const short = (link.shortCode || "").toString().toLowerCase();
        const original = (link.originalUrl || "").toString().toLowerCase();
        return short.includes(term) || original.includes(term);
      });
    }

    if (sortBy === "created") {
      return filtered.slice().sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    if (sortBy === "clicks") {
      return filtered.slice().sort((a, b) => (b.clickCount || 0) - (a.clickCount || 0));
    }

    return filtered;
  }, [allLinks, searchTerm, sortBy]);

  const handleCopy = (short: string, id: string) => {
    navigator.clipboard.writeText(`https://localhost:5001/Url/${short}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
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
          { label: "Total Links", value: allLinks.length.toString() },
          { label: "Total Clicks", value: allLinks.reduce((total: number, link) => total + (link.clickCount || 0), 0).toString() },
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
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {displayLinks.length > 0 ? (
                displayLinks.map((link) => (
                  <tr
                    key={link.shortCode}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <p className="font-mono font-bold text-accent text-sm">
                          {link.shortCode}
                        </p>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0"
                          onClick={() => handleCopy(link.shortCode, link.shortCode)}
                        >
                          {copiedId === link.shortCode ? (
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
                        title={link.originalUrl}
                      >
                        {link.originalUrl}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm">
                        {link.clickCount}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600`}
                      >
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {link.createdAt instanceof Date ? link.createdAt.toLocaleString() : new Date(link.createdAt).toLocaleString()}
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
// ...existing code...