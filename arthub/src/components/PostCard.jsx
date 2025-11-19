import { Link } from 'react-router-dom';

export default function PostCard({ post, showExtras }) {
  const date = new Date(post.created_at);
  return (
    <article className="post-card">
      <div className="post-top">
        <h3 className="post-title">
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </h3>
        <div className="meta">
          <span>Upvotes: {post.upvotes}</span>
          <span>•</span>
          <time>{date.toLocaleString()}</time>
          {post.flag && <span className="flag">{post.flag}</span>}
        </div>
      </div>
      {showExtras && (
        <div className="extras">
          {post.image_url && <img src={post.image_url} alt="" className="thumb" />}
          {post.content && <p className="excerpt">{post.content.slice(0, 160)}{post.content.length > 160 ? '…' : ''}</p>}
        </div>
      )}
    </article>
  );
}
