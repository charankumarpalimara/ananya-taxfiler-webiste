"use client";

import { useState, useEffect, useMemo } from "react";
import { Share2, Copy, Mail, CheckCircle2, Gift, Plus, Loader2, Search } from "lucide-react";
import { getReferrals, createReferral } from "../../services/api";
import GlobalTable from "../../components/common/GlobalTable";

export default function ReferralsTab({ user }) {
  const [referrals, setReferrals] = useState([]);
  const [copied, setCopied] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [searchQuery, setSearchQuery] = useState("");

  const filteredReferrals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return referrals;
    return referrals.filter((ref) =>
      Object.values(ref).some(
        (v) => (typeof v === "string" || typeof v === "number") && String(v).toLowerCase().includes(q)
      )
    );
  }, [referrals, searchQuery]);

  const referralCode = user?.referralId || "IRS-2024-REF";

  const fetchReferralList = async () => {
    try {
      const res = await getReferrals();
      if (res && res.success && Array.isArray(res.data)) {
        setReferrals(res.data);
      }
    } catch (err) {
      console.error("Error fetching referrals:", err);
    }
  };

  useEffect(() => {
    fetchReferralList();
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendInvite = async (e) => {
    e.preventDefault();
    if (!inviteEmail) return;

    setLoading(true);
    setMsg({ type: "", text: "" });
    try {
      const res = await createReferral({
        referredName: inviteName || "Invited Friend",
        referredEmail: inviteEmail,
        referralCode: referralCode,
      });

      if (res && res.success) {
        setMsg({ type: "success", text: `Invitation sent to ${inviteEmail}!` });
        setInviteName("");
        setInviteEmail("");
        fetchReferralList();
      } else {
        setMsg({ type: "error", text: res?.message || "Failed to create referral" });
      }
    } catch (err) {
      setMsg({ type: "error", text: "Failed to send referral." });
    } finally {
      setLoading(false);
    }
  };

  const mailtoUrl = `mailto:${inviteEmail || ''}?subject=Tax Filing Special Offer&body=Use my Ananya Tax Co referral code ${referralCode} to get $50 reward on your tax filing!`;

  const totalEarned = referrals.filter(r => r.rewardStatus === 'paid' || r.referralStatus === 'completed').length * 50;
  const completedCount = referrals.filter(r => r.referralStatus === 'completed').length;

  const columns = [
    {
      header: "Referred Contact",
      cell: (ref: any) => (
        <div className="flex items-center gap-2.5 whitespace-nowrap">
          <div className="w-8 h-8 rounded-sm bg-brand-accent text-white flex items-center justify-center font-medium text-xs shrink-0">
            {(ref.referredName || "U")[0]?.toUpperCase()}
          </div>
          <span className="text-[13px] font-semibold text-slate-900">
            {ref.referredName || "Client"}
          </span>
        </div>
      ),
    },
    {
      header: "Email",
      accessor: "referredEmail",
      cellClassName: "text-[13px] font-medium text-slate-700 whitespace-nowrap",
    },
    {
      header: "Status",
      cell: (ref: any) => {
        const isCompleted = ref.referralStatus === "completed";
        return (
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[11px] font-semibold border capitalize whitespace-nowrap ${
              isCompleted
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-amber-50 text-amber-700 border-amber-200"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isCompleted ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            {ref.referralStatus || "pending"}
          </span>
        );
      },
    },
    {
      header: "Reward Amount",
      cell: (ref: any) => (
        <span className="text-sm font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
          ${ref.rewardAmount || 50}
        </span>
      ),
    },
    {
      header: "Payout Status",
      cell: (ref: any) => {
        const isPaid = ref.rewardStatus === "paid";
        return (
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-sm text-[11px] font-semibold uppercase border whitespace-nowrap ${
              isPaid
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-slate-100 text-slate-700 border-slate-200"
            }`}
          >
            {ref.rewardStatus || "pending"}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-5 font-sans">
      {/* Top Header */}
      <div>
        <h2 className="text-xl font-medium text-slate-900 font-heading">
          Referral &amp; Rewards Program
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Share your unique referral code with friends and family. Earn $50 for every completed tax return!
        </p>
      </div>

      {/* Code & Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-sm bg-white border border-slate-200 shadow-xs space-y-3 md:col-span-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
            Your Referral Code
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 rounded-sm bg-brand-primary/10 font-mono font-semibold text-base text-brand-primary border border-brand-primary/20 tracking-wider">
              {referralCode}
            </div>
            <button
              onClick={copyToClipboard}
              className="px-3.5 py-2.5 rounded-sm bg-brand-accent hover:bg-brand-orange-dark text-white font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied!" : "Copy Code"}</span>
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Share this code with your contacts or generate a direct email invite below.
          </p>
        </div>

        <div className="p-5 rounded-sm bg-white border border-slate-200 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-slate-500">Total Rewards Earned</p>
              <div className="text-2xl font-medium text-slate-900 font-heading mt-1.5 tabular-nums">
                ${totalEarned}
              </div>
            </div>
            <div className="w-10 h-10 rounded-sm bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 text-xs text-slate-600">
            {completedCount} Completed Filings
          </div>
        </div>
      </div>

      {/* Invite Form Card */}
      <div className="bg-white p-5 sm:p-6 rounded-sm border border-slate-200 shadow-xs space-y-5">

        {msg.text && (
          <div className={`p-4 rounded-sm text-xs font-medium flex items-center gap-2 ${
            msg.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"
          }`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{msg.text}</span>
          </div>
        )}

        {/* Create Referral Form */}
        <form onSubmit={handleSendInvite} className="p-6 rounded-sm bg-slate-50 border border-slate-200 space-y-4">
          <h3 className="text-sm font-medium text-slate-900 flex items-center gap-2">
            <Mail className="w-4 h-4 text-brand-orange" />
            <span>Send Direct Referral Invitation</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[13px] font-semibold text-slate-800">Friend's Name</label>
              <input
                type="text"
                value={inviteName}
                onChange={(e) => setInviteName(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all bg-white"
                placeholder="Jane Smith"
              />
            </div>
            <div>
              <label className="text-[13px] font-semibold text-slate-800">Friend's Email Address</label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all bg-white"
                placeholder="jane@example.com"
                required
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <a
              href={mailtoUrl}
              className="text-xs font-medium text-brand-primary hover:underline flex items-center gap-1"
            >
              <Share2 className="w-4 h-4" /> Open Email Client with Mailto Link
            </a>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white rounded-sm font-medium text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              <span>Send Invite</span>
            </button>
          </div>
        </form>
      </div>

      {/* Referrals List Table Section */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900 font-heading">
            Referrals Tracked ({filteredReferrals.length})
          </h3>
          <div className="relative w-full sm:max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search referrals..."
              className="w-full pl-9 pr-4 py-2 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
            />
          </div>
        </div>
        <div className="bg-white rounded-sm border border-slate-200 shadow-xs overflow-hidden">
          <GlobalTable
            columns={columns}
            data={filteredReferrals}
            getRowKey={(ref) => ref._id || ref.id}
            enablePagination={true}
            defaultPageSize={5}
            emptyMessage="No referrals tracked yet. Send your first invite above!"
          />
        </div>
      </div>
    </div>
  );
}
