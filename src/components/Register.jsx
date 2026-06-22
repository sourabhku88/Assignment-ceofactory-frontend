import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

import AuthLayout from './AuthLayout';
import { toast } from 'sonner';
import axios from 'axios';
import apiClient from '../services/apiClient';

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', confirmPassword: '', terms: false
  });
  const [errors, setErrors] = useState({});

  const getPasswordStrength = (pass) => {
    let strength = 0;
    if (pass.length > 5) strength += 1;
    if (pass.length > 8) strength += 1;
    if (/[A-Z]/.test(pass)) strength += 1;
    if (/[0-9]/.test(pass)) strength += 1;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 1;
    return Math.min(strength, 4); // 0 to 4
  };

  const strength = getPasswordStrength(formData.password);
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-red-500', 'bg-red-500', 'bg-amber-500', 'bg-blue-500', 'bg-green-500'];
  const strengthTextColors = ['text-red-500', 'text-red-500', 'text-amber-500', 'text-blue-500', 'text-green-500'];

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.terms) newErrors.terms = 'You must agree to the Terms & Conditions';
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
      const payload = {
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
      };
      const res = await apiClient.post("/auth/register", payload);

      toast.success("User Registered Successfully")

      navigate('/login');

    } catch (err) {
      console.error('Register error:', err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-[480px] bg-white dark:bg-slate-900 p-10 rounded-[1.5rem] shadow-xl border border-slate-200 dark:border-slate-800 backdrop-blur-md">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold mb-2">Create an account</h2>
          <p className="text-slate-500 dark:text-slate-400">Start your 30-day free trial.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="mb-4 relative">
              <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100" htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                className={`w-full px-4 py-3 rounded-lg border ${errors.fullName ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/15 transition-all`}
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
              {errors.fullName && <span className="text-red-500 text-xs mt-1 block">{errors.fullName}</span>}
            </div>
          </div>

          <div className="mb-4 relative">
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

          <div className="mb-4 relative">
            <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100" htmlFor="password">Password</label>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className={`w-full px-4 py-3 rounded-lg border ${errors.password ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/15 transition-all`}
              placeholder="Create a password"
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

            {formData.password && (
              <div className="mt-2">
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`flex-1 h-1 rounded-full transition-colors duration-300 ${strength >= level ? strengthColors[strength] : 'bg-slate-200 dark:bg-slate-700'}`}
                    />
                  ))}
                </div>
                <div className={`text-xs text-right ${strength > 0 ? strengthTextColors[strength] : 'text-slate-500'}`}>
                  {strengthLabels[strength]}
                </div>
              </div>
            )}
          </div>

          <div className="mb-4 relative">
            <label className="block text-sm font-medium mb-2 text-slate-900 dark:text-slate-100" htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              className={`w-full px-4 py-3 rounded-lg border ${errors.confirmPassword ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/15 transition-all`}
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            />
            {errors.confirmPassword && <span className="text-red-500 text-xs mt-1 block">{errors.confirmPassword}</span>}
          </div>

          <div className="flex items-start gap-2 mb-6">
            <input
              type="checkbox"
              id="terms"
              className="w-4 h-4 mt-0.5 rounded border-slate-300 text-brand-primary focus:ring-brand-primary"
              checked={formData.terms}
              onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
            />
            <div className="flex flex-col">
              <label htmlFor="terms" className="text-sm text-slate-500 dark:text-slate-400">
                I agree to the <a href="#" className="font-medium text-brand-primary hover:text-brand-hover">Terms & Conditions</a> and <a href="#" className="font-medium text-brand-primary hover:text-brand-hover">Privacy Policy</a>
              </label>
              {errors.terms && <span className="text-red-500 text-xs mt-1 block">{errors.terms}</span>}
            </div>
          </div>

          <button type="submit" className="w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white bg-brand-primary hover:bg-brand-hover shadow-sm hover:shadow-md hover:-translate-y-px transition-all disabled:opacity-70 disabled:cursor-not-allowed" disabled={isLoading}>
            {isLoading && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>}
            {isLoading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="flex items-center text-center my-6 text-sm text-slate-500 dark:text-slate-400 before:flex-1 before:border-b before:border-slate-200 dark:before:border-slate-700 before:mr-4 after:flex-1 after:border-b after:border-slate-200 dark:after:border-slate-700 after:ml-4">
          or sign up with
        </div>

        <p className="text-center mt-6 text-sm text-slate-500 dark:text-slate-400">
          Already have an account? <Link to="/login" className="font-medium text-brand-primary hover:text-brand-hover transition-colors">Log in</Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;