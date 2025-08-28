import React from 'react';
import { Link } from 'react-router-dom';

const RecentBlogPosts = () => {
  const blogPosts = [
    {
      title: "Sustainable Building Practices for Modern Construction",
      date: "December 12",
      author: "Julia Parker",
      category: "Sustainability",
      image: "assets/img/blog/blog-1.jpg",
      excerpt: "Exploring the latest eco-friendly construction methods and materials that reduce environmental impact while maintaining structural integrity."
    },
    {
      title: "The Future of Smart Home Technology in Construction",
      date: "July 17",
      author: "Michael Douglas",
      category: "Technology",
      image: "assets/img/blog/blog-2.jpg",
      excerpt: "How integrating smart technology during construction can enhance home efficiency, security, and value for homeowners."
    },
    {
      title: "Managing Construction Projects During Challenging Times",
      date: "September 05",
      author: "Lisa Hunter",
      category: "Management",
      image: "assets/img/blog/blog-3.jpg",
      excerpt: "Strategies for maintaining project timelines and budgets despite supply chain issues and other external challenges."
    }
  ];

  return (
    <section id="recent-blog-posts" className="recent-blog-posts section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Recent Blog Posts</h2>
        <p>Insights and updates from the construction industry</p>
      </div>

      <div className="container">
        <div className="row gy-5">
          {blogPosts.map((post, index) => (
            <div key={index} className="col-xl-4 col-md-6">
              <div className="post-item position-relative h-100" data-aos="fade-up" data-aos-delay={(index + 1) * 100}>
                <div className="post-img position-relative overflow-hidden">
                  <img src={post.image} className="img-fluid" alt={post.title} />
                  <span className="post-date">{post.date}</span>
                </div>

                <div className="post-content d-flex flex-column">
                  <h3 className="post-title">{post.title}</h3>

                  <div className="meta d-flex align-items-center">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-person"></i> <span className="ps-2">{post.author}</span>
                    </div>
                    <span className="px-3 text-black-50">/</span>
                    <div className="d-flex align-items-center">
                      <i className="bi bi-folder2"></i> <span className="ps-2">{post.category}</span>
                    </div>
                  </div>

                  <hr />

                  <Link to="/blog-details" className="readmore stretched-link">
                    <span>Read More</span><i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentBlogPosts;