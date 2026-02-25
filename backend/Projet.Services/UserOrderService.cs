using Projet.DAL.Contracts;
using Projet.Entities;
using Projet.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.Services
{
    public class UserOrderService : IUserOrderService
    {
        private readonly IUserOrderRepository _userOrderRepo;

        public UserOrderService(IUserOrderRepository userOrderRepo)
        {
            _userOrderRepo = userOrderRepo;
        }

        public async Task<IEnumerable<Order>> GetUserOrders(string userId)
        {
            var allOrders = await _userOrderRepo.UserOrders(true);
            return allOrders.Where(o => o.UserId == userId);
        }
    }
}
