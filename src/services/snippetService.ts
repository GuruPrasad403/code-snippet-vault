import api from './api';
import { Snippet, SnippetFormData } from '../types/Snippet';

export const getPublicSnippets = async (page = 1, limit = 10) => {
  const response = await api.get(`/snippets/public?page=${page}&limit=${limit}`);
  return response.data;
};

export const getUserSnippets = async (page = 1, limit = 10) => {
  const response = await api.get(`/snippets?page=${page}&limit=${limit}`);
  return response.data;
};

export const getSnippetById = async (id: string) => {
  const response = await api.get(`/snippets/${id}`);
  return response.data;
};

export const createSnippet = async (snippetData: SnippetFormData) => {
  const response = await api.post('/snippets', snippetData);
  return response.data;
};

export const updateSnippet = async (id: string, snippetData: SnippetFormData) => {
  const response = await api.put(`/snippets/${id}`, snippetData);
  return response.data;
};

export const deleteSnippet = async (id: string) => {
  const response = await api.delete(`/snippets/${id}`);
  return response.data;
};

export const searchSnippets = async (query: string, tags?: string[], page = 1, limit = 10) => {
  const tagsParam = tags && tags.length > 0 ? `&tags=${tags.join(',')}` : '';
  const response = await api.get(`/snippets/search?q=${query}${tagsParam}&page=${page}&limit=${limit}`);
  return response.data;
};