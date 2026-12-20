"use client";

import { useState, useMemo } from "react";
import { Send, MessageSquare, PhoneCall, Mail, CheckCircle2, Loader2, Search } from "lucide-react";
import GlobalTable from "../../components/common/GlobalTable";

export default function SupportTab() {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("Tax Preparation");
  const [priority, setPriority] = useState("Medium");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const [tickets, setTickets] = useState([
    { id: "TCK-8902", subject: "W-2 Exemption Question", category: "Tax Preparation", priority: "Medium", status: "Open", date: "Sep 28, 2026" },
    { id: "TCK-7611", subject: "Direct Deposit Routing Verification", category: "Account & Bank", priority: "High", status: "Resolved", date: "Sep 20, 2026" },
  ]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTickets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return tickets;
    return tickets.filter((t) =>
      Object.values(t).some(
        (v) => (typeof v === "string" || typeof v === "number") && String(v).toLowerCase().includes(q)
      )
    );
  }, [tickets, searchQuery]);

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    if (!subject || !message) return;

    setLoading(true);
    setTimeout(() => {
      const newTck = {
        id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
        subject,
        category,
        priority,
        status: "Open",
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      };
      setTickets([newTck, ...tickets]);
      setMsg({ type: "success", text: "Support ticket created successfully! Representative will reply shortly." });
      setSubject("");
      setMessage("");
      setLoading(false);
    }, 600);
  };

  const columns = [
    {
      header: "Ticket ID",
      accessor: "id",
      cellClassName: "font-mono font-medium text-brand-primary",
    },
    {
      header: "Subject",
      accessor: "subject",
      cellClassName: "font-medium text-slate-900",
    },
    {
      header: "Category",
      accessor: "category",
      cellClassName: "text-slate-600",
    },
    {
      header: "Priority",
      accessor: "priority",
      cellClassName: "text-slate-600",
    },
    {
      header: "Created Date",
      accessor: "date",
      cellClassName: "text-slate-500",
    },
    {
      header: "Status",
      cell: (t) => (
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${t.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
          }`}>
          {t.status}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-8 font-sans">
      <div className="bg-white p-6 sm:p-8 rounded-sm border border-slate-200 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-xl font-medium text-slate-900 font-heading">Customer Support & Ticketing</h2>
          <p className="text-xs text-slate-500 mt-1">Submit support tickets directly to your assigned tax representative or reach our support hotline.</p>
        </div>

        {msg.text && (
          <div className={`p-4 rounded-sm text-xs font-medium flex items-center gap-2 ${msg.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"
            }`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{msg.text}</span>
          </div>
        )}

        {/* Support Direct Contact Header Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-sm bg-slate-50 border border-slate-200 flex items-center gap-4">
            <div className="p-3 rounded-sm bg-brand-orange text-white">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-900">Direct Support Hotline</div>
              <div className="text-sm font-medium text-brand-primary font-mono mt-0.5">+1 (800) 555-TAX-HELP</div>
            </div>
          </div>

          <div className="p-5 rounded-sm bg-slate-50 border border-slate-200 flex items-center gap-4">
            <div className="p-3 rounded-sm bg-brand-primary text-white">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-900">Dedicated Email Representative</div>
              <div className="text-xs font-medium text-slate-600 mt-0.5">info@ananyataxco.com</div>
            </div>
          </div>
        </div>

        {/* Submit Ticket Form */}
        <form onSubmit={handleSubmitTicket} className="p-6 rounded-sm bg-slate-50 border border-slate-200 space-y-4">
          <h3 className="text-sm font-medium text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-brand-primary" />
            <span>Create New Support Ticket</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-[13px] font-semibold text-slate-800">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all bg-white"
                placeholder="Brief summary of inquiry"
                required
              />
            </div>
            <div>
              <label className="text-[13px] font-semibold text-slate-800">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all bg-white"
              >
                <option value="Tax Preparation">Tax Preparation</option>
                <option value="Document Upload">Document Upload</option>
                <option value="Account & Bank">Account & Bank</option>
                <option value="Billing & Pricing">Billing & Pricing</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-[13px] font-semibold text-slate-800">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
            <div className="sm:col-span-3">
              <label className="text-[13px] font-semibold text-slate-800">Detailed Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full mt-1 px-4 py-2.5 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all bg-white"
                placeholder="Describe your issue or question..."
                required
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-brand-orange hover:bg-brand-orange-dark text-white rounded-sm font-medium text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>Submit Ticket</span>
            </button>
          </div>
        </form>

        {/* Tickets List */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <h3 className="text-base font-semibold text-slate-900">
              My Support Tickets ({filteredTickets.length})
            </h3>
            <div className="relative w-full sm:max-w-xs">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search support tickets..."
                className="w-full pl-9 pr-4 py-2 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
              />
            </div>
          </div>
          <GlobalTable
            columns={columns}
            data={filteredTickets}
            getRowKey={(t) => t.id}
            enablePagination={true}
            defaultPageSize={5}
            emptyMessage="No support tickets created yet."
          />
        </div>
      </div>
    </div>
  );
}
