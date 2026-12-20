import { useState, useMemo } from "react";
import { Download, FileText, Search } from "lucide-react";
import GlobalTable from "../../components/common/GlobalTable";

export default function FinalReportsTab() {
  const [searchQuery, setSearchQuery] = useState("");

  const reports = [
    { year: "2024", type: "Form 1040 (Federal Draft)", filedDate: "Pending Final Approval", status: "Ready for Review", size: "2.4 MB", url: "#" },
    { year: "2023", type: "Form 1040 (Federal Complete)", filedDate: "Feb 15, 2024", status: "Filed & Accepted", size: "3.1 MB", url: "#" },
    { year: "2023", type: "State Tax Return (Form 540)", filedDate: "Feb 15, 2024", status: "Filed & Accepted", size: "1.8 MB", url: "#" },
    { year: "2022", type: "Form 1040 (Federal Complete)", filedDate: "Feb 10, 2023", status: "Filed & Accepted", size: "2.9 MB", url: "#" },
    { year: "2021", type: "Form 1040 (Federal Complete)", filedDate: "Feb 12, 2022", status: "Filed & Accepted", size: "2.7 MB", url: "#" },
  ];

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return reports;
    return reports.filter((r) =>
      Object.values(r).some((val) => String(val).toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const handleDownloadReport = (type: string, year: string) => {
    alert(`Initiating secure download of ${type} for Tax Year ${year}...`);
  };

  const columns = [
    {
      header: "Tax Year",
      accessor: "year",
      cellClassName: "font-medium text-brand-primary",
    },
    {
      header: "Document / Return Type",
      cell: (r: any) => (
        <div className="font-medium text-slate-900 flex items-center gap-2">
          <FileText className="w-4 h-4 text-brand-accent shrink-0" />
          <span>{r.type}</span>
        </div>
      ),
    },
    {
      header: "IRS Filing Date",
      accessor: "filedDate",
      cellClassName: "text-slate-600",
    },
    {
      header: "Status",
      cell: (r: any) => (
        <span
          className={`px-2.5 py-0.5 rounded-sm text-[11px] font-medium border ${
            r.status === "Filed & Accepted"
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-amber-50 text-amber-700 border-amber-200"
          }`}
        >
          {r.status}
        </span>
      ),
    },
    {
      header: "File Size",
      accessor: "size",
      cellClassName: "text-slate-500 font-mono text-[11px]",
    },
    {
      header: "Download",
      align: "right",
      cell: (r: any) => (
        <button
          onClick={() => handleDownloadReport(r.type, r.year)}
          className="px-3.5 py-1.5 rounded-sm bg-brand-accent hover:bg-brand-orange-dark text-white font-medium text-xs shadow-xs transition-colors flex items-center gap-1.5 ml-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download PDF</span>
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-5 font-sans">
      {/* Separate Header & External Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-medium text-slate-900 font-heading">
            Final Tax Reports &amp; Filings
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Access and download finalized IRS Form 1040s, State Returns, and Audit Protection copies.
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reports by year or type..."
            className="w-full pl-9 pr-4 py-2 rounded-sm border border-slate-300 bg-white text-[13px] font-medium text-slate-900 placeholder:text-slate-400 shadow-2xs hover:border-slate-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
          />
        </div>
      </div>

      {/* Separate Table Card */}
      <div className="bg-white rounded-sm border border-slate-200 shadow-xs overflow-hidden">
        <GlobalTable
          columns={columns}
          data={filteredReports}
          getRowKey={(r, idx) => `${r.year}-${r.type}-${idx}`}
          enablePagination={true}
          defaultPageSize={5}
          emptyMessage="No final tax reports available yet."
        />
      </div>
    </div>
  );
}
