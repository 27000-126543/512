import { useState, useEffect, useMemo } from 'react';
import { Microscope, CalendarCheck, Clock, DollarSign } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Tabs } from '@/components/ui/Tabs';
import { useInstrumentStore } from '@/store/useInstrumentStore';
import { useReservationStore } from '@/store/useReservationStore';
import { formatCost, formatNumber } from '@/utils';
import { INSTRUMENT_CATEGORY_LABELS } from '@/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from 'recharts';

const COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const statCards = [
  { key: 'instruments', label: '\u4eea\u5668\u603b\u6570', icon: Microscope, color: 'bg-purple-100 text-purple-600' },
  { key: 'reservations', label: '\u672c\u6708\u9884\u7ea6\u6570', icon: CalendarCheck, color: 'bg-blue-100 text-blue-600' },
  { key: 'hours', label: '\u672c\u6708\u4f7f\u7528\u65f6\u957f(h)', icon: Clock, color: 'bg-teal-100 text-teal-600' },
  { key: 'cost', label: '\u672c\u6708\u8d39\u7528(\u00a5)', icon: DollarSign, color: 'bg-amber-100 text-amber-600' },
];

export default function Statistics() {
  const { instruments, fetchInstruments } = useInstrumentStore();
  const { reservations, fetchReservations } = useReservationStore();
  const [trendRange, setTrendRange] = useState('7');

  useEffect(() => { fetchInstruments(); fetchReservations(); }, []);

  const now = new Date();
  const thisMonth = reservations.filter(r => {
    const d = new Date(r.createdAt);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  const totalHours = thisMonth.reduce((sum, r) => sum + (r.duration || 0), 0);
  const totalCost = thisMonth.reduce((sum, r) => sum + (r.cost || 0), 0);

  const statValues = {
    instruments: instruments.length,
    reservations: thisMonth.length,
    hours: formatNumber(totalHours, 1),
    cost: formatNumber(totalCost, 0),
  };

  const trendData = useMemo(() => {
    const days = Number(trendRange);
    return Array.from({ length: days }, (_, i) => {
      const d = new Date(now); d.setDate(d.getDate() - (days - 1 - i));
      const dateStr = d.toISOString().split('T')[0];
      const count = reservations.filter(r => r.startTime.startsWith(dateStr)).length;
      return { date: (d.getMonth() + 1) + '/' + d.getDate(), count };
    });
  }, [reservations, trendRange]);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    reservations.forEach(r => {
      const inst = instruments.find(i => i.id === r.instrumentId);
      if (inst) map[inst.category] = (map[inst.category] || 0) + 1;
    });
    return Object.entries(map).map(([key, value]) => ({ name: INSTRUMENT_CATEGORY_LABELS[key as keyof typeof INSTRUMENT_CATEGORY_LABELS] || key, value }));
  }, [instruments, reservations]);

  const rankData = useMemo(() => {
    const map: Record<string, { name: string; count: number }> = {};
    reservations.forEach(r => {
      if (!map[r.instrumentId]) map[r.instrumentId] = { name: r.instrumentName, count: 0 };
      map[r.instrumentId].count++;
    });
    return Object.values(map).sort((a, b) => b.count - a.count).slice(0, 5);
  }, [reservations]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">\u7edf\u8ba1\u5206\u6790</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map(sc => (
          <Card key={sc.key}>
            <CardContent className="flex items-center gap-4 p-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${sc.color}`}><sc.icon className="h-6 w-6" /></div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{statValues[sc.key as keyof typeof statValues]}</p>
                <p className="text-xs text-gray-500">{sc.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">\u9884\u7ea6\u8d8b\u52bf</h2>
            <Tabs items={[{ key: '7', label: '7\u5929' }, { key: '30', label: '30\u5929' }]} activeKey={trendRange} onChange={setTrendRange} />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="count" name="\u9884\u7ea6\u6570" stroke="#4f46e5" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-5">
            <h2 className="font-semibold text-gray-900 mb-4">\u4eea\u5668\u4f7f\u7528\u5206\u5e03</h2>
            {categoryData.length === 0 ? (
              <div className="py-12 text-center text-gray-400">\u6682\u65e0\u6570\u636e</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {categoryData.map((_, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <h2 className="font-semibold text-gray-900 mb-4">\u4eea\u5668\u4f7f\u7528\u6392\u540d Top5</h2>
            {rankData.length === 0 ? (
              <div className="py-12 text-center text-gray-400">\u6682\u65e0\u6570\u636e</div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={rankData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={100} />
                  <Tooltip />
                  <Bar dataKey="count" name="\u9884\u7ea6\u6b21\u6570" fill="#4f46e5" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
