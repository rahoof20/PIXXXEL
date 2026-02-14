import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { year: 'Now', salary: 45000 },
    { year: 'Year 1', salary: 65000 },
    { year: 'Year 2', salary: 85000 },
    { year: 'Year 3', salary: 110000 },
    { year: 'Year 5', salary: 145000 },
];

export const SalaryChart = () => {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#34A853" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#34A853" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#9ca3af', fontSize: 12 }}
                        tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <CartesianGrid vertical={false} stroke="#f3f4f6" />
                    <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        formatter={(value: any) => [`$${(value || 0).toLocaleString()}`, 'Est. Salary']}
                    />
                    <Area
                        type="monotone"
                        dataKey="salary"
                        stroke="#34A853"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorSalary)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};
