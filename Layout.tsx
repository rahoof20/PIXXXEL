import { cn } from '../lib/utils';
import { BrainCircuit, Sparkles } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

interface LayoutProps {
    children: React.ReactNode;
    className?: string;
    onLogout?: () => void;
}

export function Layout({ children, className, onLogout }: LayoutProps) {
    return (
        <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-purple-500/20">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <ParticleBackground />
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]" />
            </div>

            {/* Navbar to set the scene */}
            <nav className="relative z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md sticky top-0">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg">
                            <BrainCircuit className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600">
                            Career GPS
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                            AI Agent
                        </span>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-neutral-500">
                        <div className="hidden md:flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-yellow-500" />
                            <span>Autonomous Planner</span>
                        </div>
                        {onLogout && (
                            <button
                                onClick={onLogout}
                                className="px-4 py-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-50 hover:text-neutral-900 transition-colors font-medium"
                            >
                                Sign Out
                            </button>
                        )}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className={cn("relative z-10 container mx-auto px-4 py-8", className)}>
                {children}
            </main>
        </div>
    );
}
