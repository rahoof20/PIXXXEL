import { useState } from 'react';
import type { UserInput } from '../types';
import { ArrowRight, User, Briefcase, Clock, FileText, Github, Sparkles } from 'lucide-react';

interface InputFormProps {
    onSubmit: (data: UserInput) => void;
    isLoading: boolean;
}

export function InputForm({ onSubmit, isLoading }: InputFormProps) {
    const [formData, setFormData] = useState<UserInput>({
        user_name: '',
        dream_role: '',
        time_per_day_hours: '2',
        resume_text: '',
        linkedin_text: '',
        github_text: '',
        uploaded_files_summary: '',
        custom_notes: '',
        user_request: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="mb-8 text-center space-y-2">
                <h2 className="text-3xl font-bold text-neutral-900">Let's Build Your Career GPS</h2>
                <p className="text-neutral-500">Tell me about yourself and where you want to go.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Personal Info Card */}
                    <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4 shadow-sm">
                        <div className="flex items-center gap-2 text-purple-600 mb-2">
                            <User className="w-5 h-5" />
                            <h3 className="font-semibold text-neutral-800">Profile Basics</h3>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-neutral-500 block">Your Name</label>
                            <input
                                name="user_name"
                                value={formData.user_name}
                                onChange={handleChange}
                                placeholder="e.g. Alex Chen"
                                className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-2.5 text-neutral-900 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all placeholder:text-neutral-400"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-neutral-500 block">Dream Role</label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-3 w-4 h-4 text-neutral-400" />
                                <input
                                    name="dream_role"
                                    value={formData.dream_role}
                                    onChange={handleChange}
                                    placeholder="e.g. Full Stack Developer, AI Engineer"
                                    className="w-full bg-white border border-neutral-200 rounded-lg pl-10 pr-4 py-2.5 text-neutral-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all placeholder:text-neutral-400"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-neutral-500 block">Time Available (Hours/Day)</label>
                            <div className="relative">
                                <Clock className="absolute left-3 top-3 w-4 h-4 text-neutral-400" />
                                <input
                                    name="time_per_day_hours"
                                    value={formData.time_per_day_hours}
                                    onChange={handleChange}
                                    type="number"
                                    min="0.5"
                                    step="0.5"
                                    className="w-full bg-white border border-neutral-200 rounded-lg pl-10 pr-4 py-2.5 text-neutral-900 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition-all placeholder:text-neutral-400"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Context Card */}
                    <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4 shadow-sm">
                        <div className="flex items-center gap-2 text-blue-600 mb-2">
                            <FileText className="w-5 h-5" />
                            <h3 className="font-semibold text-neutral-800">Experience & Context</h3>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-neutral-500 block flex items-center justify-between">
                                <span>Resume / Bio</span>
                                <span className="text-xs text-neutral-400">Text or File (PDF/DOCX)</span>
                            </label>

                            <div className="space-y-3">
                                {/* File Upload Area */}
                                <div
                                    className="relative group border-2 border-dashed border-neutral-200 rounded-lg p-6 text-center hover:border-purple-600 hover:bg-neutral-50 transition-all cursor-pointer"
                                    onDragOver={(e) => e.preventDefault()}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        const file = e.dataTransfer.files[0];
                                        if (file) {
                                            setFormData(prev => ({
                                                ...prev,
                                                uploaded_files_summary: `Uploaded File: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
                                                resume_text: prev.resume_text || `[Attached File: ${file.name}]`
                                            }));
                                        }
                                    }}
                                    onClick={() => document.getElementById('file-upload')?.click()}
                                >
                                    <input
                                        type="file"
                                        id="file-upload"
                                        className="hidden"
                                        accept=".pdf,.doc,.docx,.txt"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                setFormData(prev => ({
                                                    ...prev,
                                                    uploaded_files_summary: `Uploaded File: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
                                                    resume_text: prev.resume_text || `[Attached File: ${file.name}]`
                                                }));
                                            }
                                        }}
                                    />
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="p-3 bg-neutral-100 rounded-full group-hover:bg-purple-100 transition-colors">
                                            <FileText className="w-6 h-6 text-neutral-400 group-hover:text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-neutral-900">
                                                {formData.uploaded_files_summary ? "File Selected" : "Drop your resume here"}
                                            </p>
                                            <p className="text-xs text-neutral-500">
                                                {formData.uploaded_files_summary || "or click to browse"}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Text Area Fallback */}
                                <textarea
                                    name="resume_text"
                                    value={formData.resume_text}
                                    onChange={handleChange}
                                    placeholder="Or paste your resume content here..."
                                    className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-sm text-neutral-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 h-[100px] resize-none placeholder:text-neutral-400"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Links & Extra Card */}
                <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4 shadow-sm">
                    <div className="flex items-center gap-2 text-pink-600 mb-2">
                        <Github className="w-5 h-5" />
                        <h3 className="font-semibold text-neutral-800">Digital Footprint (Optional)</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm text-neutral-500 block">GitHub Profile / Projects</label>
                            <textarea
                                name="github_text"
                                value={formData.github_text}
                                onChange={handleChange}
                                placeholder="Paste GitHub links or project descriptions..."
                                className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-2 text-sm text-neutral-900 focus:outline-none focus:border-pink-600 focus:ring-1 focus:ring-pink-600 h-24 resize-none placeholder:text-neutral-400"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-neutral-500 block">LinkedIn / Additional Info</label>
                            <textarea
                                name="linkedin_text"
                                value={formData.linkedin_text}
                                onChange={handleChange}
                                placeholder="Paste LinkedIn summary or other details..."
                                className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-2 text-sm text-neutral-900 focus:outline-none focus:border-pink-600 focus:ring-1 focus:ring-pink-600 h-24 resize-none placeholder:text-neutral-400"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-neutral-900 px-8 font-medium text-white transition-all duration-300 hover:bg-black hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 focus:ring-offset-white disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
                    >
                        {/* Hover effect container */}
                        <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
                            <div className="relative h-full w-8 bg-white/10" />
                        </div>

                        <span className="flex items-center gap-2 relative z-10">
                            {isLoading ? (
                                <>
                                    <Sparkles className="w-4 h-4 animate-spin" />
                                    Generating Roadmap...
                                </>
                            ) : (
                                <>
                                    Generate Career GPS
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </>
                            )}
                        </span>
                    </button>
                </div>
            </form>
        </div>
    );
}
