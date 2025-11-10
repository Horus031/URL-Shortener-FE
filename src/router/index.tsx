import React from "react";
import { Route, type RouteObject } from "react-router-dom";

const MainLayout = React.lazy(() => import("../layout/MainLayout"));

const HomePage = React.lazy(() => import("../pages/HomePage"));

const AuthLayout = React.lazy(() => import("../layout/AuthLayout"));

const LoginPage = React.lazy(() => import("../pages/AuthTemplate/LoginPage"));

const RegisterPage = React.lazy(
  () => import("../pages/AuthTemplate/RegisterPage")
);

const DashboardLayout = React.lazy(() => import("../layout/DashboardLayout"));

const DashboardPage = React.lazy(() => import("../pages/DashboardTemplate/DashboardPage"));

const LinkPage = React.lazy(() => import("../pages/DashboardTemplate/LinkPage"));

const AdminLayout = React.lazy(() => import("../layout/AdminLayout"));

const AnalyticsPage = React.lazy(() => import("../pages/AdminTemplate/AnalyticPage"));

const UsersPage = React.lazy(() => import("../pages/AdminTemplate/UserPage"));

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <MainLayout />,
    children: [{ path: "", element: <HomePage /> }],
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
    ],
  },

  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { path: "", element: <DashboardPage /> },
      { path: "links", element: <LinkPage /> },
    ]
  },

  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { path: "analytics", element: <AnalyticsPage /> },
      { path: "users", element: <UsersPage /> },
    ]
  },


];

export const generateRoutes = () => {
  return routes.map((route, index) => (
    <Route key={index} path={route.path} element={route.element} />
  ));
};
