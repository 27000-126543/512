import { useState, useEffect } from 'react';
import { Microscope, Search, Plus, MapPin, DollarSign } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Modal } from '@/components/ui/Modal';
import { useAuthStore } from '@/store/useAuthStore';
import { useInstrumentStore } from '@/store/useInstrumentStore';
import { formatCost } from '@/utils';
import { INSTRUMENT_CATEGORY_LABELS, INSTRUMENT_STATUS_LABELS } from '@/types';
import type { Instrument, InstrumentCategory, InstrumentStatus } from '@/types';
import type { BadgeProps } from '@/components/ui/Badge';

const statusToBadge: Record<InstrumentStatus, BadgeProps['status']> = {
  available: 'success',
  in_use: 'normal',
  maintenance: 'warning',
  offline: 'danger',
};

const categoryOptions = Object.entries(INSTRUMENT_CATEGORY_LABELS).map(([value, label]) => ({ value, label }));

const initialForm = {
  name: '', model: '', location: '', rate: '', admin: '', adminId: '', category: '' as InstrumentCategory | '', specifications: '', description: '',
};

function InstrumentCard({ instrument }: { instrument: Instrument }) {
  const badgeStatus = statusToBadge[instrument.status];
  const statusLabel = INSTRUMENT_STATUS_LABELS[instrument.status];
  const categoryLabel = INSTRUMENT_CATEGORY_LABELS[instrument.category];
  return (
    <Card hoverable>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="bg-purple-100 rounded-lg p-2"><Microscope className="h-5 w-5 text-purple-600" /></div>
            <div>
              <h3 className="font-medium text-gray-900">{instrument.name}</h3>
              <p className="text-xs text-gray-500">{instrument.model}</p>
            </div>
          </div>
          <Badge status={badgeStatus}>{statusLabel}</Badge>
        </div>
        <div className="space-y-1 text-sm text-gray-600 mt-3">
          <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{instrument.location}</div>
          <div className="flex items-center gap-1.5"><DollarSign className="h-3.5 w-3.5" />{formatCost(instrument.rate)}/\u5c0f\u65f6</div>
        </div>
        <div className="mt-2"><span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{categoryLabel}</span></div>
      </CardContent>
    </Card>
  );
}

export default function Instruments() {
  const { user, hasRole } = useAuthStore();
  const { instruments, fetchInstruments, addInstrument } = useInstrumentStore();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState(initialForm);

  useEffect(() => { fetchInstruments(); }, []);

  const canAdd = hasRole('admin') || hasRole('manager');

  const filtered = instruments.filter(i => {
    const matchSearch = !search || i.name.includes(search) || i.model.includes(search);
    const matchCategory = !categoryFilter || i.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const handleFormChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.model || !form.location || !form.rate || !form.admin || !form.category) return;
    addInstrument({
      id: 'i' + Date.now(),
      name: form.name,
      model: form.model,
      location: form.location,
      rate: Number(form.rate),
      admin: form.admin,
      adminId: form.adminId || 'u001',
      status: 'available',
      category: form.category as InstrumentCategory,
      specifications: form.specifications,
      createdAt: new Date().toISOString(),
      description: form.description,
    });
    setShowAdd(false);
    setForm(initialForm);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">\u4eea\u5668\u8bbe\u5907</h1>
        {canAdd && <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => { setForm(initialForm); setShowAdd(true); }}>\u6dfb\u52a0\u4eea\u5668</Button>}
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="\u641c\u7d22\u4eea\u5668\u540d\u79f0\u6216\u578b\u53f7" className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" /></div>
        <Select options={[{ value: '', label: '\u5168\u90e8\u5206\u7c7b' }, ...categoryOptions]} value={categoryFilter} onChange={setCategoryFilter} />
      </div>
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-gray-400">\u6682\u65e0\u4eea\u5668</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(i => <InstrumentCard key={i.id} instrument={i} />)}
        </div>
      )}

      <Modal open={showAdd} onClose={() => { setShowAdd(false); setForm(initialForm); }} title="\u6dfb\u52a0\u4eea\u5668" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="\u4eea\u5668\u540d\u79f0" value={form.name} onChange={(e) => handleFormChange('name', e.target.value)} error={!form.name && showAdd} />
            <Input label="\u4eea\u5668\u578b\u53f7" value={form.model} onChange={(e) => handleFormChange('model', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="\u6240\u5728\u4f4d\u7f6e" value={form.location} onChange={(e) => handleFormChange('location', e.target.value)} />
            <Input label="\u8d39\u7387(\u5143/\u5c0f\u65f6)" type="number" value={form.rate} onChange={(e) => handleFormChange('rate', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="\u7ba1\u7406\u5458" value={form.admin} onChange={(e) => handleFormChange('admin', e.target.value)} />
            <Select label="\u5206\u7c7b" options={categoryOptions} value={form.category} onChange={(v) => handleFormChange('category', v)} />
          </div>
          <Input label="\u89c4\u683c\u53c2\u6570\uff08\u9009\u586b\uff09" value={form.specifications} onChange={(e) => handleFormChange('specifications', e.target.value)} />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">\u63cf\u8ff0\uff08\u9009\u586b\uff09</label>
            <textarea value={form.description} onChange={(e) => handleFormChange('description', e.target.value)} rows={2} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none" />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => { setShowAdd(false); setForm(initialForm); }}>\u53d6\u6d88</Button>
          <Button onClick={handleSubmit}>\u63d0\u4ea4</Button>
        </div>
      </Modal>
    </div>
  );
}
