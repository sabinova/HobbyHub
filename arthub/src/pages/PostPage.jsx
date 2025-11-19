import { useEffect, useState, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import useUserId from '../hooks/useUserId';
import Loading from '../components/Loading';

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = useUserId();

  const [post, setPost] = useState(null);
  const [repostOf, setRepostOf] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [authInput, setAuthInput] = useState('');

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const { data: p, error: pe } = await supabase.from('posts').select('*').eq('id', id).single();
    if (pe) {
      console.error(pe);
      setLoading(false);
      return;
    }
    setPost(p);
    if (p?.repost_of) {
      const { data: ref, error: re } = await supabase.from('posts').select('id,title').eq('id', p.repost_of).single();
      if (!re) setRepostOf(ref);
    }
    const { data: cs, error: ce } = await supabase.from('comments').select('*').eq('post_id', id).order('created_at', { ascending: false });
    if (!ce) setComments(cs || []);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchAll();
    }, 0);
    return () => clearTimeout(timeoutId);
  }, [fetchAll]);

  async function upvote() {
    if (!post) return;
    const { error } = await supabase.from('posts').update({ upvotes: post.upvotes + 1 }).eq('id', post.id);
    if (error) return alert('Failed to upvote');
    setPost({ ...post, upvotes: post.upvotes + 1 });
  }

  async function addComment(e) {
    e.preventDefault();
    const text = commentText.trim();
    if (!text) return;
    const { data, error } = await supabase.from('comments').insert({
      post_id: Number(id),
      author_id: userId,
      content: text
    }).select().single();
    if (error) return alert('Failed to comment');
    setComments([data, ...comments]);
    setCommentText('');
  }

  async function deleteComment(commentId) {
    // Stretch: requires secret key OR same author_id for deletion
    if (authInput && post?.secret_key && authInput === post.secret_key) {
      const { error } = await supabase.from('comments').delete().eq('id', commentId);
      if (error) return alert('Failed to delete comment');
      setComments(comments.filter(c => c.id !== commentId));
      return;
    }

    const target = comments.find(c => c.id === commentId);
    if (target?.author_id && target.author_id === userId) {
      const { error } = await supabase.from('comments').delete().eq('id', commentId);
      if (error) return alert('Failed to delete comment');
      setComments(comments.filter(c => c.id !== commentId));
      return;
    }
    alert('Not authorized to delete this comment.');
  }

  async function deletePost() {
    // Only author can delete; check either secret_key or author_id match
    if (post?.secret_key) {
      if (!authInput || authInput !== post.secret_key) return alert('Secret key required or incorrect.');
    } else if (post?.author_id !== userId) {
      return alert('Not authorized to delete this post.');
    }
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) return alert('Failed to delete post');
    navigate('/');
  }

  if (loading) return <Loading label="Loading post..." />;
  if (!post) return <p>Post not found.</p>;

  const date = new Date(post.created_at);

  return (
    <section>
      <div className="post-header">
        <h2>{post.title}</h2>
        <div className="meta">
          <span>Upvotes: {post.upvotes}</span>
          <span>•</span>
          <time>{date.toLocaleString()}</time>
          {post.flag && <span className="flag">{post.flag}</span>}
        </div>
        {repostOf && (
          <p className="thread">
            Repost of: <Link to={`/post/${repostOf.id}`}>{repostOf.title}</Link>
          </p>
        )}
      </div>

      {post.image_url && <img src={post.image_url} alt="" className="full-img" />}
      {post.content && <p className="content">{post.content}</p>}

      <div className="actions">
        <button onClick={upvote}>Upvote</button>
        <Link to={`/post/${post.id}/edit`} className="btn">Edit</Link>
        <input
          type="password"
          value={authInput}
          onChange={e => setAuthInput(e.target.value)}
          placeholder="Secret key (if set)"
          className="auth-input"
        />
        <button className="danger" onClick={deletePost}>Delete</button>
      </div>

      <hr />

      <div className="comments">
        <h3>Comments</h3>
        <form onSubmit={addComment} className="comment-form">
          <textarea
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            placeholder="Add a comment..."
            rows={3}
          />
          <button type="submit">Comment</button>
        </form>

        {comments.length === 0 ? <p>No comments yet.</p> :
          <ul className="comment-list">
            {comments.map(c => (
              <li key={c.id}>
                <div className="comment-meta">
                  <span className="author">{c.author_id || 'anon'}</span>
                  <span>•</span>
                  <time>{new Date(c.created_at).toLocaleString()}</time>
                </div>
                <p>{c.content}</p>
                <button className="small danger" onClick={() => deleteComment(c.id)}>Delete</button>
              </li>
            ))}
          </ul>
        }
      </div>
    </section>
  );
}


