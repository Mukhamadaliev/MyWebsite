import { useState, useEffect } from 'react';
import BlogPost from '../components/BlogPost';
import { blogPostsData } from '../data/mockData';

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setTimeout(() => {
      setPosts(blogPostsData);
      setLoading(false);
    }, 600);
  }, []);

  const categories = ['all', ...new Set(blogPostsData.map(post => post.category))];

  const filteredPosts = filter === 'all'
    ? posts
    : posts.filter(post => post.category === filter);

  return (
    <div className="page blog-page">
      <div className="container">
        <section className="page-header">
          <h1>Our Blog</h1>
          <p className="page-subtitle">Insights, tutorials, and thoughts on web development</p>
        </section>

        <div className="blog-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading">Loading posts...</div>
        ) : (
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <BlogPost key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Blog;
