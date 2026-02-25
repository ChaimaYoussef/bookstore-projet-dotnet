import { apiFetch } from './api';

const StockService = {
    getStocks: (searchTerm = '') => apiFetch(`/Stock?sTerm=${searchTerm}`),
    updateStock: (stockData) => apiFetch('/Stock', {
        method: 'POST',
        body: JSON.stringify(stockData),
    }),
};

export default StockService;
