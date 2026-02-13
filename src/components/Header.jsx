import React, { useState } from 'react';
import { Camera, Settings, LogOut, User, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

const Header = () => {
    const { isAdmin, login, logout } = useAdmin();
    const [showLogin, setShowLogin] = useState(false);
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (login(password)) {
            setShowLogin(false);
            setPassword('');
        } else {
            alert('Incorrect Password');
        }
    };

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-accent-gray">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2 group">
                    <Camera className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-2xl font-serif font-bold tracking-tight">DML Reddy studio</span>
                </Link>

                <nav className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest">
                    <Link to="/" className="hover:text-black/60 transition-colors">Home</Link>
                    <Link to="/about" className="hover:text-black/60 transition-colors">About</Link>
                    <Link to="/contact" className="hover:text-black/60 transition-colors">Contact</Link>
                </nav>

                <div className="flex items-center space-x-4">
                    {isAdmin ? (
                        <button
                            onClick={logout}
                            className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-primary/40 hover:text-red-500 transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            <span>Log Out</span>
                        </button>
                    ) : (
                        <button
                            onClick={() => setShowLogin(!showLogin)}
                            className="p-2 hover:bg-accent-gray rounded-full transition-colors text-primary/40"
                            title="Admin Access"
                        >
                            <Lock className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Admin Login Modal */}
            {showLogin && (
                <div className="absolute top-20 right-4 w-72 bg-white border border-accent-gray shadow-2xl p-6 z-[60] animate-in fade-in slide-in-from-top-2 duration-300">
                    <h3 className="text-sm font-serif font-bold mb-4 uppercase tracking-widest">Admin Access</h3>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="password"
                            placeholder="Enter Password"
                            className="w-full border border-accent-gray px-4 py-2 text-sm outline-none focus:border-primary transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoFocus
                        />
                        <button type="submit" className="w-full btn-primary text-[10px] py-3 font-bold tracking-[0.2em]">
                            VERIFY
                        </button>
                    </form>
                    <p className="text-[9px] text-primary/30 mt-4 text-center">ONLY AUTHORIZED ACCESS</p>
                </div>
            )}
        </header>
    );
};

export default Header;
