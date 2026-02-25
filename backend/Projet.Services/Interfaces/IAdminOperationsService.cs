using Projet.Entities;
using Projet.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.Services.Interfaces
{

    public interface IAdminOperationsService
    {
        Task<IEnumerable<Order>> GetAllOrders(bool includeDetails = true);
        Task TogglePaymentStatus(int orderId);
        Task<Order> GetOrderById(int orderId);
        Task<IEnumerable<OrderStatus>> GetOrderStatuses();
        Task ChangeOrderStatus(UpdateOrderStatusModel data);
    }
}
