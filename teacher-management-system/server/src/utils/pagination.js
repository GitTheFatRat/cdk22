const getPagination = (page, limit, totalItems) => {
    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const pageLimit = Math.max(1, parseInt(limit, 10) || 10);
    const totalPages = Math.ceil(totalItems / pageLimit) || 1;

    return {
        currentPage,
        limit: pageLimit,
        totalItems,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPrevPage: currentPage > 1,
    };
};

module.exports = {
    getPagination,
};