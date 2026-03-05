import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { setToken } from "../features/auth/authSlice";
import { useLoginMutation, useRegisterMutation } from "../services/authApi";

const AuthPage = () => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const [login, loginState] = useLoginMutation();
  const [register, registerState] = useRegisterMutation();

  const onLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const response = await login(loginForm).unwrap();
      dispatch(setToken(response.token));
      setMessage("Login successful.");
      setLoginForm({ email: "", password: "" });
    } catch (error) {
      setMessage((error as Error).message);
    }
  };

  const onRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await register(registerForm).unwrap();
      setMessage("Registration successful. Please login.");
      setRegisterForm({ name: "", email: "", mobile: "", password: "" });
    } catch (error) {
      setMessage((error as Error).message);
    }
  };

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
            <form className="d-grid gap-2" onSubmit={onRegister}>
              <input className="form-control" placeholder="Name" value={registerForm.name} onChange={(e) => setRegisterForm((p) => ({ ...p, name: e.target.value }))} />
              <input className="form-control" placeholder="Email" value={registerForm.email} onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))} />
              <input className="form-control" placeholder="Mobile" value={registerForm.mobile} onChange={(e) => setRegisterForm((p) => ({ ...p, mobile: e.target.value }))} />
              <input className="form-control" placeholder="Password" type="password" value={registerForm.password} onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))} />
              <button className="btn btn-primary" disabled={registerState.isLoading}>
                {registerState.isLoading ? "Registering..." : "Register"}
              </button>
            </form>
          </div>

          <div className="col-12 col-lg-6">
            <h2 className="h6">Login</h2>
            <form className="d-grid gap-2" onSubmit={onLogin}>
              <input className="form-control" placeholder="Email" value={loginForm.email} onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))} />
              <input className="form-control" placeholder="Password" type="password" value={loginForm.password} onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))} />
              <button className="btn btn-success" disabled={loginState.isLoading}>
                {loginState.isLoading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthPage;