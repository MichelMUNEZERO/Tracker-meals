import { useState } from 'react'

// resetKey: go back to page 1 only when this value changes (for example the
// search text and filters). Editing or removing an item keeps the current
// page. Without a resetKey, any new items list resets to page 1.
function usePagination(items, pageSize = 5, resetKey = items) {
  const [paginationState, setPaginationState] = useState({ page: 1, resetKey })
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = Object.is(paginationState.resetKey, resetKey)
    ? Math.min(paginationState.page, totalPages)
    : 1
  const startIndex = (currentPage - 1) * pageSize
  const setCurrentPage = (page) => setPaginationState({ page, resetKey })

  return {
    currentPage,
    setCurrentPage,
    pageItems: items.slice(startIndex, startIndex + pageSize),
    pageSize,
    totalItems: items.length,
  }
}

export default usePagination
