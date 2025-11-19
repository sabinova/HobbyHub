import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import useUserId from '../hooks/useUserId';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = useUserId();

  const [post, setPost] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [flag, setFlag] = useState('Opinion');
  const [authInput, setAuthInput] = useState('');

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from('posts').select('*').eq('id', id).single();
      if (error) {
        console.error(error);
      } else if (data) {
        setPost(data);
        setTitle(data.title || '');
        setContent(data.content || '');
        setImageUrl(data.image_url || '');
        setFlag(data.flag || 'Opinion');
      }
    })();
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();
    if (!post) return;

    // Authorization
    if (post.secret_key) {
      if (!authInput || authInput !== post.secret_key) return alert('Secret key required or incorrect.');
    } else if (post.author_id !== userId) {
      return alert('Not authorized to edit this post.');
    }

    const { error } = await supabase.from('posts').update({
      title, content, image_url: imageUrl || null, flag
    }).eq('id', id);
    if (error) {
      console.error(error);
      alert('Failed to update post');
    } else {
      navigate(`/post/${id}`);
    }
  }

  if (!post) return <p>Loading...</p>;

  return (
    <section className="form-section">
      <h2>Edit post</h2>
      <form className="form" onSubmit={handleUpdate}>
        <label>
          Title*
          <input value={title} onChange={e => setTitle(e.target.value)} required />
        </label>
        <label>
          Content
          <textarea value={content} onChange={e => setContent(e.target.value)} rows={6} />
        </label>
        <label>
          External image URL
          <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://..." />
        </label>
        <label>
          Flag
          <select value={flag} onChange={e => setFlag(e.target.value)}>
            <option>Opinion</option>
            <option>Question</option>
            <option>Resource</option>
            <option>Showcase</option>
          </select>
        </label>
        <label>
          Secret key (if set)
          <input type="password" value={authInput} onChange={e => setAuthInput(e.target.value)} placeholder="Enter secret to edit" />
        </label>
        <button type="submit">Update</button>
      </form>
    </section>
  );
}
