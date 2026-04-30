import { useEffect, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { login, register } from "../api/auth";
import { useAuthStore } from "../store/authStore";

const loginSchema = z.object({
  identifier: z.string().min(1, "Email or phone is required"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean(),
});

const registerSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phoneNumber: z.string().optional(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/, "Include uppercase, number, special char"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
}).refine((data) => Boolean(data.email || data.phoneNumber), {
  message: "Provide email or phone number",
  path: ["email"],
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/contacts");
    }
  }, [isAuthenticated, navigate]);

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: "", password: "", rememberMe: false },
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onLoginSubmit = loginForm.handleSubmit(async (values) => {
    setErrorMessage("");
    try {
      const result = await login(values);
      setAuth({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        user: result.user,
      });
      navigate("/contacts");
    } catch {
      setErrorMessage("Login failed. Check your credentials.");
    }
  });

  const onRegisterSubmit = registerForm.handleSubmit(async (values) => {
    setErrorMessage("");
    try {
      const result = await register({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email || undefined,
        phoneNumber: values.phoneNumber || undefined,
        password: values.password,
        confirmPassword: values.confirmPassword,
      });
      setAuth({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        user: result.user,
      });
      navigate("/contacts");
    } catch {
      setErrorMessage("Registration failed. Verify your details.");
    }
  });

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-logo">Nexus</h1>
        <p className="auth-tagline">Your contacts. Organized.</p>
        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === "register" ? "active" : ""}`}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>
        {mode === "login" ? (
          <form className="auth-form" onSubmit={onLoginSubmit}>
            <label className="form-group">
              <span className="form-label">Email or Phone</span>
              <input className="form-input" placeholder="you@example.com" {...loginForm.register("identifier")} />
            </label>
            <label className="form-group">
              <span className="form-label">Password</span>
              <input className="form-input" type="password" placeholder="********" {...loginForm.register("password")} />
            </label>
            <label className="remember-me">
              <input type="checkbox" {...loginForm.register("rememberMe")} />
              <span>Remember me</span>
            </label>
            <button className="btn-primary auth-submit" type="submit" disabled={loginForm.formState.isSubmitting}>
              {loginForm.formState.isSubmitting ? "Signing in..." : "Continue"}
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={onRegisterSubmit}>
            <div className="auth-grid">
              <label className="form-group">
                <span className="form-label">First Name</span>
                <input className="form-input" {...registerForm.register("firstName")} />
              </label>
              <label className="form-group">
                <span className="form-label">Last Name</span>
                <input className="form-input" {...registerForm.register("lastName")} />
              </label>
            </div>
            <label className="form-group">
              <span className="form-label">Email</span>
              <input className="form-input" placeholder="you@example.com" {...registerForm.register("email")} />
            </label>
            <label className="form-group">
              <span className="form-label">Phone</span>
              <input className="form-input" placeholder="+1 555 000 0000" {...registerForm.register("phoneNumber")} />
            </label>
            <label className="form-group">
              <span className="form-label">Password</span>
              <input className="form-input" type="password" {...registerForm.register("password")} />
            </label>
            <label className="form-group">
              <span className="form-label">Confirm Password</span>
              <input className="form-input" type="password" {...registerForm.register("confirmPassword")} />
            </label>
            <button className="btn-primary auth-submit" type="submit" disabled={registerForm.formState.isSubmitting}>
              {registerForm.formState.isSubmitting ? "Creating account..." : "Create Account"}
            </button>
          </form>
        )}
        {errorMessage ? <p className="form-error">{errorMessage}</p> : null}
      </div>
    </div>
  );
}
