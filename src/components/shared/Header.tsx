import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import type { User } from "@/types/user";

const Header = () => {
  const storedUser: User = JSON.parse(localStorage.getItem("user") ?? "null");

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            ⚡
          </div>
          <span className="font-bold text-xl text-foreground">Minilink</span>
        </div>
        <div className="flex items-center gap-4">
          {storedUser?.accessToken ? (
            <Button onClick={handleLogout}>Logout</Button>
          ) : (
            <>
              <Link to="/auth/login">
                <Button variant="ghost" className="cursor-pointer">
                  Login
                </Button>
              </Link>
              <Link to="/auth/register">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
