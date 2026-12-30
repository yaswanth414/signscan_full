import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeaderBar } from '../../components/HeaderBar';
import { useAppState } from '../../context/AppStateContext';

export const AddFinePage: React.FC = () => {
  const navigate = useNavigate();
  const { addFine, showToast } = useAppState();

  const [serialNumber, setSerialNumber] = useState('');
  const [violationName, setViolationName] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [legalReference, setLegalReference] = useState('');
  const [penalty, setPenalty] = useState('');

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!violationName.trim() || !amount.trim()) {
      showToast('Name and Amount are required');
      return;
    }
    const numericAmount = Number(amount);
    if (Number.isNaN(numericAmount) || numericAmount < 0) {
      showToast('Please enter a valid fine amount');
      return;
    }
    setSubmitting(true);
    const res = await addFine({
      violationName: violationName.trim(),
      description: description.trim() || 'Traffic violation penalty',
      amount: numericAmount,
      legalReference: legalReference.trim(),
      penalty: penalty.trim() || undefined,
    });
    setSubmitting(false);
    if (res.ok) {
      navigate('/admin/fines', { replace: true });
    } else {
      showToast(res.error ?? 'Failed to add fine');
    }
  };

  const inputClass =
    'w-full rounded-[12px] border border-[#E9ECEF] bg-[#F8F9FA] px-4 text-[15px] text-[#1A1C1E] placeholder-[#9E9E9E] focus:border-[#4527A0] focus:outline-none';

  return (
    <div className="min-h-screen w-full bg-white">
      <HeaderBar
        title="Add New Fine"
        variant="white"
        centered
        onClose={() => navigate('/admin/fines')}
      />

      <main className="mx-auto max-w-[520px] p-6">
        <p className="text-center text-[14px] text-[#757575]">
          Add a new traffic fine to the system.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">
              Serial Number
            </label>
            <input
              type="text"
              value={serialNumber}
              onChange={(e) => setSerialNumber(e.target.value)}
              placeholder="e.g., 11"
              className={`${inputClass} h-[48px]`}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">
              Violation Name
            </label>
            <input
              type="text"
              value={violationName}
              onChange={(e) => setViolationName(e.target.value)}
              placeholder="e.g., Wrong Side Driving"
              className={`${inputClass} h-[48px]`}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the traffic violation"
              className={`${inputClass} py-3`}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">
              Fine Amount
            </label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g., 2000"
              className={`${inputClass} h-[48px]`}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">
              Legal Reference
            </label>
            <input
              type="text"
              value={legalReference}
              onChange={(e) => setLegalReference(e.target.value)}
              placeholder="Legal Reference (e.g., Motor Vehicles Act, S)"
              className={`${inputClass} h-[48px]`}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[14px] font-medium text-[#1A1C1E]">
              Penalty (Optional)
            </label>
            <input
              type="text"
              value={penalty}
              onChange={(e) => setPenalty(e.target.value)}
              placeholder="Additional penalty details"
              className={`${inputClass} h-[48px]`}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/admin/fines')}
              className="rounded-[8px] px-5 py-2.5 text-[14px] font-bold uppercase text-black transition hover:bg-black/5"
            >
              CANCEL
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-[8px] bg-[#4527A0] px-6 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#5E35B1] disabled:opacity-70"
            >
              {submitting ? 'Saving...' : 'Add Fine'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};
