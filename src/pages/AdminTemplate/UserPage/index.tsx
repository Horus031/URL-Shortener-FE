import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Ban, Search, Shield } from "lucide-react";
import { useState } from "react";

const users = [
  {
    id: 1,
    email: "user1@example.com",
    name: "John Doe",
    links: 12,
    clicks: 340,
    joined: "Dec 1, 2024",
    status: "active",
    role: "user",
  },
  {
    id: 2,
    email: "user2@example.com",
    name: "Jane Smith",
    links: 8,
    clicks: 210,
    joined: "Dec 5, 2024",
    status: "active",
    role: "user",
  },
  {
    id: 3,
    email: "user3@example.com",
    name: "Bob Johnson",
    links: 15,
    clicks: 520,
    joined: "Nov 20, 2024",
    status: "active",
    role: "premium",
  },
  {
    id: 4,
    email: "user4@example.com",
    name: "Alice Brown",
    links: 5,
    clicks: 89,
    joined: "Dec 10, 2024",
    status: "inactive",
    role: "user",
  },
  {
    id: 5,
    email: "user5@example.com",
    name: "Charlie Davis",
    links: 20,
    clicks: 1250,
    joined: "Nov 1, 2024",
    status: "active",
    role: "premium",
  },
];

const UserPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedUsers, setSelectedUsers] = useState<Set<number>>(new Set());

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "active" && user.status === "active") ||
      (filterStatus === "inactive" && user.status === "inactive");
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: "Total Users", value: users.length.toString() },
    {
      label: "Active This Week",
      value: users.filter((u) => u.status === "active").length.toString(),
    },
    {
      label: "Premium Users",
      value: users.filter((u) => u.role === "premium").length.toString(),
    },
  ];

  const handleToggleSelect = (id: number) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedUsers(newSelected);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          User Management
        </h1>
        <p className="text-muted-foreground">
          View and manage all registered users
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, i) => (
          <Card key={i} className="p-6 border border-border bg-card">
            <p className="text-xs text-muted-foreground uppercase font-semibold mb-2">
              {stat.label}
            </p>
            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="mb-6 flex gap-4 flex-wrap">
        <div className="flex-1 min-w-64 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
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
          <option value="all">All Users</option>
          <option value="active">Active Only</option>
          <option value="inactive">Inactive Only</option>
        </select>
      </div>

      <Card className="border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={
                      selectedUsers.size === filteredUsers.length &&
                      filteredUsers.length > 0
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedUsers(
                          new Set(filteredUsers.map((u) => u.id))
                        );
                      } else {
                        setSelectedUsers(new Set());
                      }
                    }}
                    className="rounded border border-border"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Email
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">
                  Links
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">
                  Clicks
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Joined
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedUsers.has(user.id)}
                        onChange={() => handleToggleSelect(user.id)}
                        className="rounded border border-border"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-foreground">{user.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-block px-2 py-1 rounded bg-muted text-foreground text-sm font-medium">
                        {user.links}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent font-bold text-sm">
                        {user.clicks}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          user.status === "active"
                            ? "bg-green-500/10 text-green-600"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {user.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          user.role === "premium"
                            ? "bg-accent/10 text-accent"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {user.role === "premium" ? "Premium" : "Free"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {user.joined}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 bg-transparent"
                        >
                          <Shield className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 text-destructive bg-transparent hover:bg-destructive/10"
                        >
                          <Ban className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={9}
                    className="px-6 py-8 text-center text-muted-foreground"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Selected Actions */}
      {selectedUsers.size > 0 && (
        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            {selectedUsers.size} users selected
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedUsers(new Set())}
          >
            Clear Selection
          </Button>
        </div>
      )}
    </div>
  );
};

export default UserPage;
