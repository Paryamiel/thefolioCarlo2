import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const CommunityPage = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [newImage, setNewImage] = useState(null);
  const [commentText, setCommentText] = useState({});
  const [expandedComments, setExpandedComments] = useState({});
  const [commentsCache, setCommentsCache] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get('/posts');
      setPosts(res.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load posts');
      setLoading(false);
    }
  };

  const fetchComments = async (postId) => {
    try {
      const res = await API.get(`/comments/${postId}`);
      setCommentsCache((prev) => ({ ...prev, [postId]: res.data }));
    } catch (err) {
      console.error('Failed to load comments');
    }
  };

  const toggleComments = (postId) => {
    if (expandedComments[postId]) {
      setExpandedComments((prev) => ({ ...prev, [postId]: false }));
    } else {
      setExpandedComments((prev) => ({ ...prev, [postId]: true }));
      if (!commentsCache[postId]) {
        fetchComments(postId);
      }
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    try {
      const formData = new FormData();
      formData.append('title', newPost.title);
      formData.append('content', newPost.content);
      if (newImage) formData.append('image', newImage);

      const res = await API.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setPosts((prev) => [res.data, ...prev]);
      setNewPost({ title: '', content: '' });
      setNewImage(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await API.delete(`/posts/${postId}`);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      setError('Failed to delete post');
    }
  };

  const handleAddComment = async (postId) => {
    const text = commentText[postId]?.trim();
    if (!text) return;

    try {
      const res = await API.post(`/comments/${postId}`, { text });
      setCommentsCache((prev) => ({
        ...prev,
        [postId]: [res.data, ...(prev[postId] || [])],
      }));
      setCommentText((prev) => ({ ...prev, [postId]: '' }));
    } catch (err) {
      setError('Failed to add comment');
    }
  };

  const handleDeleteComment = async (commentId, postId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await API.delete(`/comments/${commentId}`);
      setCommentsCache((prev) => ({
        ...prev,
        [postId]: (prev[postId] || []).filter((c) => c._id !== commentId),
      }));
    } catch (err) {
      setError('Failed to delete comment');
    }
  };

  const canDeletePost = (post) => {
    return user && (post.author?._id === user.id || user?.role?.toLowerCase() === 'admin');
  };

  const canDeleteComment = (comment) => {
    return user && (comment.author?._id === user.id || user?.role?.toLowerCase() === 'admin');
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <section className="community-section">
        <h2>Community Board</h2>
        <p>Loading posts...</p>
      </section>
    );
  }

  return (
    <section className="community-section">
      <h2>Community Board</h2>
      <p>Share your shots, discuss techniques, and connect with fellow car photography enthusiasts.</p>

      {error && <div className="alert alert-error">{error}</div>}

      {user ? (
        <div className="create-post-form">
          <h3>Create a Post</h3>
          <form onSubmit={handleCreatePost}>
            <input
              type="text"
              placeholder="Post title..."
              value={newPost.title}
              onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Share your thoughts, tips, or showcase your latest work..."
              value={newPost.content}
              onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
              required
            />
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px' }}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setNewImage(e.target.files[0])}
                style={{ maxWidth: '200px' }}
              />
              <button type="submit" className="submit-btn" style={{ width: 'auto', padding: '10px 30px' }}>
                Post
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="login-prompt">
          <p><Link to="/login">Log in</Link> to create posts and join the conversation.</p>
        </div>
      )}

      <div className="posts-feed">
        {posts.length === 0 ? (
          <div className="login-prompt">
            <p>No posts yet. Be the first to share!</p>
          </div>
        ) : (
          posts.map((post) => (
            <div className="post-card" key={post._id}>
              <div className="post-header">
                <div className="author-info">
                  {post.author?.profilePic ? (
                    <img src={post.author.profilePic} alt={post.author.name} />
                  ) : (
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--main-red)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                    }}>
                      {post.author?.name?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                  )}
                  <div>
                    <div className="author-name">{post.author?.name || 'Unknown'}</div>
                    <div className="post-date">{formatDate(post.createdAt)}</div>
                  </div>
                </div>
                {canDeletePost(post) && (
                  <button className="delete-btn" onClick={() => handleDeletePost(post._id)}>
                    Delete
                  </button>
                )}
              </div>
              <div className="post-title">{post.title}</div>
              <div className="post-content">{post.content}</div>
              {post.image && (
                <img className="post-image" src={post.image} alt={post.title} />
              )}
              <div className="post-actions">
                <button onClick={() => toggleComments(post._id)}>
                  💬 {commentsCache[post._id]?.length || 0} Comments
                </button>
              </div>
              {expandedComments[post._id] && (
                <div className="comment-section">
                  {commentsCache[post._id]?.map((comment) => (
                    <div className="comment-item" key={comment._id}>
                      <div className="comment-text">
                        <div className="comment-author">{comment.author?.name}</div>
                        <div>{comment.text}</div>
                        <div className="comment-date">{formatDate(comment.createdAt)}</div>
                      </div>
                      {canDeleteComment(comment) && (
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteComment(comment._id, post._id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  ))}
                  {user && (
                    <div className="comment-input">
                      <input
                        type="text"
                        placeholder="Write a comment..."
                        value={commentText[post._id] || ''}
                        onChange={(e) =>
                          setCommentText((prev) => ({ ...prev, [post._id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddComment(post._id);
                        }}
                      />
                      <button onClick={() => handleAddComment(post._id)}>Reply</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default CommunityPage;
