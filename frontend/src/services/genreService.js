import { apiFetch } from './api';

const GenreService = {
    getAll: () => apiFetch('/Genre'),
    getById: (id) => apiFetch(`/Genre/${id}`),
    add: (genre) => apiFetch('/Genre', {
        method: 'POST',
        body: JSON.stringify(genre),
    }),
    update: (id, genre) => apiFetch(`/Genre/${id}`, {
        method: 'PUT',
        body: JSON.stringify(genre),
    }),
    delete: (id) => apiFetch(`/Genre/${id}`, { method: 'DELETE' }),
};

export default GenreService;
