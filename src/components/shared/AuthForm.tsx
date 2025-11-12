import React, { useState } from "react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

type Mode = "login" | "register";

interface Props {
  mode?: Mode;
  onSubmit?: (data: Record<string, string>) => void;
}

const AuthForm: React.FC<Props> = ({ mode = "login", onSubmit }) => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((es) => ({ ...es, [name]: "" }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.email) nextErrors.email = "Email is required";
    if (!form.password) nextErrors.password = "Password is required";

    if (mode === "register") {
      if (!form.firstName) nextErrors.firstName = "First name is required";
      if (!form.lastName) nextErrors.lastName = "Last name is required";
      if (!form.phone) nextErrors.phone = "Phone number is required";
      if (!form.confirmPassword)
        nextErrors.confirmPassword = "Confirm your password";
      if (
        form.password &&
        form.confirmPassword &&
        form.password !== form.confirmPassword
      )
        nextErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: Record<string, string> = {
      email: form.email,
      password: form.password,
    };

    if (mode === "register") {
      payload.firstName = form.firstName;
      payload.lastName = form.lastName;
      payload.phone = form.phone;
      payload.confirmPassword = form.confirmPassword;
    }

    // expose data to parent if provided, otherwise just log
    if (onSubmit) onSubmit(payload);
    else console.log(`${mode} submit`, payload);
  };

  return (
    <Card className="p-8 border border-border bg-card shadow-lg">
      <div className="mb-8 text-center">
        <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto mb-4">
          ⚡
        </div>
        <h1 className="text-2xl font-bold text-foreground">{mode === "login" ? "Welcome Back" : "Create Account"}</h1>
        <p className="text-muted-foreground text-sm mt-2">
          {mode === "login" ? "Sign in to your Minilink account" : "Join Minilink and start shortening URLs"}
        </p>
      </div>

      <form
        className="space-y-4"
        onSubmit={handleSubmit}
        style={{ maxWidth: 420 }}
        noValidate
      >
        {mode === "register" && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
              <Input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First name"
                className="w-full"
              />
              {errors.firstName && (
                <div style={{ color: "red" }}>{errors.firstName}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
              <Input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Last name"
                className="w-full"
              />
              {errors.lastName && (
                <div style={{ color: "red" }}>{errors.lastName}</div>
              )}
            </div>
          </div>
        )}

        {mode === "register" && (
          <div style={{ marginBottom: 12 }}>
            <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
            <Input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone number"
              className="w-full"
            />
            {errors.phone && <div style={{ color: "red" }}>{errors.phone}</div>}
          </div>
        )}

        <div style={{ marginBottom: 12 }}>
          <label className="block text-sm font-medium text-foreground mb-2">
            Email
          </label>
          <Input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full"
          />
          {errors.email && <div className="text-red-500">{errors.email}</div>}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label className="block text-sm font-medium text-foreground mb-2">
            Password
          </label>
          <Input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full"
          />
          {errors.password && (
            <div style={{ color: "red" }}>{errors.password}</div>
          )}
        </div>

        {mode === "register" && (
          <div style={{ marginBottom: 12 }}>
            <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
            <Input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              className="w-full"
            />
            {errors.confirmPassword && (
              <div style={{ color: "red" }}>{errors.confirmPassword}</div>
            )}
          </div>
        )}

        <div style={{ marginTop: 8 }}>
          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-6"
          >
            {mode === "login" ? "Login" : "Register"}
          </Button>
        </div>
      </form>

      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-center text-muted-foreground text-sm">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <Link
            to={mode === "login" ? "/auth/register" : "/auth/login"}
            className="text-primary hover:underline font-medium"
          >
            {mode === "login" ? "Sign up" : "Login"}
          </Link>
        </p>
      </div>
    </Card>
  );
};

export default AuthForm;