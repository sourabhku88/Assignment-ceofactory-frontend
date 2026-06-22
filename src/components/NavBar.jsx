import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Home, Menu, X } from "lucide-react";
import Cookies from "js-cookie";

const Navbar = () => {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token") || Cookies.get("token");
        setIsLoggedIn(!!token);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        Cookies.remove("token");

        setIsLoggedIn(false);
        navigate("/login");
    };

    return (
        <nav className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">

                    {/* Logo */}
                    <Link
                        to="/opportunities"
                        className="text-xl font-bold text-brand-primary hover:text-brand-hover transition-colors"
                    >
                        CRM App
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            to="/opportunities"
                            className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-brand-primary transition"
                        >
                            <Home size={18} />
                            Home
                        </Link>

                        {!isLoggedIn ? (
                            <>
                                <Link
                                    to="/login"
                                    className="text-slate-600 dark:text-slate-300 hover:text-brand-primary transition"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="px-4 py-2 rounded-lg bg-brand-primary text-white hover:bg-brand-hover transition"
                                >
                                    Register
                                </Link>
                            </>
                        ) : (
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        )}
                    </div>

                    {/* Mobile Button */}
                    <button
                        className="md:hidden text-slate-700 dark:text-slate-300"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden py-4 space-y-3 border-t border-slate-200 dark:border-slate-800">
                        <Link
                            to="/opportunities"
                            className="block px-2 py-2 text-slate-600 dark:text-slate-300"
                        >
                            Home
                        </Link>

                        {!isLoggedIn ? (
                            <>
                                <Link
                                    to="/login"
                                    className="block px-2 py-2 text-slate-600 dark:text-slate-300"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="block px-2 py-2 text-brand-primary font-medium"
                                >
                                    Register
                                </Link>
                            </>
                        ) : (
                            <button
                                onClick={handleLogout}
                                className="w-full text-left px-2 py-2 text-red-500 font-medium"
                            >
                                Logout
                            </button>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;