import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-secondary py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                    <div>
                        <h3 className="text-xl font-serif font-bold mb-6 italic">DML Reddy studio</h3>
                        <p className="text-secondary/60 text-sm max-w-xs leading-relaxed">
                            Capturing moments that last a lifetime. Professional photography studio specializing in portraits, weddings, and commercial work.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-secondary/40">Quick Links</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="/" className="hover:text-secondary/60 transition-colors">Home</a></li>
                            <li><a href="/about" className="hover:text-secondary/60 transition-colors">About</a></li>
                            <li><a href="/contact" className="hover:text-secondary/60 transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-secondary/40">Connect</h4>
                        <div className="flex justify-center md:justify-start space-x-6">
                            <a href="#" className="hover:text-secondary/60 transition-colors transition-transform hover:-translate-y-1"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-secondary/60 transition-colors transition-transform hover:-translate-y-1"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-secondary/60 transition-colors transition-transform hover:-translate-y-1"><Twitter className="w-5 h-5" /></a>
                        </div>
                    </div>
                </div>
                <div className="mt-16 pt-8 border-t border-secondary/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-secondary/30">
                    <p>© 2026 DML Reddy studio. ALL RIGHTS RESERVED.</p>
                    <p className="mt-4 md:mt-0">DESIGNED FOR EXCELLENCE</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
