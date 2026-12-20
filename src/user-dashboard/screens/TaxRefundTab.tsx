import { useState, useMemo } from "react";
import { DollarSign, ExternalLink, Search } from "lucide-react";
import GlobalTable from "../../components/common/GlobalTable";

export default function TaxRefundTab() {
  const [searchQuery, setSearchQuery] = useState("");

  const refundCards = [
    {
      title: "IRS Federal Tax Refund",
      amount: "$3,420",
      status: "Approved - E-Deposit Processing",
      estDate: "Oct 8, 2026",
      iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      title: "State Tax Refund",
      amount: "$850",
      status: "Processing with State Treasury",
      estDate: "Oct 12, 2026",
      iconBg: "bg-brand-primary/10 text-brand-primary border-brand-primary/20",
    },
    {
      title: "Amended Return (1040-X)",
      amount: "$0",
      status: "No active amendment filed",
      estDate: "N/A",
      iconBg: "bg-slate-100 text-slate-600 border-slate-200",
    },
  ];

  const refundHistory = [
    { year: "2023", type: "Federal Direct Deposit", amount: "$3,150", date: "Feb 22, 2024", status: "Received" },
    { year: "2023", type: "State Refund Check", amount: "$720", date: "Mar 05, 2024", status: "Received" },
    { year: "2022", type: "Federal Direct Deposit", amount: "$2,890", date: "Feb 18, 2023", status: "Received" },
  ];

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return refundHistory;
    return refundHistory.filter((item) =>
      Object.values(item).some((val) => String(val).toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const columns = [
    {
      header: "Tax Year",
      cell: (rh: any) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-brand-primary/10 text-brand-primary border border-brand-primary/20 text-xs font-semibold tabular-nums whitespace-nowrap">
          {rh.year}
        </span>
      ),
    },
    {
      header: "Refund Type",
      accessor: "type",
      cellClassName: "text-[13px] font-medium text-slate-900 whitespace-nowrap",
    },
    {
      header: "Amount",
      accessor: "amount",
      cellClassName: "text-sm font-semibold text-emerald-700 tabular-nums whitespace-nowrap",
    },
    {
      header: "Received Date",
      accessor: "date",
      cellClassName: "text-[13px] font-medium text-slate-700 tabular-nums whitespace-nowrap",
    },
    {
      header: "Status",
      cell: (rh: any) => (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {rh.status}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5 font-sans">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-medium text-slate-900 font-heading">Tax Refund Tracking</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time status of Federal, State, and 1040-X Amended tax refunds.
          </p>
        </div>
        <a
          href="https://www.irs.gov/refunds"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-brand-accent hover:bg-brand-orange-dark text-white font-medium text-xs shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <span>IRS &ldquo;Where&apos;s My Refund?&rdquo; Portal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {refundCards.map((c, idx) => (
          <div
            key={idx}
            className="p-5 rounded-sm bg-white border border-slate-200 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-500">{c.title}</p>
                <div className="text-2xl font-medium text-slate-900 font-heading mt-1.5 tabular-nums">
                  {c.amount}
                </div>
              </div>
              <div className={`w-10 h-10 rounded-sm border flex items-center justify-center shrink-0 ${c.iconBg}`}>
                <DollarSign className="w-5 h-5" />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-600 truncate">{c.status}</span>
              <span className="text-slate-900 font-medium shrink-0 tabular-nums">{c.estDate}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Refund History Log Header & External Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <h3 className="text-base font-semibold text-slate-900 font-heading">
          Historical Refund Deposit Log
        </h3>
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search refund history..."
            className="w-full pl-9 pr-4 py-2 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
          />
        </div>
      </div>

      {/* Separate Table Card */}
      <div className="bg-white rounded-sm border border-slate-200 shadow-xs overflow-hidden">
        <GlobalTable
          columns={columns}
          data={filteredHistory}
          getRowKey={(rh, idx) => `${rh.year}-${rh.type}-${idx}`}
          enablePagination={true}
          defaultPageSize={5}
          emptyMessage="No historical refund deposit records available."
        />
      </div>
    </div>
  );
}
