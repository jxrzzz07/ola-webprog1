import axios from 'axios';
import constants from '../constants';

const API = axios.create({
  baseURL: `${constants.HOST}/articles`,
});

export const fetchPublicArticles = () => API.get('/');

export const fetchDashboardArticles = () => API.get('/dashboard');

export const fetchArticleBySlug = (slug) => API.get(`/${slug}`);

export const createArticle = (article) => API.post('/', article);

export const updateArticle = (id, article) => API.put(`/${id}`, article);

export const deleteArticle = (id) => API.delete(`/${id}`);