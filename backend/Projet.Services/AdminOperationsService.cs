using Projet.DAL.Contracts;
using Projet.Entities;
using Projet.Services.Interfaces;
using Projet.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.Services
{
    public class AdminOperationsService : IAdminOperationsService
    {
        private readonly IUserOrderRepository _userOrderRepository;

        public AdminOperationsService(IUserOrderRepository userOrderRepository)
        {
            _userOrderRepository = userOrderRepository;
        }

        public async Task<IEnumerable<Order>> GetAllOrders(bool includeDetails = true)
        {
            return await _userOrderRepository.UserOrders(includeDetails);
        }

        public async Task TogglePaymentStatus(int orderId)
        {
            await _userOrderRepository.TogglePaymentStatus(orderId);
        }

        public async Task<Order> GetOrderById(int orderId)
        {
            return await _userOrderRepository.GetOrderById(orderId);
        }

        public async Task<IEnumerable<OrderStatus>> GetOrderStatuses()
        {
            return await _userOrderRepository.GetOrderStatuses();
        }

        public async Task ChangeOrderStatus(UpdateOrderStatusModel data)
        {
            await _userOrderRepository.ChangeOrderStatus(data);
        }
    }

}
