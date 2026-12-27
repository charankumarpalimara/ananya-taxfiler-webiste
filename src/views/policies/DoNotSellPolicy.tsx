import React, { useState } from 'react';
import {
  ShieldCheck,
  Info,
  XCircle,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';
import { API_BASE_URL } from '../../config/api';

const SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: '1. Your Right to Opt-Out',
    icon: ShieldCheck,
    content: [
      'Under the California Consumer Privacy Act (CCPA) and other applicable U.S. state privacy laws, consumers have the right to opt out of the "sale" or cross-context behavioral sharing of personal information.',
      'Ananya Tax Co does not sell your personal information for money. This page allows you to submit a formal opt-out or data privacy request free of charge and without discrimination.',
    ],
  },
  {
    id: 'what-is-sale',
    title: '2. What Constitutes a "Sale" Under CCPA?',
    icon: Info,
    content: [
      'Under CCPA, a "sale" is broadly defined to include certain disclosures of personal information to third parties for monetary or other valuable consideration.',
      'While Ananya Tax Co does not sell personal data, you may use the form below to formally opt out of any sharing activity or request confirmation regarding how your data is handled.',
    ],
  },
  {
    id: 'what-we-dont-sell',
    title: '3. Information We Never Sell',
    icon: XCircle,
    content: [
      'We never sell your Social Security Number (SSN), Taxpayer Identification Number (ITIN), or government IDs.',
      'We never sell your income documents (W-2, 1099, K-1), bank details, payroll records, bookkeeping data, or filed tax returns.',
      'We never sell your personal contact details (name, email, phone, or home address) to third-party brokers or advertisers.',
    ],
  },
];

export default function DoNotSellPolicy() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requestType: 'Do Not Sell / Share My Personal Information',
    additionalInfo: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not Provided',
          services: ['CCPA Opt-Out Request'],
          notes: `Request Type: ${formData.requestType}${formData.additionalInfo ? ` | Details: ${formData.additionalInfo}` : ''}`,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message || 'Unable to submit your request right now.');
      }
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        requestType: 'Do Not Sell / Share My Personal Information',
        additionalInfo: '',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to submit request. Please email info@ananyataxco.com.');
    } finally {
      setSubmitting(false);
    }
  };

  const optOutForm = (
    <div className="bg-white rounded-sm border border-amber-200/80 p-6 sm:p-7 shadow-xs">
      <h2 className="text-lg font-semibold text-brand-primary font-heading mb-1">
        Submit a Privacy / Opt-Out Request
      </h2>
      <p className="text-xs text-slate-500 mb-5">
        Requests are reviewed and processed within 30 calendar days.
      </p>

      {submitted && (
        <div className="mb-4 p-3.5 rounded-sm bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Your privacy request has been received. Our compliance team will follow up by email.</span>
        </div>
      )}

      {error && (
        <div className="mb-4 p-3.5 rounded-sm bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-medium text-slate-700 block mb-1">Full Name *</label>
            <input
              required
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-sm border border-slate-300 bg-white focus:outline-none focus:border-brand-accent"
            />
          </div>
          <div>
            <label className="font-medium text-slate-700 block mb-1">Email Address *</label>
            <input
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-sm border border-slate-300 bg-white focus:outline-none focus:border-brand-accent"
            />
          </div>
          <div>
            <label className="font-medium text-slate-700 block mb-1">Phone Number</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-sm border border-slate-300 bg-white focus:outline-none focus:border-brand-accent"
            />
          </div>
          <div>
            <label className="font-medium text-slate-700 block mb-1">Request Type</label>
            <select
              value={formData.requestType}
              onChange={(e) => setFormData({ ...formData, requestType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-sm border border-slate-300 bg-white focus:outline-none focus:border-brand-accent"
            >
              <option>Do Not Sell / Share My Personal Information</option>
              <option>Request Copy of My Personal Data</option>
              <option>Request Deletion of Non-Tax Data</option>
              <option>Limit Use of Sensitive Information</option>
            </select>
          </div>
        </div>

        <div>
          <label className="font-medium text-slate-700 block mb-1">Additional Details (Optional)</label>
          <textarea
            rows={3}
            value={formData.additionalInfo}
            onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
            placeholder="Provide any relevant context for your privacy request..."
            className="w-full px-3.5 py-2.5 rounded-sm border border-slate-300 bg-white focus:outline-none focus:border-brand-accent"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-brand-accent hover:bg-brand-orange-dark text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer disabled:opacity-60"
        >
          <Send className="w-3.5 h-3.5" />
          {submitting ? 'Submitting...' : 'Submit Opt-Out Request'}
        </button>
      </form>
    </div>
  );

  return (
    <PolicyLayout
      badge="CCPA & State Privacy Rights"
      title="Do Not Sell or Share My Personal Information"
      subtitle="Exercise your privacy rights under CCPA and applicable state laws regarding how Ananya Tax Co handles personal data."
      sections={SECTIONS}
      extraContent={optOutForm}
    />
  );
}
