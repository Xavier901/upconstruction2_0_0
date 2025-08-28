import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import blog_1 from '../assets/img/blog/blog-1.jpg'
import comments_1 from '../assets/img/blog/comments-1.jpg'
import comments_2 from '../assets/img/blog/comments-2.jpg'
import comments_3 from '../assets/img/blog/comments-3.jpg'

import blog_recent_1 from '../assets/img/blog/blog-recent-1.jpg'
import blog_recent_2 from '../assets/img/blog/blog-recent-2.jpg'
import blog_recent_3 from '../assets/img/blog/blog-recent-3.jpg'

import page_title_bg from '../assets/img/page-title-bg.jpg'

import blog_author from '../assets/img/blog/blog-author.jpg'

const BlogDetails = () => {
  const [commentForm, setCommentForm] = useState({
    name: '',
    email: '',
    website: '',
    comment: ''
  });

  const blogPost = {
    id: 1,
    title: "Understanding CAD Drawings: Workflow, Tools, and Challenges",
    image: blog_1,
    author: "John Doe",
    date: "Jan 1, 2022",
    commentsCount: 12,
    category: "CAD & Design",
    tags: ["CAD", "Engineering", "Design", "Workflow"],
    content: `
      <p>Computer-Aided Design (CAD) plays a pivotal role in modern engineering. With complex tools and evolving workflows, it's essential to stay updated. In this article, we dive into how professionals use CAD in day-to-day tasks.</p>
      <p>From creating detailed 2D plans to generating 3D models, CAD helps engineers visualize and validate designs before production. We'll explore software tools, common practices, and productivity tips.</p>
    `
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCommentForm({
      ...commentForm,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Comment submitted:", commentForm);
    setCommentForm({
      name: '',
      email: '',
      website: '',
      comment: ''
    });
  };

  const comments = [
    {
      id: 1,
      author: "Georgia Reader",
      image: comments_1,
      date: "Jan 1, 2022",
      content: "Very insightful! CAD is definitely essential in architectural planning. Appreciate the tips shared here."
    },
    {
      id: 2,
      author: "Aron Alvarado",
      image: comments_2,
      date: "Jan 1, 2022",
      content: "Helpful overview of CAD workflows. I’d love to see more articles on software comparisons.",
      replies: [
        {
          id: 3,
          author: "Lynda Small",
          image: comments_3,
          date: "Jan 1, 2022",
          content: "Totally agree! Especially when it comes to integrations between CAD and BIM tools."
        }
      ]
    }
  ];

  const recentPosts = [
    {
      id: 1,
      title: "Why Every Engineer Should Learn CAD Basics",
      image: blog_recent_1,
      date: "Jan 1, 2020"
    },
    {
      id: 2,
      title: "Top 5 CAD Tools in 2025",
      image: blog_recent_2,
      date: "Jan 1, 2020"
    },
    {
      id: 3,
      title: "Optimizing CAD Drawings for Team Collaboration",
      image: blog_recent_3,
      date: "Jan 1, 2020"
    }
  ];

  const categories = [
    { name: "CAD", count: 25 },
    { name: "Architecture", count: 12 },
    { name: "Engineering", count: 5 },
    { name: "Design Tools", count: 22 },
    { name: "Productivity", count: 8 },
    { name: "Education", count: 14 }
  ];

  const tags = ["CAD", "Design", "Tools", "3D Modeling", "Drafting", "Workflow", "Engineering", "Productivity"];

  return (
    <main className="main">
      <div className="page-title dark-background" style={{ backgroundImage: `url(${page_title_bg})` }}>
        <div className="container position-relative">
          <h1>CAD Blog Insights</h1>
          <nav className="breadcrumbs">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li className="current">CAD Blog Details</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <section id="blog-details" className="blog-details section">
              <div className="container">
                <article className="article">
                  <div className="post-img">
                    <img src={blogPost.image} alt={blogPost.title} className="img-fluid" />
                  </div>

                  <h2 className="title">{blogPost.title}</h2>

                  <div className="meta-top">
                    <ul>
                      <li className="d-flex align-items-center">
                        <i className="bi bi-person"></i> 
                        <Link to="#">{blogPost.author}</Link>
                      </li>
                      <li className="d-flex align-items-center">
                        <i className="bi bi-clock"></i> 
                        <Link to="#"><time dateTime="2022-01-01">{blogPost.date}</time></Link>
                      </li>
                      <li className="d-flex align-items-center">
                        <i className="bi bi-chat-dots"></i> 
                        <Link to="#blog-comments">{blogPost.commentsCount} Comments</Link>
                      </li>
                    </ul>
                  </div>

                  <div className="content" dangerouslySetInnerHTML={{ __html: blogPost.content }} />

                  <blockquote>
                    <p>
                      "CAD software bridges the gap between concept and creation. It’s where ideas take shape, pixel by pixel, into precise plans."
                    </p>
                  </blockquote>

                  <h3>Tips to Improve Your CAD Workflow</h3>
                  <p>
                    Learn to use shortcuts, layer management, and templates to save hours of drafting. Avoid over-dimensioning and always keep your units consistent.
                  </p>

                  <h3>Common CAD Challenges</h3>
                  <p>
                    Collaborating on large files, file corruption, and software crashes are common issues. Backups and version control are your best friends.
                  </p>

                  <div className="meta-bottom">
                    <div>
                      <i className="bi bi-folder"></i>
                      <ul className="cats">
                        <li><Link to="#">{blogPost.category}</Link></li>
                      </ul>
                    </div>

                    <div>
                      <i className="bi bi-tags"></i>
                      <ul className="tags">
                        {blogPost.tags.map((tag, index) => (
                          <li key={index}><Link to="#">{tag}</Link></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <section id="blog-author" className="blog-author section">
              <div className="container">
                <div className="author-container d-flex align-items-center">
                  <img src={blog_author} className="rounded-circle flex-shrink-0" alt="Jane Smith - CAD Specialist" />
                  <div>
                    <h4>Jane Smith</h4>
                    <div className="social-links">
                      <a href="https://x.com/#" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
                      <a href="https://facebook.com/#" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                      <a href="https://instagram.com/#" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                    </div>
                    <p>
                      Jane is a senior CAD designer with over 10 years of experience in architecture and mechanical engineering. She shares tips, tutorials, and case studies to help others master the craft.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="blog-comments" className="blog-comments section">
              <div className="container">
                <h4 className="comments-count">{comments.length} Comments</h4>

                {comments.map(comment => (
                  <div key={comment.id} id={`comment-${comment.id}`} className="comment">
                    <div className="d-flex">
                      <div className="comment-img">
                        <img src={comment.image} alt={comment.author} />
                      </div>
                      <div>
                        <h5>
                          <Link to="">{comment.author}</Link> 
                          <Link to="#" className="reply"><i className="bi bi-reply-fill"></i> Reply</Link>
                        </h5>
                        <time dateTime="2022-01-01">{comment.date}</time>
                        <p>{comment.content}</p>
                      </div>
                    </div>

                    {comment.replies && comment.replies.map(reply => (
                      <div key={reply.id} id={`comment-reply-${reply.id}`} className="comment comment-reply">
                        <div className="d-flex">
                          <div className="comment-img">
                            <img src={reply.image} alt={reply.author} />
                          </div>
                          <div>
                            <h5>
                              <Link to="">{reply.author}</Link> 
                              <Link to="#" className="reply"><i className="bi bi-reply-fill"></i> Reply</Link>
                            </h5>
                            <time dateTime="2022-01-01">{reply.date}</time>
                            <p>{reply.content}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            <section id="comment-form" className="comment-form section">
              <div className="container">
                <form onSubmit={handleSubmit}>
                  <h4>Leave a Comment</h4>
                  <p>Your email will not be shared. Required fields are marked *</p>
                  <div className="row">
                    <div className="col-md-6 form-group">
                      <input 
                        name="name" 
                        type="text" 
                        className="form-control" 
                        placeholder="Your Name*" 
                        value={commentForm.name}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                    <div className="col-md-6 form-group">
                      <input 
                        name="email" 
                        type="email" 
                        className="form-control" 
                        placeholder="Your Email*" 
                        value={commentForm.email}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col form-group">
                      <input 
                        name="website" 
                        type="url" 
                        className="form-control" 
                        placeholder="Your Website (optional)" 
                        value={commentForm.website}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col form-group">
                      <textarea 
                        name="comment" 
                        className="form-control" 
                        placeholder="Your Comment*" 
                        value={commentForm.comment}
                        onChange={handleInputChange}
                        required
                      ></textarea>
                    </div>
                  </div>

                  <div className="text-center">
                    <button type="submit" className="btn btn-primary">Submit Comment</button>
                  </div>
                </form>
              </div>
            </section>
          </div>

          <div className="col-lg-4 sidebar">
            <div className="widgets-container">
              <div className="search-widget widget-item">
                <h3 className="widget-title">Search Articles</h3>
                <form action="">
                  <input type="text" placeholder="Search CAD topics..." />
                  <button type="submit" title="Search"><i className="bi bi-search"></i></button>
                </form>
              </div>

              <div className="categories-widget widget-item">
                <h3 className="widget-title">Topics</h3>
                <ul className="mt-3">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <Link to="#">{category.name} <span>({category.count})</span></Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="recent-posts-widget widget-item">
                <h3 className="widget-title">Recent Articles</h3>
                {recentPosts.map(post => (
                  <div key={post.id} className="post-item">
                    <img src={post.image} alt={post.title} className="flex-shrink-0" />
                    <div>
                      <h4><Link to={`/blog-details/${post.id}`}>{post.title}</Link></h4>
                      <time dateTime="2020-01-01">{post.date}</time>
                    </div>
                  </div>
                ))}
              </div>

              <div className="tags-widget widget-item">
                <h3 className="widget-title">Tags</h3>
                <ul>
                  {tags.map((tag, index) => (
                    <li key={index}><Link to="#">{tag}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default BlogDetails;
