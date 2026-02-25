import { apiFetch, apiFetchFormData } from './api';

const BookService = {
    getAll: (searchTerm = '', genreId = '') =>
        apiFetch(`/Book?sterm=${searchTerm}&genreId=${genreId}`),

    getById: (id) => apiFetch(`/Book/${id}`),

    add: (bookData) => {
        const formData = new FormData();
        for (const key in bookData) {
            formData.append(key, bookData[key]);
        }
        return apiFetchFormData('/Book', formData, { method: 'POST' });
    },

    update: (id, bookData) => {
        const formData = new FormData();
        for (const key in bookData) {
            formData.append(key, bookData[key]);
        }
        return apiFetchFormData(`/Book/${id}`, formData, { method: 'PUT' });
    },

    delete: (id) => apiFetch(`/Book/${id}`, { method: 'DELETE' }),
};

export default BookService;
