function ArrowIcon({ direction }) {
  return (
    <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 24 24" width="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      {direction === 'previous' ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  )
}

function Pagination({ currentPage, onPageChange, pageSize, totalItems }) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const lastItem = Math.min(currentPage * pageSize, totalItems)

  return (
    <nav aria-label="Table pagination" className="flex flex-col gap-3 border-t border-[#dee2e6] px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-5">
      <p aria-live="polite" className="m-0 text-center text-[10px] text-[#666666] sm:text-left">
        Page {currentPage} of {totalPages}<span className="mx-1.5 text-[#666666]">·</span>
        Showing {firstItem}-{lastItem} of {totalItems} records
      </p>
      <div className="flex w-full gap-2 sm:w-auto">
        <button
          aria-label="Previous page"
          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#dee2e6] bg-white px-3 text-[10px] font-semibold text-[#2c3e50] transition hover:bg-[#f8f9fa] disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          type="button"
        >
          <ArrowIcon direction="previous" />Previous
        </button>
        <button
          aria-label="Next page"
          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#dee2e6] bg-white px-3 text-[10px] font-semibold text-[#2c3e50] transition hover:bg-[#f8f9fa] disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          type="button"
        >
          Next<ArrowIcon direction="next" />
        </button>
      </div>
    </nav>
  )
}

export default Pagination