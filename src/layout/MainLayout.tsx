import { Outlet } from "react-router-dom";
import Header from "../components/shared/Header";

const MainLayout = () => {
  return (
    <main className="min-h-screen bg-linear-to-br from-background via-background to-muted/20 flex flex-col">
      <Header />

      <main className="flex-1 w-full h-fit py-30 px-20 mx-auto md:max-w-screen-2xl font-public">
        <Outlet />
      </main>

    </main>
  );
};

export default MainLayout;
