import React from 'react';
import { Link } from 'react-router-dom';

const BlogHeader = () => {
  return (
    <div className="page-title dark-background" style={{backgroundImage: "url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80)"}}>
      <div className="container position-relative">
        <h1>Construction Blog</h1>
        <nav className="breadcrumbs">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li className="current">Blog</li>
          </ol>
        </nav>
      </div>
    </div>
  );
};

export default BlogHeader;