
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import useUserId from '../hooks/useUserId';

export default function CreatePost() {
  const navigate = useNavigate();
  const userId = useUserId();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [flag, setFlag] = useState('Opinion');
  const [secretKey, setSecretKey] = useState('');
  const [repostId, setRepostId] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return alert('Title is required.');

    const payload = {
      title,
      content: content || null,
      image_url: imageUrl || null,
      flag,
      secret_key: secretKey || null,
      author_id: userId,
      repost_of: repostId ? Number(repostId) : null,
      upvotes: 0
    };

    const { data, error } = await supabase
      .from('posts')
      .insert(payload)
      .select()
      .single();

    if (error) {
      console.error(error);
      alert('Failed to create post.');
    } else {
      navigate(`/post/${data.id}`);
    }
  }

  return (
    <section className="form-section">
      <h2>Create a New Post</h2>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Title*
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g., My New Character Illustration"
            required
          />
        </label>

        <label>
          Content
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Describe your art, process, or ask questions..."
            rows={6}
          />
        </label>

        <label>
          Image URL
          <input
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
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
          Repost of (Post ID)
          <input
            value={repostId}
            onChange={e => setRepostId(e.target.value)}
            placeholder="Optional"
          />
        </label>

        <label>
          Secret Key (for editing/deleting)
          <input
            value={secretKey}
            onChange={e => setSecretKey(e.target.value)}
            placeholder="Optional"
          />
        </label>

        <button className="btn-primary" type="submit">
          Create Post
        </button>
      </form>
    </section>
  );
}
