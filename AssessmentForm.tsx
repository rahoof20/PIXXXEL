import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, ChevronRight, Code } from "lucide-react";
import { cn } from "../lib/utils";

interface AssessmentFormProps {
    onComplete: (data: any) => void;
}

export const AssessmentForm = ({ onComplete }: AssessmentFormProps) => {
    const [codingConfidence, setCodingConfidence] = useState(5);
    const [leadershipInterest, setLeadershipInterest] = useState(5);

    // Mock Domains Interest
    const domains = ["Frontend", "Backend", "AI/ML", "DevOps", "Mobile", "Product"];
    const [selectedDomains, setSelectedDomains] = useState<string[]>([]);

    const toggleDomain = (d: string) => {
        if (selectedDomains.includes(d)) {
            setSelectedDomains(selectedDomains.filter(item => item !== d));
        } else {
            setSelectedDomains([...selectedDomains, d]);
        }
    };

    const handleContinue = () => {
        onComplete({
            codingConfidence,
            leadershipInterest,
            selectedDomains
        });
    };

    return (
        <div className="max-w-3xl mx-auto py-12 px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
            >
                <div className="text-center space-y-2 mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900">Where do you stand?</h2>
                    <p className="text-neutral-500">Quick self-evaluation to calibrate your roadmap.</p>
                </div>

                {/* Card 1: Coding Confidence */}
                <div className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-[#4285F4]/10 rounded-2xl text-[#4285F4]">
                            <Code className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-neutral-800">Coding Confidence</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="flex justify-between text-sm font-medium text-neutral-500">
                            <span>Beginner</span>
                            <span>Expert</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={codingConfidence}
                            onChange={(e) => setCodingConfidence(parseInt(e.target.value))}
                            className="w-full h-3 bg-neutral-100 rounded-full appearance-none cursor-pointer accent-[#4285F4]"
                        />
                        <div className="text-center font-bold text-[#4285F4] text-xl">
                            {codingConfidence}/10
                        </div>
                    </div>
                </div>

                {/* Card 2: Domains of Interest */}
                <div className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-[#FBBC05]/10 rounded-2xl text-[#f5b400]">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-neutral-800">Interested Domains</h3>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {domains.map((domain) => (
                            <button
                                key={domain}
                                onClick={() => toggleDomain(domain)}
                                className={cn(
                                    "px-4 py-2 rounded-full text-sm font-medium transition-all border-2",
                                    selectedDomains.includes(domain)
                                        ? "border-[#34A853] bg-[#34A853]/10 text-[#2d9147]"
                                        : "border-neutral-100 bg-neutral-50 text-neutral-500 hover:border-neutral-200"
                                )}
                            >
                                {domain}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex justify-end pt-8">
                    <button
                        onClick={handleContinue}
                        className="flex items-center gap-2 px-8 py-4 bg-neutral-900 text-white rounded-full font-medium hover:bg-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        Continue to Analysis
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

// Icon helper
import { Sparkles } from "lucide-react";
