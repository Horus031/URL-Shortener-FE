import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const location = useLocation();
  const currentPath =
    location.pathname.split("/")[2] == "analytics" ? "analytics" : "users";
  const [activeNav, setActiveNav] = useState(`${currentPath}`);

  const navItems = [
    { id: "analytics", label: "📊 Analytics", href: "/admin/analytics" },
    { id: "users", label: "👥 Users", href: "/admin/users" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              ⚡
            </div>
            <span className="font-bold text-xl text-foreground">
              Minilink Admin
            </span>
          </div>
          <Button variant="outline" size="sm">
            Logout
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card/50">
          <nav className="p-6 space-y-2">
            {navItems.map((item) => (
              <Link key={item.id} to={item.href}>
                <button
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeNav === item.id
                      ? "bg-primary text-primary-foreground font-medium"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {item.label}
                </button>
              </Link>
            ))}
          </nav>

          <div className="border-t border-border p-6">
            <Link to="/dashboard">
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                size="sm"
              >
                ← Back to Dashboard
              </Button>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
