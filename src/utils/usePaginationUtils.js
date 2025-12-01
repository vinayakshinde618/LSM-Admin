import { useState, useCallback } from 'react';

const usePagination = (initialPage = 1, initialPageSize = 10) => { // Start from 1
    const [page, setPage] = useState(initialPage);
    const [pageSize, setPageSize] = useState(initialPageSize);

    const nextPage = useCallback(() => {
        setPage(prevPage => prevPage + 1);
    }, []);

    const previousPage = useCallback(() => {
        setPage(prevPage => Math.max(1, prevPage - 1)); // Prevent going below 1
    }, []);

    const lastPage = useCallback((totalCount) => {
        setPage(Math.max(1, Math.ceil(totalCount / pageSize))); // Ensure minimum is 1
    }, [pageSize]);

    const firstPage = useCallback(() => {
        setPage(1); // Start from 1 instead of 0
    }, []);

    const handlePageSizeChange = useCallback((newPageSize, totalCount) => {
        setPageSize(newPageSize);
        const newTotalPages = Math.ceil(totalCount / newPageSize);
        if (page > newTotalPages) {
            setPage(1); // Reset to page 1 instead of 0
        }
    }, [page]);

    return {
        page,
        setPage,
        pageSize,
        setPageSize,
        nextPage,
        previousPage,
        lastPage,
        firstPage,
        handlePageSizeChange,
    };
};

export default usePagination;
