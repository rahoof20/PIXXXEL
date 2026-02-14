import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface LoginPageProps {
    onLogin: () => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#4285F4]/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#34A853]/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10 text-center space-y-8 max-w-2xl px-6"
            >
                {/* Logo / Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center relative overflow-hidden ring-1 ring-neutral-100">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#4285F4] via-[#EA4335] to-[#FBBC05] opacity-20" />
                        <Sparkles className="w-8 h-8 text-[#4285F4] relative z-10" />
                    </div>
                </div>

                {/* Hero Text */}
                <div className="space-y-4">
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-neutral-900">
                        Design Your <span className="text-[#4285F4]">Dream Career</span>
                    </h1>
                    <p className="text-xl text-neutral-500 max-w-lg mx-auto leading-relaxed">
                        AI-powered guidance to help you navigate your professional journey with confidence and clarity.
                    </p>
                </div>

                {/* Login Button */}
                <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 10px 30px -10px rgba(66, 133, 244, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onLogin}
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-neutral-700 font-medium rounded-full shadow-md hover:shadow-lg border border-neutral-200 transition-all duration-300"
                >
                    <img
                        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                        alt="Google"
                        className="w-6 h-6"
                    />
                    <span className="text-lg">Continue with Google</span>
                    <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-[#4285F4] group-hover:translate-x-1 transition-all" />
                </motion.button>

                {/* Trust Badges */}
                <div className="pt-12 flex justify-center gap-8 text-sm text-neutral-400 font-medium">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#34A853]" />
                        <span>AI Powered</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#FBBC05]" />
                        <span>Personalized</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#EA4335]" />
                        <span>Private & Secure</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
