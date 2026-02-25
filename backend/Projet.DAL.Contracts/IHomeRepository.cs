using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Projet.Entities; // Book, Genre, ShoppingCart, Order, OrderDetail...
using Projet.ViewModel; // CheckoutModel, UpdateOrderStatusModel
namespace Projet.DAL.Contracts
{
    public interface IHomeRepository
    {
        Task<IEnumerable<Book>> GetBooks(string sTerm = "", int genreId = 0);
        Task<IEnumerable<Genre>> Genres();
    }
}
