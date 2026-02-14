import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, ArrowRight, Lock, User, Sparkles } from 'lucide-react';
import { auth } from '../lib/auth';
import { cn } from '../lib/utils';

interface AuthPageProps {
    onLoginSuccess: () => void;
}

export const AuthPage = ({ onLoginSuccess }: AuthPageProps) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate network delay for "Agent" feel
        setTimeout(() => {
            if (isLogin) {
                const success = auth.login(formData.username, formData.password);
                if (success) {
                    onLoginSuccess();
                } else {
                    setError('Invalid credentials. Try signing up?');
                }
            } else {
                const success = auth.signup(formData.username, formData.password);
                if (success) {
                    onLoginSuccess();
                } else {
                    setError('Could not create account.');
                }
            }
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-6 font-sans">
            {/* Minimalist Grid Pattern Overlay */}
            <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[440px] relative z-10"
            >
                <div className="bg-white rounded-[28px] border border-neutral-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-10 md:p-12">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="flex justify-center mb-6">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                                <Bot className="w-7 h-7" />
                            </div>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-2">
                            PIXXEL
                        </h1>
                        <p className="text-neutral-500 text-sm font-medium tracking-wide">CAREER CO-PILOT SYSTEM</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-3.5">
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-400 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={formData.username}
                                    onChange={e => setFormData({ ...formData, username: e.target.value })}
                                    className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/5 transition-all text-sm font-medium"
                                    required
                                />
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-400 group-focus-within:text-red-500 transition-colors" />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl py-3.5 pl-11 pr-4 outline-none focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-500/5 transition-all text-sm font-medium"
                                    required
                                />
                            </div>
                        </div>

                        <AnimatePresence mode="wait">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="text-red-500 text-xs text-center font-semibold bg-red-50 py-2.5 rounded-xl border border-red-100"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={cn(
                                "w-full py-3.5 rounded-2xl font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2",
                                isLoading
                                    ? "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                                    : "bg-neutral-900 text-white hover:bg-black hover:shadow-xl active:scale-[0.98]"
                            )}
                        >
                            {isLoading ? (
                                <>
                                    <Sparkles className="w-4 h-4 animate-spin" />
                                    <span>System Initializing...</span>
                                </>
                            ) : (
                                <>
                                    <span>{isLogin ? 'Sign In' : 'Create Agent Account'}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer / Toggle */}
                    <div className="mt-8 text-center">
                        <button
                            onClick={() => { setIsLogin(!isLogin); setError(''); }}
                            className="text-xs font-semibold text-neutral-400 hover:text-neutral-900 transition-colors uppercase tracking-widest"
                        >
                            {isLogin ? (
                                <span>Create an account</span>
                            ) : (
                                <span>Return to login</span>
                            )}
                        </button>
                    </div>
                </div>

                {/* System ID */}
                <div className="mt-8 flex items-center justify-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-tighter">
                        Node: PIX-7700-GPT | Status: Operational
                    </p>
                </div>
            </motion.div>
        </div>
    );
};
