import { apiFetch } from './api';

const UserOrderService = {
    getOrders: () => apiFetch('/UserOrder'),
};

export default UserOrderService;
