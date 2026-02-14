import { Building2, ArrowUpRight } from "lucide-react";

const jobs = [
    {
        id: 1,
        role: "Frontend Engineer",
        company: "Vercel",
        logo: "▲",
        match: 95,
        location: "Remote",
        color: "bg-black text-white"
    },
    {
        id: 2,
        role: "Product Engineer",
        company: "Linear",
        logo: "L",
        match: 92,
        location: "San Francisco",
        color: "bg-purple-600 text-white"
    },
    {
        id: 3,
        role: "AI Developer",
        company: "OpenAI",
        logo: "◈",
        match: 88,
        location: "Hybrid",
        color: "bg-green-600 text-white"
    }
];

export const JobFeed = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {jobs.map((job) => (
                <div key={job.id} className="bg-white border border-neutral-200 rounded-2xl p-5 hover:border-[#4285F4] transition-colors group cursor-pointer shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg ${job.color}`}>
                            {job.logo}
                        </div>
                        <span className="bg-[#34A853]/10 text-[#2d9147] text-xs font-bold px-2 py-1 rounded-full border border-[#34A853]/20">
                            {job.match}% Match
                        </span>
                    </div>

                    <h3 className="font-bold text-neutral-900 group-hover:text-[#4285F4] transition-colors">{job.role}</h3>
                    <p className="text-sm text-neutral-500 mb-4">{job.company} • {job.location}</p>

                    <button className="w-full py-2 rounded-lg border border-neutral-200 text-sm font-medium text-neutral-600 hover:bg-neutral-50 flex items-center justify-center gap-2">
                        View Details
                        <ArrowUpRight className="w-3 h-3" />
                    </button>
                </div>
            ))}
        </div>
    );
};
