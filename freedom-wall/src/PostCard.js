import React from 'react';

const emotionStyles = {
  Happy: 'bg-yellow-200 text-yellow-900 border-yellow-300',
  Sad: 'bg-blue-200 text-blue-900 border-blue-300',
  Angry: 'bg-red-200 text-red-900 border-red-300',
  Excited: 'bg-pink-200 text-pink-900 border-pink-300',
  Anxious: 'bg-indigo-200 text-indigo-900 border-indigo-300',
  Grateful: 'bg-green-200 text-green-900 border-green-300',
};

export default function PostCard({ post, onSupport }) {
  const emotionClass = emotionStyles[post.emotion] || emotionStyles.Happy;

  return (
    <article className={`rounded-2xl border p-4 shadow-sm ${emotionClass}`}>
      <div className="flex justify-between items-start gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide">{post.emotion}</span>
        <span className="text-xs text-gray-700">{new Date(post.timestamp).toLocaleString()}</span>
      </div>
      <p className="mt-3 whitespace-pre-wrap text-gray-800">{post.message}</p>
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={() => onSupport(post.id)}
          className="inline-flex items-center gap-1 rounded-lg bg-white bg-opacity-80 px-3 py-1 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-opacity-100"
          aria-label="Support this post"
        >
          <span>🤍</span>
          <span>{post.supports || 0}</span>
        </button>
      </div>
    </article>
  );
}
