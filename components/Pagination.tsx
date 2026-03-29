interface PaginationProps {
  page: number;
  size: number;
  loading: boolean;
  hasMoreResults: boolean; // boolean indicating if 'Next' should be active
  pageSizes: number[];
  onPageChange: (newPage: number) => void;
  onSizeChange: (newSize: number) => void;
}

export function Pagination({
  page,
  size,
  loading,
  hasMoreResults,
  pageSizes,
  onPageChange,
  onSizeChange,
}: PaginationProps) {
  return (
    <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-10 bg-neutral-900/50 p-4 rounded-2xl border border-neutral-800 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <label className="text-neutral-300 font-medium">Itens por página:</label>
        <select
          value={size}
          onChange={(e) => onSizeChange(Number(e.target.value))}
          className="bg-neutral-800 text-white border border-neutral-700 rounded-lg px-3 py-2 cursor-pointer outline-none focus:ring-2 focus:ring-purple-500 transition-shadow appearance-none min-w-[80px]"
        >
          {pageSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4 bg-neutral-800/80 p-1 rounded-xl">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1 || loading}
          className="px-4 py-2 text-sm font-semibold text-white bg-transparent hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
        >
          ← Anterior
        </button>
        <span className="font-medium text-neutral-300 min-w-[80px] text-center">
          Página {page}
        </span>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={!hasMoreResults || loading}
          className="px-4 py-2 text-sm font-semibold text-white bg-transparent hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
        >
          Próxima →
        </button>
      </div>
    </div>
  );
}
