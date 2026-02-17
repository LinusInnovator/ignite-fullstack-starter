import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Home() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) return;

        // Example: insert into a waitlist table
        // Uncomment when Supabase is connected:
        // await supabase.from('waitlist').insert({ email });

        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-surface text-text font-sans">
            {/* Nav */}
            <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
                <span className="text-xl font-bold text-primary-light">
                    YourApp
                </span>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="text-sm text-text-muted hover:text-text transition-colors"
                >
                    Dashboard →
                </button>
            </nav>

            {/* Hero */}
            <section className="flex flex-col items-center text-center px-6 pt-24 pb-20 max-w-4xl mx-auto">
                <motion.h1
                    className="text-5xl md:text-6xl font-extrabold leading-tight mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Your full-stack app,{' '}
                    <span className="bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
                        powered by Supabase
                    </span>
                </motion.h1>
                <motion.p
                    className="text-lg text-text-muted max-w-2xl mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                >
                    Authentication, database, and real-time — all wired up and ready to go. Just add your Supabase credentials.
                </motion.p>

                {/* Signup Form */}
                <motion.form
                    onSubmit={handleSignup}
                    className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    {submitted ? (
                        <div className="bg-success/10 border border-success/30 text-success rounded-xl px-6 py-3 w-full text-center font-medium">
                            ✓ You're on the list!
                        </div>
                    ) : (
                        <>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@email.com"
                                className="flex-1 bg-surface-light border border-surface-lighter rounded-xl px-4 py-3 text-text placeholder:text-text-subtle outline-none focus:border-primary-light transition-colors"
                            />
                            <button
                                type="submit"
                                className="bg-primary hover:bg-primary-light text-white font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
                            >
                                Join Waitlist
                            </button>
                        </>
                    )}
                </motion.form>
            </section>

            {/* Footer */}
            <footer className="border-t border-surface-lighter px-6 py-8 text-center text-text-subtle text-sm">
                © {new Date().getFullYear()} YourApp. Built with Ignite.
            </footer>
        </div>
    );
}
