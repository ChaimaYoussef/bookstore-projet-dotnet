using Projet.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.Services.Interfaces
{
    public interface ICartService
    {
        Task<int> AddItem(int bookId, int qty = 1);
        Task<int> RemoveItem(int bookId);
        Task<CartDTO?> GetUserCart();
        Task<int> GetCartItemCount();
        Task<bool> DoCheckout(CheckoutModel model);
    }
}
