import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

interface WaitlistEntry {
    id: number;
    email: string;
    created_at: string;
}

export default function Dashboard() {
    const [entries, setEntries] = useState<WaitlistEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadEntries();
    }, []);

    const loadEntries = async () => {
        // Uncomment when Supabase is connected:
        // const { data } = await supabase
        //   .from('waitlist')
        //   .select('*')
        //   .order('created_at', { ascending: false });
        // setEntries(data || []);

        // Demo data for preview
        setEntries([
            { id: 1, email: 'alice@example.com', created_at: new Date().toISOString() },
            { id: 2, email: 'bob@example.com', created_at: new Date().toISOString() },
            { id: 3, email: 'carol@example.com', created_at: new Date().toISOString() },
        ]);
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-surface text-text font-sans">
            {/* Nav */}
            <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto border-b border-surface-lighter">
                <span className="text-xl font-bold text-primary-light">Dashboard</span>
                <button
                    onClick={() => navigate('/')}
                    className="text-sm text-text-muted hover:text-text transition-colors"
                >
                    ← Back to Home
                </button>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-10">
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                    {[
                        { label: 'Total Signups', value: entries.length, color: 'text-primary-light' },
                        { label: 'Today', value: entries.filter(e => new Date(e.created_at).toDateString() === new Date().toDateString()).length, color: 'text-accent' },
                        { label: 'Conversion', value: '—', color: 'text-success' },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            className="bg-surface-light rounded-xl p-5 border border-surface-lighter"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="text-text-muted text-sm mb-1">{stat.label}</div>
                            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Table */}
                <div className="bg-surface-light rounded-xl border border-surface-lighter overflow-hidden">
                    <div className="px-5 py-3 border-b border-surface-lighter">
                        <h2 className="font-semibold">Waitlist Entries</h2>
                    </div>
                    {loading ? (
                        <div className="p-8 text-center text-text-muted">Loading...</div>
                    ) : entries.length === 0 ? (
                        <div className="p-8 text-center text-text-muted">No entries yet. Share your landing page!</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-surface-lighter text-text-muted text-left">
                                    <th className="px-5 py-3 font-medium">#</th>
                                    <th className="px-5 py-3 font-medium">Email</th>
                                    <th className="px-5 py-3 font-medium">Signed Up</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entries.map((entry, i) => (
                                    <motion.tr
                                        key={entry.id}
                                        className="border-b border-surface-lighter last:border-0 hover:bg-surface-lighter/30 transition-colors"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                    >
                                        <td className="px-5 py-3 text-text-subtle">{entry.id}</td>
                                        <td className="px-5 py-3">{entry.email}</td>
                                        <td className="px-5 py-3 text-text-muted">
                                            {new Date(entry.created_at).toLocaleDateString()}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>
        </div>
    );
}
