import { useState, useMemo } from "react";
import { Download, DollarSign, TrendingUp, Receipt, Landmark } from "lucide-react";
import GlobalTable from "../../components/common/GlobalTable";

export default function TaxSummaryTab() {
  const [selectedYear, setSelectedYear] = useState("2024");

  const taxHistory = [
    { year: "2024", agi: "$115,000", taxableIncome: "$98,400", deductions: "$16,600", federalTax: "$14,200", stateTax: "$4,850", status: "Drafting", pdfUrl: "#" },
    { year: "2023", agi: "$108,500", taxableIncome: "$94,600", deductions: "$13,900", federalTax: "$13,100", stateTax: "$4,200", status: "Completed", pdfUrl: "#" },
    { year: "2022", agi: "$95,000", taxableIncome: "$82,050", deductions: "$12,950", federalTax: "$11,400", stateTax: "$3,800", status: "Completed", pdfUrl: "#" },
    { year: "2021", agi: "$88,200", taxableIncome: "$75,700", deductions: "$12,550", federalTax: "$10,200", stateTax: "$3,450", status: "Completed", pdfUrl: "#" },
    { year: "2020", agi: "$82,000", taxableIncome: "$69,600", deductions: "$12,400", federalTax: "$9,100", stateTax: "$3,100", status: "Completed", pdfUrl: "#" },
  ];

  const filteredHistory = useMemo(
    () => (selectedYear === "ALL" ? taxHistory : taxHistory.filter((h) => h.year === selectedYear)),
    [selectedYear]
  );

  const parseCurrency = (val: string) => Number(val.replace(/[^0-9.-]+/g, "")) || 0;
  const formatCurrency = (num: number) => `$${num.toLocaleString("en-US")}`;

  const summaryStats = useMemo(() => {
    const totalAgi = filteredHistory.reduce((acc, h) => acc + parseCurrency(h.agi), 0);
    const totalTaxable = filteredHistory.reduce((acc, h) => acc + parseCurrency(h.taxableIncome), 0);
    const totalDeductions = filteredHistory.reduce((acc, h) => acc + parseCurrency(h.deductions), 0);
    const totalTax = filteredHistory.reduce(
      (acc, h) => acc + parseCurrency(h.federalTax) + parseCurrency(h.stateTax),
      0
    );

    return [
      {
        label: selectedYear === "ALL" ? "Total AGI (All Years)" : `AGI (${selectedYear})`,
        value: formatCurrency(totalAgi),
        icon: DollarSign,
        iconBg: "bg-brand-accent/10 text-brand-accent",
      },
      {
        label: "Taxable Income",
        value: formatCurrency(totalTaxable),
        icon: TrendingUp,
        iconBg: "bg-brand-primary/10 text-brand-primary",
      },
      {
        label: "Total Deductions",
        value: formatCurrency(totalDeductions),
        icon: Receipt,
        iconBg: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Total Tax (Fed + State)",
        value: formatCurrency(totalTax),
        icon: Landmark,
        iconBg: "bg-amber-50 text-amber-700",
      },
    ];
  }, [filteredHistory, selectedYear]);

  const columns = [
    {
      header: "Year",
      cell: (item: any) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-brand-primary/10 text-brand-primary border border-brand-primary/20 text-xs font-semibold tabular-nums whitespace-nowrap">
          {item.year}
        </span>
      ),
    },
    {
      header: "AGI",
      accessor: "agi",
      cellClassName: "text-sm text-slate-900 font-semibold tabular-nums whitespace-nowrap",
    },
    {
      header: "Taxable Income",
      accessor: "taxableIncome",
      cellClassName: "text-[13px] text-slate-800 font-medium tabular-nums whitespace-nowrap",
    },
    {
      header: "Deductions",
      accessor: "deductions",
      cellClassName: "text-[13px] text-emerald-700 font-semibold tabular-nums whitespace-nowrap",
    },
    {
      header: "Fed / State Tax",
      cell: (item: any) => (
        <div className="flex flex-col text-xs tabular-nums whitespace-nowrap">
          <span className="text-brand-primary font-semibold">Fed: {item.federalTax}</span>
          <span className="text-slate-700 font-medium mt-0.5">State: {item.stateTax}</span>
        </div>
      ),
    },
    {
      header: "Status",
      cell: (item: any) => (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[11px] font-semibold border whitespace-nowrap ${
            item.status === "Completed"
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-amber-50 text-amber-700 border-amber-200"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              item.status === "Completed" ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {item.status}
        </span>
      ),
    },
    {
      header: "Action",
      align: "right",
      cell: (item: any) => (
        <a
          href={item.pdfUrl}
          onClick={(e) => {
            e.preventDefault();
            alert(`Downloading Tax Return Summary PDF for ${item.year}`);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-brand-accent hover:bg-brand-orange-dark text-white font-medium text-xs shadow-xs transition-colors cursor-pointer whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>PDF</span>
        </a>
      ),
    },
  ];

  return (
    <div className="space-y-5 font-sans">
      {/* Separate Header & Year Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-medium text-slate-900 font-heading">Tax Summary &amp; History</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            View AGI, Taxable Income, Standard/Itemized Deductions, and Federal &amp; State Tax breakdowns.
          </p>
        </div>

        {/* Year Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto p-1 rounded-sm bg-white border border-slate-200 shadow-2xs self-start sm:self-auto">
          {["2024", "2023", "2022", "2021", "2020", "ALL"].map((y) => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all cursor-pointer ${
                selectedYear === y
                  ? "bg-brand-accent text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-sm border border-slate-200 shadow-xs hover:shadow-sm transition-all p-5 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-slate-500 truncate">{stat.label}</p>
                <p className="text-2xl font-medium text-slate-900 mt-1.5 tabular-nums font-heading">
                  {stat.value}
                </p>
              </div>
              <div className={`w-11 h-11 rounded-sm flex items-center justify-center shrink-0 ${stat.iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Separate History Table Card */}
      <div className="bg-white rounded-sm border border-slate-200 shadow-xs overflow-hidden">
        <GlobalTable
          columns={columns}
          data={filteredHistory}
          getRowKey={(item) => item.year}
          enablePagination={true}
          defaultPageSize={5}
          emptyMessage="No tax history records found for the selected year."
        />
      </div>
    </div>
  );
}
