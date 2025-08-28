import React, { useState } from 'react';
import BlogHeader from '../components/headers/BlogHeader';
import BlogPosts from '../components/BlogPosts';
import BlogPagination from '../components/BlogPagination';

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  return (
    <div className="blog-page">
      <BlogHeader />
      <main className="main">
        <BlogPosts currentPage={currentPage} postsPerPage={postsPerPage} />
        <BlogPagination 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          postsPerPage={postsPerPage}
        />
      </main>
    </div>
  );
};

export default Blog;