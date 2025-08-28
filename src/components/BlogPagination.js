import React from 'react';

const BlogPagination = ({ currentPage, setCurrentPage, postsPerPage }) => {
  const totalPosts = 36; // Total number of blog posts
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  
  // Generate page numbers
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPageNumbers = () => {
    const pages = [];
    // const maxVisiblePages = 5;
    
    // Always show first page
    pages.push(
      <li key={1}>
        <button 
          onClick={() => handlePageChange(1)} 
          className={currentPage === 1 ? 'active' : ''}
        >
          1
        </button>
      </li>
    );

    // Calculate start and end of visible pages
    let startPage = Math.max(2, currentPage - 1);
    let endPage = Math.min(totalPages - 1, currentPage + 1);

    // Adjust if we're near the start
    if (currentPage <= 3) {
      endPage = Math.min(4, totalPages - 1);
    }

    // Adjust if we're near the end
    if (currentPage >= totalPages - 2) {
      startPage = Math.max(2, totalPages - 3);
    }

    // Add ellipsis after first page if needed
    if (startPage > 2) {
      pages.push(<li key="ellipsis-start">...</li>);
    }

    // Add middle pages
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <li key={i}>
          <button 
            onClick={() => handlePageChange(i)} 
            className={currentPage === i ? 'active' : ''}
          >
            {i}
          </button>
        </li>
      );
    }

    // Add ellipsis before last page if needed
    if (endPage < totalPages - 1) {
      pages.push(<li key="ellipsis-end">...</li>);
    }

    // Always show last page if there is more than one page
    if (totalPages > 1) {
      pages.push(
        <li key={totalPages}>
          <button 
            onClick={() => handlePageChange(totalPages)} 
            className={currentPage === totalPages ? 'active' : ''}
          >
            {totalPages}
          </button>
        </li>
      );
    }

    return pages;
  };

  return (
    <section id="blog-pagination" className="blog-pagination section">
      <div className="container">
        <div className="d-flex justify-content-center">
          <ul className="pagination">
            <li>
              <button 
                onClick={() => handlePageChange(currentPage - 1)} 
                disabled={currentPage === 1}
                className="prev-next"
              >
                <i className="bi bi-chevron-left"></i>
              </button>
            </li>
            
            {renderPageNumbers()}
            
            <li>
              <button 
                onClick={() => handlePageChange(currentPage + 1)} 
                disabled={currentPage === totalPages}
                className="prev-next"
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default BlogPagination;