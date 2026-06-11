import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarPlus, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardContent } from '@/components/ui/Card';
import { useAuthStore } from '@/store/useAuthStore';
import { useInstrumentStore } from '@/store/useInstrumentStore';
import { useReservationStore } from '@/store/useReservationStore';
import { calcReservationCost, recommendTimeSlots } from '@/utils';
import { formatCost } from '@/utils';
import { INSTRUMENT_CATEGORY_LABELS } from '@/types';
import type { Instrument, InstrumentCategory } from '@/types';

const timeOptions = (() => {
  const opts: { value: string; label: string }[] = [];
  for (let h = 8; h <= 21; h++) {
    for (let m = 0; m < 60; m += 30) {
      if (h === 21 && m === 30) break;
      const val = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
      opts.push({ value: val, label: val });
    }
  }
  opts.push({ value: '22:00', label: '22:00' });
  return opts;
})();

export default function NewReservation() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { instruments, fetchInstruments } = useInstrumentStore();
  const { reservations, fetchReservations, addReservation } = useReservationStore();

  const [selectedInstrument, setSelectedInstrument] = useState('');
  const [dateTab, setDateTab] = useState(0);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [purpose, setPurpose] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchInstruments(); fetchReservations(); }, []);

  const instrument = instruments.find(i => i.id === selectedInstrument);

  const today = new Date();
  const dates = [0, 1, 2].map(d => {
    const dt = new Date(today); dt.setDate(dt.getDate() + d);
    return dt;
  });
  const dateLabels = ['\u4eca\u5929', '\u660e\u5929', '\u540e\u5929'];
  const selectedDate = dates[dateTab];
  const dateStr = selectedDate.toISOString().split('T')[0];

  const startDateTime = startTime ? `${dateStr}T${startTime}:00` : '';
  const endDateTime = endTime ? `${dateStr}T${endTime}:00` : '';
  const cost = useMemo(() => {
    if (!instrument || !startDateTime || !endDateTime) return 0;
    return calcReservationCost(instrument.rate, startDateTime, endDateTime);
  }, [instrument, startDateTime, endDateTime]);

  const instrumentReservations = reservations.filter(r => r.instrumentId === selectedInstrument);
  const recommendedSlots = useMemo(() => {
    if (!selectedInstrument) return [];
    return recommendTimeSlots(instrumentReservations, dateStr).filter(s => s.available);
  }, [selectedInstrument, dateStr, instrumentReservations]);

  const endTimeOptions = timeOptions.filter(o => o.value > (startTime || '00:00'));

  const handleRecommend = () => {
    if (recommendedSlots.length === 0) return;
    const slot = recommendedSlots[0];
    const sTime = slot.start.split('T')[1].substring(0, 5);
    const eTime = slot.end.split('T')[1].substring(0, 5);
    setStartTime(sTime);
    setEndTime(eTime);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instrument || !startDateTime || !endDateTime || !purpose.trim()) return;
    setSubmitting(true);
    const duration = (new Date(endDateTime).getTime() - new Date(startDateTime).getTime()) / (1000 * 60 * 60);
    addReservation({
      instrumentId: instrument.id,
      instrumentName: instrument.name,
      instrumentModel: instrument.model,
      userId: user?.id || '',
      userName: user?.name || '',
      startTime: startDateTime,
      endTime: endDateTime,
      duration,
      cost,
      status: 'pending',
      purpose: purpose.trim(),
    });
    setTimeout(() => navigate('/reservations'), 300);
  };

  const instrumentOptions = instruments.filter(i => i.status === 'available').map(i => ({ value: i.id, label: `${i.name} (${i.model}) - ${formatCost(i.rate)}/h` }));

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">\u65b0\u5efa\u9884\u7ea6</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardContent className="space-y-5 p-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">\u9009\u62e9\u4eea\u5668</label>
              <Select options={instrumentOptions} value={selectedInstrument} onChange={setSelectedInstrument} placeholder="\u8bf7\u9009\u62e9\u4eea\u5668\u8bbe\u5907" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">\u9009\u62e9\u65e5\u671f</label>
              <div className="flex gap-2">
                {dates.map((d, idx) => (
                  <button key={idx} type="button" onClick={() => { setDateTab(idx); setStartTime(''); setEndTime(''); }} className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${dateTab === idx ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                    {dateLabels[idx]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">\u5f00\u59cb\u65f6\u95f4</label>
                <Select options={timeOptions} value={startTime} onChange={(v) => { setStartTime(v); if (endTime && v >= endTime) setEndTime(''); }} placeholder="\u9009\u62e9\u65f6\u95f4" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">\u7ed3\u675f\u65f6\u95f4</label>
                <Select options={endTimeOptions} value={endTime} onChange={setEndTime} placeholder="\u9009\u62e9\u65f6\u95f4" />
              </div>
            </div>

            {selectedInstrument && (
              <button type="button" onClick={handleRecommend} className="inline-flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-medium">
                <Sparkles className="h-4 w-4" />\u667a\u80fd\u63a8\u8350\u65f6\u6bb5
              </button>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">\u7528\u9014\u8bf4\u660e</label>
              <textarea value={purpose} onChange={(e) => setPurpose(e.target.value)} rows={3} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none" placeholder="\u8bf7\u7b80\u8981\u8bf4\u660e\u4f7f\u7528\u4eea\u5668\u7684\u76ee\u7684\u548c\u5185\u5bb9" />
            </div>
          </CardContent>
        </Card>

        {instrument && startDateTime && endDateTime && (
          <Card>
            <CardContent className="p-6 flex items-center justify-between">
              <span className="text-gray-600">\u8d39\u7528\u9884\u4f30</span>
              <span className="text-2xl font-bold text-primary-600">{formatCost(cost)}</span>
            </CardContent>
          </Card>
        )}

        <Button type="submit" size="lg" loading={submitting} leftIcon={<CalendarPlus className="h-4 w-4" />} disabled={!instrument || !startDateTime || !endDateTime || !purpose.trim()} className="w-full">
          \u63d0\u4ea4\u9884\u7ea6
        </Button>
      </form>
    </div>
  );
}
