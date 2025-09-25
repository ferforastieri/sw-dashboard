import { useState } from 'react'

interface UsePaginationProps {
  initialPage?: number
  initialPageSize?: number
}

interface UsePaginationReturn {
  page: number
  pageSize: number
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
  handlePageChange: (page: number) => void
  handlePageSizeChange: (pageSize: number) => void
  resetPagination: () => void
}

export function usePagination({
  initialPage = 1,
  initialPageSize = 10
}: UsePaginationProps = {}): UsePaginationReturn {
  const [page, setPage] = useState(initialPage)
  const [pageSize, setPageSize] = useState(initialPageSize)

  const handlePageChange = (newPage: number) => {
    setPage(newPage)
  }

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize)
    setPage(1) // Reset to first page when changing page size
  }

  const resetPagination = () => {
    setPage(initialPage)
    setPageSize(initialPageSize)
  }

  return {
    page,
    pageSize,
    setPage,
    setPageSize,
    handlePageChange,
    handlePageSizeChange,
    resetPagination
  }
}
