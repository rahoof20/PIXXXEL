import type { AgentOutput } from '../types';
import { AlertTriangle, Code, Target, TrendingUp, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { SalaryChart } from './SalaryChart';
import { SkillRadar } from './SkillRadar';
import { JobFeed } from './JobFeed';
import { SpotlightCard } from './SpotlightCard';

interface DashboardProps {
    data: AgentOutput;
    onReset: () => void;
}

export function Dashboard({ data, onReset }: DashboardProps) {
    return (
        <div className="w-full max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">

            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    label="Resume Score"
                    value={data.gap_analysis.resume_score_out_of_100}
                    sublabel="ATS Optimization"
                    color="bg-purple-500"
                />
                <StatsCard
                    label="Role Match"
                    value={data.gap_analysis.role_match_percentage}
                    sublabel={data.dream_role_analysis.dream_role}
                    color="bg-blue-500"
                />
                <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm flex flex-col justify-center">
                    <h3 className="text-neutral-500 text-sm font-medium mb-1">Your Level</h3>
                    <div className="text-2xl font-bold text-neutral-900">{data.student_profile_summary.current_level}</div>
                    <div className="text-xs text-neutral-500 mt-2 line-clamp-2">
                        {data.student_profile_summary.experience_summary}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area (2 cols) */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Roadmap Section */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <Target className="w-5 h-5 text-green-600" />
                            <h2 className="text-xl font-bold text-neutral-900">30-Day Vibe-Check Roadmap</h2>
                        </div>

                        <div className="space-y-4">
                            {Object.entries(data.roadmap_30_days).map(([weekKey, weekData], index) => (
                                <motion.div
                                    key={weekKey}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm"
                                >
                                    <div className="bg-neutral-50 px-6 py-4 flex items-center justify-between border-b border-neutral-100">
                                        <h3 className="font-semibold text-neutral-900 capitalize">{weekKey.replace('_', ' ')}: {weekData.goal}</h3>
                                        <span className="text-xs font-mono text-neutral-500">Week {index + 1}</span>
                                    </div>
                                    <div className="p-6 space-y-4">
                                        {weekData.days.length > 0 ? (
                                            weekData.days.map((day) => (
                                                <div key={day.day} className="flex gap-4">
                                                    <div className="flex-none w-16 text-sm text-neutral-500 pt-1">Day {day.day}</div>
                                                    <div className="space-y-2 flex-1">
                                                        <div className="font-medium text-pink-700">{day.title}</div>
                                                        {day.tasks.map((task, i) => (
                                                            <div key={i} className="bg-neutral-50 rounded-lg p-3 border border-neutral-100 text-sm">
                                                                <div className="flex justify-between mb-1">
                                                                    <span className="text-neutral-900 font-medium">{task.task_name}</span>
                                                                    <span className="text-neutral-500 text-xs">{task.time_minutes}m</span>
                                                                </div>
                                                                <p className="text-neutral-500 text-xs">{task.description}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-sm text-neutral-500 italic">Detailed plan loading... (Mock: Week 1 only)</div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Projects Section */}
                    <section>
                        <div className="flex items-center gap-2 mb-4">
                            <Code className="w-5 h-5 text-blue-600" />
                            <h2 className="text-xl font-bold text-neutral-900">Recommended Projects</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.recommended_projects.map((project, idx) => (
                                <div key={idx} className="bg-white border border-neutral-200 rounded-xl p-5 hover:border-blue-500/50 transition-colors shadow-sm">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-neutral-900">{project.project_title}</h3>
                                        <span className={cn("text-xs px-2 py-0.5 rounded-full border",
                                            project.difficulty === 'Easy' ? "border-green-500/30 text-green-700 bg-green-50" :
                                                project.difficulty === 'Medium' ? "border-yellow-500/30 text-yellow-700 bg-yellow-50" :
                                                    "border-red-500/30 text-red-700 bg-red-50"
                                        )}>{project.difficulty}</span>
                                    </div>
                                    <p className="text-sm text-neutral-500 mb-4 h-10 line-clamp-2">{project.objective}</p>
                                    <div className="flex flex-wrap gap-1 mb-4">
                                        {project.tech_stack.slice(0, 3).map(tech => (
                                            <span key={tech} className="text-xs bg-neutral-100 px-2 py-0.5 rounded text-neutral-600">{tech}</span>
                                        ))}
                                        {project.tech_stack.length > 3 && <span className="text-xs px-1 text-neutral-500">+{project.tech_stack.length - 3}</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>

                {/* Sidebar (Gap Analysis & Benchmarking) */}
                <div className="space-y-8">
                    {/* NEW: Global Benchmarking Section */}
                    <SpotlightCard className="p-6 space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="w-5 h-5 text-[#4285F4]" />
                            <h2 className="text-lg font-bold text-neutral-900">Market Benchmarks</h2>
                        </div>

                        <div>
                            <h3 className="text-sm font-medium text-neutral-500 mb-4">Salary Potential (Next 5 Years)</h3>
                            <SalaryChart />
                        </div>

                        <div className="pt-4 border-t border-neutral-100">
                            <h3 className="text-sm font-medium text-neutral-500 mb-4">Skill Match Radar</h3>
                            <SkillRadar />
                        </div>
                    </SpotlightCard>

                    <section className="bg-white border border-neutral-200 rounded-xl p-6 sticky top-24 shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                            <AlertTriangle className="w-5 h-5 text-[#FBBC05]" />
                            <h2 className="text-lg font-bold text-neutral-900">Critical Skill Gaps</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h4 className="text-sm font-semibold text-[#EA4335] mb-2">High Priority (Must Fix)</h4>
                                <div className="flex flex-wrap gap-2">
                                    {data.gap_analysis.missing_high_priority_skills.map(skill => (
                                        <span key={skill} className="text-xs bg-[#EA4335]/10 text-[#c5221f] border border-[#EA4335]/20 px-2 py-1 rounded-md">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-[#FBBC05] mb-2">Medium Priority</h4>
                                <div className="flex flex-wrap gap-2">
                                    {data.gap_analysis.missing_medium_priority_skills.map(skill => (
                                        <span key={skill} className="text-xs bg-[#FBBC05]/10 text-[#b08800] border border-[#FBBC05]/20 px-2 py-1 rounded-md">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* NEW: Job Feed Section */}
            <section className="mt-12 pt-8 border-t border-neutral-200">
                <div className="flex items-center gap-2 mb-6">
                    <Briefcase className="w-5 h-5 text-[#4285F4]" />
                    <h2 className="text-2xl font-bold text-neutral-900">Recommended Roles</h2>
                </div>
                <JobFeed />
            </section>

            <div className="text-center">
                <button
                    onClick={onReset}
                    className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors flex items-center justify-center gap-2 w-full"
                >
                    Start New Analysis
                </button>
            </div>
        </div>
    );
}

function StatsCard({ label, value, sublabel, color }: { label: string, value: number, sublabel: string, color: string }) {
    return (
        <div className="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm relative overflow-hidden group">
            <div className={cn("absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 transition-opacity group-hover:opacity-20", color)} />
            <div className="relative z-10">
                <h3 className="text-neutral-500 text-sm font-medium mb-1">{label}</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-neutral-900">{value}</span>
                    <span className="text-sm text-neutral-400">%</span>
                </div>
                <p className="text-xs text-neutral-500 mt-2 truncate">{sublabel}</p>
            </div>
            {/* Progress Bar */}
            <div className="mt-4 h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={cn("h-full rounded-full", color)}
                />
            </div>
        </div>
    )
}
