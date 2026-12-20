import React, { useState, useMemo } from 'react';
import GlobalPagination from './GlobalPagination';

export interface GlobalTableColumn<T = any> {
  key?: string;
  header: string;
  accessor?: string;
  cell?: (row: T) => React.ReactNode;
  cellClassName?: string;
  headerClassName?: string;
  align?: string;
}

export interface GlobalTableProps<T = any> {
  columns?: GlobalTableColumn<T>[];
  data?: T[];
  getRowKey?: (row: T, index: number) => string | number;
  emptyMessage?: string;
  hoverable?: boolean;
  striped?: boolean;
  compact?: boolean;
  className?: string;
  enablePagination?: boolean;
  defaultPageSize?: number;
  pageSizeOptions?: number[];
  currentPage?: number;
  onPageChange?: (page: number) => void;
  pageSize?: number;
  onPageSizeChange?: (size: number) => void;
}

/**
 * Reusable Global Table Component with Pagination
 */
export default function GlobalTable({
  columns = [],
  data = [],
  getRowKey,
  emptyMessage = "No records found.",
  hoverable = true,
  striped = false,
  compact = false,
  className = "",

  // Integrated Pagination
  enablePagination = false,
  defaultPageSize = 10,
  pageSizeOptions = [5, 10, 20, 50],
  currentPage: externalPage,
  onPageChange: externalOnPageChange,
  pageSize: externalPageSize,
  onPageSizeChange: externalOnPageSizeChange,
}: GlobalTableProps) {
  const [internalPage, setInternalPage] = useState(1);
  const [internalPageSize, setInternalPageSize] = useState(defaultPageSize);

  const currentPage = externalPage !== undefined ? externalPage : internalPage;
  const pageSize = externalPageSize !== undefined ? externalPageSize : internalPageSize;

  const handlePageChange = (newPage) => {
    if (externalOnPageChange) {
      externalOnPageChange(newPage);
    } else {
      setInternalPage(newPage);
    }
  };

  const handlePageSizeChange = (newSize) => {
    if (externalOnPageSizeChange) {
      externalOnPageSizeChange(newSize);
    } else {
      setInternalPageSize(newSize);
      setInternalPage(1);
    }
  };

  // Pagination Calculation
  const totalItems = data.length;
  const shouldPaginate = enablePagination && totalItems > 0;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;

  const displayData = useMemo(() => {
    if (!shouldPaginate) return data;
    const start = (currentPage - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [data, shouldPaginate, currentPage, pageSize]);

  const getCellContent = (col, row, idx) => {
    if (col.cell) {
      return col.cell(row, idx);
    }
    if (typeof col.accessor === 'function') {
      return col.accessor(row, idx);
    }
    if (typeof col.accessor === 'string') {
      return row[col.accessor] ?? '';
    }
    return '';
  };

  const defaultKeyExtractor = (row, idx) => {
    if (getRowKey) return getRowKey(row, idx);
    return row?._id || row?.id || row?.year || idx;
  };

  const getAlignClass = (align) => {
    if (align === 'center') return 'text-center';
    if (align === 'right') return 'text-right';
    return 'text-left';
  };

  return (
    <div className={`rounded-sm border border-slate-200/80 shadow-xs bg-white overflow-hidden ${className}`}>
      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-100 text-slate-700 font-medium uppercase text-[11px] tracking-wider">
              {columns.map((col, idx) => (
                <th
                  key={col.key || idx}
                  className={`py-3 px-4 font-medium whitespace-nowrap ${getAlignClass(col.align)} ${col.headerClassName || ''}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-normal">
            {displayData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className="py-8 px-4 text-center text-slate-400 italic text-xs"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              displayData.map((row, rowIdx) => (
                <tr
                  key={defaultKeyExtractor(row, rowIdx)}
                  className={`transition-colors ${
                    hoverable ? 'hover:bg-slate-50/80' : ''
                  } ${
                    striped && rowIdx % 2 === 1 ? 'bg-slate-50/40' : ''
                  }`}
                >
                  {columns.map((col, colIdx) => (
                    <td
                      key={col.key || colIdx}
                      className={`${compact ? 'py-2.5 px-3' : 'py-4 px-4'} ${getAlignClass(col.align)} ${col.cellClassName || ''}`}
                    >
                      {getCellContent(col, row, rowIdx)}
                    </td>
                  ))}
                </tr>
              )))}
          </tbody>
        </table>
      </div>

      {/* Optional Integrated Pagination */}
      {shouldPaginate && (
        <GlobalPagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={totalItems}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          pageSizeOptions={pageSizeOptions}
        />
      )}
    </div>
  );
}
