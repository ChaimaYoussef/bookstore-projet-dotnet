import { apiFetch } from './api';

const AdminOperationsService = {
    getAllOrders: () => apiFetch('/AdminOperations/AllOrders'),
    updateOrderStatus: (orderId, statusId) =>
        apiFetch(`/AdminOperations/UpdateOrderStatus?orderId=${orderId}&orderStatusId=${statusId}`, { method: 'POST' }),
    getDashboardData: () => apiFetch('/AdminOperations/Dashboard'),
};

export default AdminOperationsService;
