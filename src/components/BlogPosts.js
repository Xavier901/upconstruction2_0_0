import React from 'react';
import { Link } from 'react-router-dom';

const BlogPosts = ({ currentPage, postsPerPage }) => {
  const blogPosts = [
    {
      id: 1,
      title: "Sustainable Building Practices for Modern Construction",
      date: "December 12",
      author: "Robert Johnson",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Exploring the latest eco-friendly construction methods and materials that reduce environmental impact while maintaining structural integrity.",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "The Future of Smart Home Technology in Construction",
      date: "March 19",
      author: "Sarah Williams",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "How integrating smart technology during construction can enhance home efficiency, security, and value for homeowners.",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Managing Construction Projects During Challenging Times",
      date: "June 24",
      author: "Michael Chen",
      category: "Management",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Strategies for maintaining project timelines and budgets despite supply chain issues and other external challenges.",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Innovative Materials Revolutionizing the Construction Industry",
      date: "August 05",
      author: "Amanda Rodriguez",
      category: "Materials",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Discover the cutting-edge materials that are changing how we build, from self-healing concrete to transparent wood.",
      readTime: "7 min read"
    },
    {
      id: 5,
      title: "Safety Protocols Every Construction Site Should Implement",
      date: "September 17",
      author: "David Wilson",
      category: "Safety",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Essential safety measures and protocols to protect workers and ensure compliance with industry regulations.",
      readTime: "5 min read"
    },
    {
      id: 6,
      title: "Cost-Effective Construction Techniques for Budget Projects",
      date: "December 07",
      author: "Jennifer Martinez",
      category: "Budgeting",
      image: "https://images.unsplash.com/photo-1465433045946-ba6506ce5a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Practical approaches to reduce construction costs without compromising on quality or safety standards.",
      readTime: "4 min read"
    },
    {
      id: 7,
      title: "Green Building Certification: What You Need to Know",
      date: "January 15",
      author: "Robert Johnson",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Understanding LEED, BREEAM, and other green building certification systems and their benefits.",
      readTime: "8 min read"
    },
    {
      id: 8,
      title: "The Role of Drones in Modern Construction Projects",
      date: "February 22",
      author: "Michael Chen",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "How drone technology is transforming site surveys, progress monitoring, and safety inspections.",
      readTime: "5 min read"
    },
    {
      id: 9,
      title: "Weather-Proofing Construction Sites: Best Practices",
      date: "April 10",
      author: "David Wilson",
      category: "Management",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Strategies to protect construction sites and materials from weather-related damage and delays.",
      readTime: "6 min read"
    },
    {
      id: 10,
      title: "Modular Construction: The Future of Building?",
      date: "May 28",
      author: "Sarah Williams",
      category: "Innovation",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Exploring the benefits and challenges of modular construction techniques in modern building projects.",
      readTime: "7 min read"
    },
    {
      id: 11,
      title: "Construction Waste Management and Recycling Solutions",
      date: "July 14",
      author: "Jennifer Martinez",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Effective strategies for reducing, reusing, and recycling construction waste to minimize environmental impact.",
      readTime: "5 min read"
    },
    {
      id: 12,
      title: "Building Information Modeling (BIM) Explained",
      date: "October 30",
      author: "Amanda Rodriguez",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1592280771190-3e2eabf5f3f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Understanding how BIM technology is revolutionizing design, construction, and facility management.",
      readTime: "9 min read"
    },
    {
      id: 1,
      title: "Sustainable Building Practices for Modern Construction",
      date: "December 12",
      author: "Robert Johnson",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Exploring the latest eco-friendly construction methods and materials that reduce environmental impact while maintaining structural integrity.",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "The Future of Smart Home Technology in Construction",
      date: "March 19",
      author: "Sarah Williams",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "How integrating smart technology during construction can enhance home efficiency, security, and value for homeowners.",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Managing Construction Projects During Challenging Times",
      date: "June 24",
      author: "Michael Chen",
      category: "Management",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Strategies for maintaining project timelines and budgets despite supply chain issues and other external challenges.",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Innovative Materials Revolutionizing the Construction Industry",
      date: "August 05",
      author: "Amanda Rodriguez",
      category: "Materials",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Discover the cutting-edge materials that are changing how we build, from self-healing concrete to transparent wood.",
      readTime: "7 min read"
    },
    {
      id: 5,
      title: "Safety Protocols Every Construction Site Should Implement",
      date: "September 17",
      author: "David Wilson",
      category: "Safety",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Essential safety measures and protocols to protect workers and ensure compliance with industry regulations.",
      readTime: "5 min read"
    },
    {
      id: 6,
      title: "Cost-Effective Construction Techniques for Budget Projects",
      date: "December 07",
      author: "Jennifer Martinez",
      category: "Budgeting",
      image: "https://images.unsplash.com/photo-1465433045946-ba6506ce5a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Practical approaches to reduce construction costs without compromising on quality or safety standards.",
      readTime: "4 min read"
    },
    {
      id: 7,
      title: "Green Building Certification: What You Need to Know",
      date: "January 15",
      author: "Robert Johnson",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Understanding LEED, BREEAM, and other green building certification systems and their benefits.",
      readTime: "8 min read"
    },
    {
      id: 8,
      title: "The Role of Drones in Modern Construction Projects",
      date: "February 22",
      author: "Michael Chen",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "How drone technology is transforming site surveys, progress monitoring, and safety inspections.",
      readTime: "5 min read"
    },
    {
      id: 9,
      title: "Weather-Proofing Construction Sites: Best Practices",
      date: "April 10",
      author: "David Wilson",
      category: "Management",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Strategies to protect construction sites and materials from weather-related damage and delays.",
      readTime: "6 min read"
    },
    {
      id: 10,
      title: "Modular Construction: The Future of Building?",
      date: "May 28",
      author: "Sarah Williams",
      category: "Innovation",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Exploring the benefits and challenges of modular construction techniques in modern building projects.",
      readTime: "7 min read"
    },
    {
      id: 11,
      title: "Construction Waste Management and Recycling Solutions",
      date: "July 14",
      author: "Jennifer Martinez",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Effective strategies for reducing, reusing, and recycling construction waste to minimize environmental impact.",
      readTime: "5 min read"
    },
    {
      id: 12,
      title: "Building Information Modeling (BIM) Explained",
      date: "October 30",
      author: "Amanda Rodriguez",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1592280771190-3e2eabf5f3f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Understanding how BIM technology is revolutionizing design, construction, and facility management.",
      readTime: "9 min read"
    },
    {
      id: 1,
      title: "Sustainable Building Practices for Modern Construction",
      date: "December 12",
      author: "Robert Johnson",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Exploring the latest eco-friendly construction methods and materials that reduce environmental impact while maintaining structural integrity.",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "The Future of Smart Home Technology in Construction",
      date: "March 19",
      author: "Sarah Williams",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "How integrating smart technology during construction can enhance home efficiency, security, and value for homeowners.",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Managing Construction Projects During Challenging Times",
      date: "June 24",
      author: "Michael Chen",
      category: "Management",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Strategies for maintaining project timelines and budgets despite supply chain issues and other external challenges.",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Innovative Materials Revolutionizing the Construction Industry",
      date: "August 05",
      author: "Amanda Rodriguez",
      category: "Materials",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Discover the cutting-edge materials that are changing how we build, from self-healing concrete to transparent wood.",
      readTime: "7 min read"
    },
    {
      id: 5,
      title: "Safety Protocols Every Construction Site Should Implement",
      date: "September 17",
      author: "David Wilson",
      category: "Safety",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Essential safety measures and protocols to protect workers and ensure compliance with industry regulations.",
      readTime: "5 min read"
    },
    {
      id: 6,
      title: "Cost-Effective Construction Techniques for Budget Projects",
      date: "December 07",
      author: "Jennifer Martinez",
      category: "Budgeting",
      image: "https://images.unsplash.com/photo-1465433045946-ba6506ce5a59?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Practical approaches to reduce construction costs without compromising on quality or safety standards.",
      readTime: "4 min read"
    },
    {
      id: 7,
      title: "Green Building Certification: What You Need to Know",
      date: "January 15",
      author: "Robert Johnson",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Understanding LEED, BREEAM, and other green building certification systems and their benefits.",
      readTime: "8 min read"
    },
    {
      id: 8,
      title: "The Role of Drones in Modern Construction Projects",
      date: "February 22",
      author: "Michael Chen",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "How drone technology is transforming site surveys, progress monitoring, and safety inspections.",
      readTime: "5 min read"
    },
    {
      id: 9,
      title: "Weather-Proofing Construction Sites: Best Practices",
      date: "April 10",
      author: "David Wilson",
      category: "Management",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Strategies to protect construction sites and materials from weather-related damage and delays.",
      readTime: "6 min read"
    },
    {
      id: 10,
      title: "Modular Construction: The Future of Building?",
      date: "May 28",
      author: "Sarah Williams",
      category: "Innovation",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Exploring the benefits and challenges of modular construction techniques in modern building projects.",
      readTime: "7 min read"
    },
    {
      id: 11,
      title: "Construction Waste Management and Recycling Solutions",
      date: "July 14",
      author: "Jennifer Martinez",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Effective strategies for reducing, reusing, and recycling construction waste to minimize environmental impact.",
      readTime: "5 min read"
    },
    {
      id: 12,
      title: "Building Information Modeling (BIM) Explained",
      date: "October 30",
      author: "Amanda Rodriguez",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1592280771190-3e2eabf5f3f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Understanding how BIM technology is revolutionizing design, construction, and facility management.",
      readTime: "9 min read"
    }

  ];

  // Calculate pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <section id="blog-posts" className="blog-posts section">
      <div className="container">
        <div className="row gy-4">
          {currentPosts.map(post => (
            <div key={post.id} className="col-lg-4">
              <article className="position-relative h-100">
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
                    <span className="px-3 text-black-50">/</span>
                    <div className="d-flex align-items-center">
                      <i className="bi bi-clock"></i> <span className="ps-2">{post.readTime}</span>
                    </div>
                  </div>

                  <p>{post.excerpt}</p>

                  <hr />

                  <Link to={`/blog-details/${post.id}`} className="readmore stretched-link">
                    <span>Read More</span><i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPosts;