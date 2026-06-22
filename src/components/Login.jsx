import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from './AuthLayout';
import axios from "axios"
import Cookies from "js-cookie";
import { toast } from 'sonner';
import apiClient from "../services/apiClient";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    return newErrors;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const response = await apiClient.post("/auth/login", formData);
      if (response.status === 200) {
        const { token, ...userData } = response.data;
        Cookies.set("token", token, {
          expires: 7,
          secure: true,
          sameSite: "Strict",
        });
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", token);
        toast.success("Login Success!")
        navigate("/opportunities");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response.data.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthLayout>
      <div className="w-full max-w-[420px] bg-white dark:bg-slate-900 p-10 rounded-[1.5rem] shadow-xl border border-slate-200 dark:border-slate-800 backdrop-blur-md">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
          <p className="text-slate-500 dark:text-slate-400">Please enter your details to sign in.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-5 relative">
            <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/15 transition-all`}
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email}</span>}
          </div>

          <div className="mb-5 relative">
            <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100" htmlFor="password">Password</label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className={`w-full px-4 py-3 rounded-lg border ${errors.password ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/15 transition-all`}
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
            <button
              type="button"
              className="absolute right-4 top-10 text-slate-500 hover:text-brand-primary transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && <span className="text-red-500 text-xs mt-1 block">{errors.password}</span>}
          </div>

          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary" />
              <label htmlFor="remember" className="text-sm text-slate-500 dark:text-slate-400 cursor-pointer select-none">Remember for 30 days</label>
            </div>
            <a href="#" className="text-sm font-medium text-brand-primary hover:text-brand-hover transition-colors">Forgot password?</a>
          </div>

          <button type="submit" className="w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white bg-brand-primary hover:bg-brand-hover shadow-sm hover:shadow-md hover:-translate-y-px transition-all disabled:opacity-70 disabled:cursor-not-allowed" disabled={isLoading}>
            {isLoading && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>}
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="flex items-center text-center my-6 text-sm text-slate-500 dark:text-slate-400 before:flex-1 before:border-b before:border-slate-200 dark:before:border-slate-700 before:mr-4 after:flex-1 after:border-b after:border-slate-200 dark:after:border-slate-700 after:ml-4">
          or sign in with
        </div>

        <p className="text-center mt-6 text-sm text-slate-500 dark:text-slate-400">
          Don't have an account? <Link to="/register" className="font-medium text-brand-primary hover:text-brand-hover transition-colors">Sign up</Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;