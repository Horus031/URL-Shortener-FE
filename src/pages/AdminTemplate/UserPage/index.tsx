import { getAllUsers } from "@/api/requests/user";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useState, useMemo } from "react";
import type { UserInfo } from "@/types/user";

const UserPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // repurposed to phone filter: all / withPhone / withoutPhone
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());

  const { data } = useQuery({
    queryKey: ["users"],
    queryFn: () => getAllUsers(),
  });

  const users: UserInfo[] = useMemo(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const maybeUsers = (data as any).users ?? (data as any).data?.users;
    if (Array.isArray(maybeUsers)) return maybeUsers;
    if (typeof data === "object") {
      const vals = Object.values(data);
      const arr = vals.find((v) => Array.isArray(v));
      if (Array.isArray(arr)) return arr as UserInfo[];
    }
    return [];
  }, [data]);

  const filteredUsers = users.filter((u) => {
    const name = `${u.firstName} ${u.lastName}`.trim().toLowerCase();
    const term = searchTerm.trim().toLowerCase();
    const matchesSearch =
      name.includes(term) || u.email.toLowerCase().includes(term);

    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "withPhone" && !!u.phoneNumber) ||
      (filterStatus === "withoutPhone" && !u.phoneNumber);

    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: "Total Users", value: users.length.toString() },
    {
      label: "With Phone",
      value: users.filter((u) => !!u.phoneNumber).length.toString(),
    },
    {
      label: "Without Phone",
      value: users.filter((u) => !u.phoneNumber).length.toString(),
    },
  ];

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
          <option value="withPhone">With Phone</option>
          <option value="withoutPhone">Without Phone</option>
        </select>
      </div>

      <Card className="border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">
                  Phone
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
                      <p className="font-medium text-foreground">{`${user.firstName} ${user.lastName}`}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-muted-foreground">
                        {user.phoneNumber ?? "-"}
                      </p>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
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
