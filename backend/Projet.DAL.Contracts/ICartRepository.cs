using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Projet.Entities;
using Projet.ViewModel;

namespace Projet.DAL.Contracts
{
    public interface ICartRepository
    {
        Task<int> AddItem(string userId, int bookId, int qty);
        Task<int> RemoveItem(string userId, int bookId);
        Task<ShoppingCart> GetUserCart(string userId);
        Task<int> GetCartItemCount(string userId);
        Task<ShoppingCart> GetCart(string userId);
        Task<bool> DoCheckout(string userId, CheckoutModel model);
    }
}
