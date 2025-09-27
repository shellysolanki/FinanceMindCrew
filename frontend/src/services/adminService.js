import api from '../services/api';

export const fetchAllUsers = async () => {
  const res = await api.get('/admin/users');
  return res.data.data.users;
};
