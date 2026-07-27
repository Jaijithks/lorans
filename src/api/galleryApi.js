import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5500/api' : 'https://lorans-cms.onrender.com/api');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

const normalizeItem = (item = {}) => ({
  ...item,
  _id: item._id || item.id,
  title: item.title || 'Untitled',
  description: item.description || '',
  altText: item.alt_text || item.altText || '',
  category: item.category || 'others',
  type: item.media_type || item.type || (item.url || '').match(/\.(mp4|mov|webm)$/i ? 'video' : 'image'),
  url: item.url || item.media_url || item.secure_url || '',
  thumbnailUrl: item.thumbnail_url || item.thumbnailUrl || item.url || item.media_url || item.secure_url || '',
  featured: item.is_featured ?? item.featured ?? false,
  published: item.is_published ?? item.published ?? false,
  displayOrder: item.display_order ?? item.displayOrder ?? 0,
  createdAt: item.created_at || item.createdAt,
  updatedAt: item.updated_at || item.updatedAt,
});

const normalizeListResponse = (payload) => {
  const list = payload?.data?.items || payload?.items || payload?.data || [];
  const pagination = payload?.data?.pagination || payload?.pagination || { page: 1, limit: 20, total: list.length, totalPages: 1 };
  return {
    items: Array.isArray(list) ? list.map(normalizeItem) : [],
    pagination,
  };
};

export const getGalleryMedia = async (params = {}) => {
  const { data } = await api.get('/gallery', { params });
  return normalizeListResponse(data);
};

export const getHomeGallery = async () => {
  const { data } = await api.get('/gallery/home');
  const items = data?.data?.items || data?.items || data?.data || [];
  return Array.isArray(items) ? items.map(normalizeItem) : [];
};

export const getGalleryItem = async (id) => {
  const { data } = await api.get(`/gallery/${id}`);
  return normalizeItem(data?.data || data);
};

export const createGalleryItem = async (payload) => {
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (value instanceof File) {
        formData.append('file', value);
      } else if (Array.isArray(value)) {
        value.forEach((item) => formData.append(key, item));
      } else {
        formData.append(key, value);
      }
    }
  });
  const { data } = await api.post('/gallery', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return data;
};

export const createBulkGalleryItems = async (payload) => {
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (key === 'files' && Array.isArray(value)) {
        value.forEach((file) => formData.append('files', file));
      } else if (value instanceof File) {
        formData.append(key, value);
      } else {
        formData.append(key, value);
      }
    }
  });
  const { data } = await api.post('/gallery/bulk', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return data;
};

export const updateGalleryItem = async (id, payload) => {
  const body = {
    title: payload.title,
    description: payload.description,
    alt_text: payload.altText,
    category: payload.category,
    display_order: payload.displayOrder,
    is_featured: payload.featured,
    is_published: payload.published,
  };
  const { data } = await api.patch(`/gallery/${id}`, body);
  return data;
};

export const replaceGalleryMedia = async (id, payload) => {
  const formData = new FormData();
  formData.append('file', payload.file);
  const { data } = await api.put(`/gallery/${id}/media`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return data;
};

export const deleteGalleryItem = async (id) => {
  const { data } = await api.delete(`/gallery/${id}`);
  return data;
};

export const deleteManyGalleryItems = async (ids) => {
  const { data } = await api.delete('/gallery', { data: { ids } });
  return data;
};

export const reorderGalleryItems = async (payload) => {
  const normalizedPayload = payload.map((item) => ({
    id: item.id,
    display_order: item.displayOrder ?? item.display_order,
  }));
  const { data } = await api.patch('/gallery/reorder', normalizedPayload);
  return data;
};

export const toggleFeatured = async (id) => {
  const { data } = await api.patch(`/gallery/${id}/featured`);
  return data;
};

export const togglePublished = async (id) => {
  const { data } = await api.patch(`/gallery/${id}/published`);
  return data;
};
