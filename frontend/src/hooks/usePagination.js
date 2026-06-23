import { useState, useCallback } from 'react';

export const usePagination = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(0);

  const goToPage = useCallback((newPage) => {
    setPage(Math.max(1, newPage));
  }, []);

  const nextPage = useCallback(() => {
    if (page < pages) {
      setPage(page + 1);
    }
  }, [page, pages]);

  const prevPage = useCallback(() => {
    if (page > 1) {
      setPage(page - 1);
    }
  }, [page]);

  const updateTotal = useCallback((newTotal, newLimit) => {
    setTotal(newTotal);
    const calculatedPages = Math.ceil(newTotal / (newLimit || limit));
    setPages(calculatedPages);
    if (page > calculatedPages) {
      setPage(Math.max(1, calculatedPages));
    }
  }, [page, limit]);

  const resetPagination = useCallback(() => {
    setPage(initialPage);
    setTotal(0);
    setPages(0);
  }, [initialPage]);

  return {
    page,
    limit,
    total,
    pages,
    goToPage,
    nextPage,
    prevPage,
    setLimit,
    updateTotal,
    resetPagination
  };
};