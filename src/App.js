import React, { useEffect, useMemo, useState } from 'react';
import PostCard from './PostCard';

const EMOTIONS = ['Happy', 'Sad', 'Angry', 'Excited', 'Anxious', 'Grateful'];
const STORAGE_KEY = 'freedom-wall-posts-v1';

const defaultPost = { message: '', emotion: 'Happy' };

function getInitialPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [posts, setPosts] = useState(getInitialPosts);
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState(defaultPost);
  const [error, setError] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return filter === 'All' ? posts : posts.filter((p) => p.emotion === filter);
  }, [filter, posts]);

  const addPost = () => {
    if (!draft.message.trim()) {
      setError('Message cannot be empty.');
      return;
    }
    if (draft.message.length > 280) {
      setError('Message cannot exceed 280 characters.');
      return;
    }

    setPosts((prev) => [
      {
        id: Date.now().toString(),
        message: draft.message.trim(),
        emotion: draft.emotion,
        supports: 0,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);

    setDraft(defaultPost);
    setError('');
    setModalOpen(false);
  };

  const supportPost = (id) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, supports: (p.supports || 0) + 1 } : p)));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-indigo-50 to-teal-50 p-4 md:p-8">
      <header className="mx-auto mb-6 max-w-6xl rounded-2xl border border-gray-200 bg-white/80 p-4 shadow-sm backdrop-blur sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Freedom Wall</h1>
            <p className="text-sm text-gray-600">Share your feelings anonymously, support each other with hearts.</p>
          </div>
          <button
            className="rounded-lg bg-gradient-to-r from-purple-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow hover:opacity-90"
            onClick={() => setModalOpen(true)}
          >
            + Post
          </button>
        </div>

        <nav className="mt-4 flex flex-wrap gap-2">
          {['All', ...EMOTIONS].map((e) => (
            <button
              key={e}
              onClick={() => setFilter(e)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                filter === e
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {e}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white/70 p-8 text-center text-gray-500">
            No posts to show. Be the first to share.
          </div>
        ) : (
          filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} onSupport={supportPost} />
          ))
        )}
      </main>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 p-4">
          <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-5 shadow-xl">
            <h2 className="text-xl font-semibold text-slate-900">New Post</h2>
            <label className="mt-4 block text-sm font-medium text-slate-700">Emotion</label>
            <select
              value={draft.emotion}
              onChange={(e) => setDraft((d) => ({ ...d, emotion: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
            >
              {EMOTIONS.map((e) => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>

            <label className="mt-4 block text-sm font-medium text-slate-700">Message</label>
            <textarea
              value={draft.message}
              onChange={(e) => {
                if (e.target.value.length <= 280) {
                  setDraft((d) => ({ ...d, message: e.target.value }));
                }
              }}
              rows={5}
              placeholder="Your words here..."
              className="mt-1 h-28 w-full rounded-lg border border-gray-300 p-2 text-sm"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span>{280 - draft.message.length} characters left</span>
              {error && <span className="text-red-500">{error}</span>}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => {
                  setModalOpen(false);
                  setDraft(defaultPost);
                  setError('');
                }}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={addPost}
                className="rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                Post
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
