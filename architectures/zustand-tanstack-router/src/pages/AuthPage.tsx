import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { login, register } from "../api/auth.api";
import { useAuthStore } from "../store/authStore";

const AuthPage = () => {
  const setToken = useAuthStore((state) => state.setToken);
  const token = useAuthStore((state) => state.token);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", mobile: "", password: "" });
  const [message, setMessage] = useState("");

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (nextToken) => {
      setToken(nextToken);
      setMessage("Login successful.");
      setLoginForm({ email: "", password: "" });
    },
    onError: (error: Error) => setMessage(error.message),
  });

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: () => {
      setMessage("Registration successful. Please login.");
      setRegisterForm({ name: "", email: "", mobile: "", password: "" });
    },
    onError: (error: Error) => setMessage(error.message),
  });

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h4 mb-0">Authentication</h1>
          <span className={`badge ${token ? "text-bg-success" : "text-bg-secondary"}`}>
            {token ? "Logged In" : "Logged Out"}
          </span>
        </div>

        {message && <div className="alert alert-info">{message}</div>}

        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <h2 className="h6">Register</h2>
            <form
              className="d-grid gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                registerMutation.mutate(registerForm);
              }}
            >
              <input className="form-control" placeholder="Name" value={registerForm.name} onChange={(e) => setRegisterForm((p) => ({ ...p, name: e.target.value }))} />
              <input className="form-control" placeholder="Email" value={registerForm.email} onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))} />
              <input className="form-control" placeholder="Mobile" value={registerForm.mobile} onChange={(e) => setRegisterForm((p) => ({ ...p, mobile: e.target.value }))} />
              <input className="form-control" placeholder="Password" type="password" value={registerForm.password} onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))} />
              <button className="btn btn-primary" disabled={registerMutation.isPending}>
                {registerMutation.isPending ? "Registering..." : "Register"}
              </button>
            </form>
          </div>

          <div className="col-12 col-lg-6">
            <h2 className="h6">Login</h2>
            <form
              className="d-grid gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                loginMutation.mutate(loginForm);
              }}
            >
              <input className="form-control" placeholder="Email" value={loginForm.email} onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))} />
              <input className="form-control" placeholder="Password" type="password" value={loginForm.password} onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))} />
              <button className="btn btn-success" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthPage;