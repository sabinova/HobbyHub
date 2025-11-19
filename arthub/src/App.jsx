import {  Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostPage from './pages/PostPage';
import EditPost from './pages/EditPost';
import './App.css';
import { useState, useEffect } from 'react';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('arthub_theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('arthub_theme', theme);
  }, [theme]);

  return (
    <>
      <header className="app-header">
        <Link to="/" className="logo">ArtHub</Link>
        <nav className="nav">
          <Link to="/create">Create</Link>
          <button className="theme-toggle" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/post/:id" element={<PostPage />} />
          <Route path="/post/:id/edit" element={<EditPost />} />
        </Routes>
      </main>
      <footer className="footer">Built for HobbyHub · ArtHub</footer>
    </>
  );
}
