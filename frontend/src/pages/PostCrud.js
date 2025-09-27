import React, { useEffect, useState } from 'react';
import { fetchPosts, createPost, updatePost, deletePost, likePost } from '../services/postService';
import { useAuthStore } from '../store/authStore';

const PostCrud = () => {
  const { user } = useAuthStore();
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editing, setEditing] = useState(null);
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);

  const loadPosts = async () => {
    setLoading(true);
    setPosts(await fetchPosts());
    setLoading(false);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await createPost({ title, content, image });
    setTitle('');
    setContent('');
    setImage('');
    loadPosts();
  };

  const handleEdit = (post) => {
    setEditing(post._id);
    setTitle(post.title);
    setContent(post.content);
    setImage(post.image || '');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await updatePost(editing, { title, content, image });
    setEditing(null);
    setTitle('');
    setContent('');
    setImage('');
    loadPosts();
  };

  const handleDelete = async (id) => {
    await deletePost(id);
    loadPosts();
  };

  const handleLike = async (id) => {
    await likePost(id);
    loadPosts();
  };

  return (
    <div className="my-8">
      <h2 className="text-xl font-bold mb-4">Posts CRUD</h2>
      {user?.role === 'admin' && (
        <form onSubmit={editing ? handleUpdate : handleCreate} className="mb-6 space-y-2">
          <input
            className="border px-2 py-1 rounded w-full"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
          <textarea
            className="border px-2 py-1 rounded w-full"
            placeholder="Content"
            value={content}
            onChange={e => setContent(e.target.value)}
            required
          />
          <input
            className="border px-2 py-1 rounded w-full"
            placeholder="Image URL (optional)"
            value={image}
            onChange={e => setImage(e.target.value)}
          />
          <button className="bg-primary-600 text-white px-4 py-2 rounded" type="submit">
            {editing ? 'Update Post' : 'Create Post'}
          </button>
          {editing && (
            <button className="ml-2 px-4 py-2 rounded bg-gray-300" onClick={() => { setEditing(null); setTitle(''); setContent(''); setImage(''); }} type="button">Cancel</button>
          )}
        </form>
      )}
      {loading ? (
        <div>Loading posts...</div>
      ) : (
        <ul className="space-y-4">
          {posts.map(post => (
            <li key={post._id} className="border rounded p-4 flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-semibold text-lg">{post.title}</h3>
                {post.image && (
                  <img src={post.image} alt={post.title} className="w-full max-w-xs rounded mb-2" />
                )}
                <p className="text-gray-700 mb-2">{post.content}</p>
                <div className="text-xs text-gray-500 mb-1">By: {post.createdBy?.name || 'Unknown'}</div>
                <div className="text-xs text-gray-500">Likes: {post.likes.length}</div>
              </div>
              <div className="flex space-x-2 mt-2 md:mt-0">
                <button className="px-3 py-1 bg-blue-100 rounded" onClick={() => handleLike(post._id)}>
                  {post.likes.includes(user?._id) ? 'Unlike' : 'Like'}
                </button>
                {user?.role === 'admin' && (
                  <>
                    <button className="px-3 py-1 bg-yellow-100 rounded" onClick={() => handleEdit(post)}>
                      Edit
                    </button>
                    <button className="px-3 py-1 bg-red-100 rounded" onClick={() => handleDelete(post._id)}>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PostCrud;
