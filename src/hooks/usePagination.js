import { useState } from 'react'

function usePagination(items, pageSize = 5) {
  const [paginationState, setPaginationState] = useState({ page: 1, items })
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = paginationState.items === items
    ? Math.min(paginationState.page, totalPages)
    : 1
  const startIndex = (currentPage - 1) * pageSize
  const setCurrentPage = (page) => setPaginationState({ page, items })

  return {
    currentPage,
    setCurrentPage,
    pageItems: items.slice(startIndex, startIndex + pageSize),
    pageSize,
    totalItems: items.length,
  }
}

export default usePagination
