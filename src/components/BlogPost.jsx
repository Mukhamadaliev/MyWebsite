function BlogPost({ post }) {
  return (
    <article className="blog-post">
      <div className="blog-post-header">
        <span className="blog-category">{post.category}</span>
        <span className="blog-read-time">{post.readTime}</span>
      </div>
      <h3>{post.title}</h3>
      <p className="blog-excerpt">{post.excerpt}</p>
      <div className="blog-post-footer">
        <span className="blog-author">By {post.author}</span>
        <span className="blog-date">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>
    </article>
  );
}

export default BlogPost;
