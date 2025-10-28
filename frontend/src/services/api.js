import axios from 'axios';

const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Response interceptor for handling errors
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message = error.response?.data?.message || 'An error occurred';
        const errors = error.response?.data?.errors;
        
        // Convert validation errors to a readable format
        const formattedErrors = errors?.reduce((acc, curr) => {
            acc[curr.field] = curr.message;
            return acc;
        }, {});

        return Promise.reject({
            message,
            errors: formattedErrors,
            status: error.response?.status
        });
    }
);

// CRUD operations
export const getBooks = () => api.get('/books');
export const getBook = (id) => api.get(`/books/${id}`);
export const createBook = (bookData) => api.post('/books', bookData);
export const updateBook = (id, bookData) => api.put(`/books/${id}`, bookData);
export const deleteBook = (id) => api.delete(`/books/${id}`);

export default api;