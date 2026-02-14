import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const data = [
    { subject: 'Coding', A: 120, fullMark: 150 },
    { subject: 'System Design', A: 98, fullMark: 150 },
    { subject: 'Soft Skills', A: 86, fullMark: 150 },
    { subject: 'Tools', A: 99, fullMark: 150 },
    { subject: 'Leadership', A: 65, fullMark: 150 },
    { subject: 'Cloud', A: 85, fullMark: 150 },
];

export const SkillRadar = () => {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                    <Radar
                        name="My Skills"
                        dataKey="A"
                        stroke="#4285F4"
                        strokeWidth={3}
                        fill="#4285F4"
                        fillOpacity={0.2}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};
