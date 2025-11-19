import { useEffect, useState } from 'react';
import { supabase } from '../client';
import PostCard from '../components/PostCard';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [orderBy, setOrderBy] = useState('created_at'); 
  const [search, setSearch] = useState('');
  const [flagFilter, setFlagFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [showExtras, setShowExtras] = useState(false);

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      let query = supabase.from('posts').select('*').order(orderBy, { ascending: false }); 
      const { data, error } = await query;
      if (error) {
        console.error(error);
      } else {
        setPosts(data || []);
      }
      setLoading(false);
    }
    fetchPosts();
  }, [orderBy]);

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    (flagFilter === 'All' || p.flag === flagFilter)
  );


  return (
    <section>
      <div className="toolbar">
        <div className="controls">
          <label>
            Order by:
            <select value={orderBy} onChange={e => setOrderBy(e.target.value)}>
              <option value="created_at">Creation time</option>
              <option value="upvotes">Upvotes</option>
            </select>
          </label>
          <label>
            Search title:
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by title"
            />
          </label>
          <label>
            Flag:
            <select value={flagFilter} onChange={e => setFlagFilter(e.target.value)}>
              <option>All</option>
              <option>Question</option>
              <option>Opinion</option>
              <option>Resource</option>
              <option>Showcase</option>
            </select>
          </label>
          <label>
            Show extras:
            <input
              type="checkbox"
              checked={showExtras}
              onChange={e => setShowExtras(e.target.checked)}
            />
          </label>
        </div>
      </div>

      {loading ? <Loading label="Loading posts..." /> :
        filtered.length === 0 ? <EmptyState title="No posts found" hint="Try adjusting filters or create a new post." /> :
        <div className="grid">
          {filtered.map(post => (
            <PostCard key={post.id} post={post} showExtras={showExtras} />
          ))}
        </div>
      }
    </section>
  );
}
