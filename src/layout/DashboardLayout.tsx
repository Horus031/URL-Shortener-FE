import Header from "@/components/shared/Header";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  const [activeNav, setActiveNav] = useState("shorten");

  const navItems = [
    { id: "shorten", label: "Shorten URL", href: "/dashboard" },
    { id: "links", label: "My Links", href: "/dashboard/links" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header/>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card/50">
          <nav className="p-6 flex flex-col gap-4">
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

          {/* Admin Section */}
          <div className="border-t border-border p-6">
            <h3 className="text-xs font-bold text-muted-foreground uppercase mb-3">
              Admin
            </h3>
            <Link to="/admin/analytics">
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                size="sm"
              >
                Analytics Dashboard
              </Button>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6"><Outlet/></main>
      </div>
    </div>
  );
};

export default DashboardLayout;
