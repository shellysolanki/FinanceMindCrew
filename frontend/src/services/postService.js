import api from './api';

export const fetchPosts = async () => {
  const res = await api.get('/posts');
  return res.data.data.posts;
};

export const createPost = async (data) => {
  const res = await api.post('/posts', data);
  return res.data.data.post;
};

export const updatePost = async (id, data) => {
  const res = await api.put(`/posts/${id}`, data);
  return res.data.data.post;
};

export const deletePost = async (id) => {
  const res = await api.delete(`/posts/${id}`);
  return res.data;
};

export const likePost = async (id) => {
  const res = await api.post(`/posts/${id}/like`);
  return res.data.data.post;
};
