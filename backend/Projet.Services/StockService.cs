using Projet.DAL.Repos;
using Projet.Services.Interfaces;
using Projet.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.Services
{

    public class StockService : IStockService
    {
        private readonly IStockRepository _stockRepo;

        public StockService(IStockRepository stockRepo)
        {
            _stockRepo = stockRepo;
        }

        public async Task<IEnumerable<StockDisplayModel>> GetStocks(string searchTerm = "")
        {
            return await _stockRepo.GetStocks(searchTerm);
        }

        public async Task<StockDTO> GetStockByBookId(int bookId)
        {
            var stock = await _stockRepo.GetStockByBookId(bookId);
            if (stock == null)
            {
                return new StockDTO { BookId = bookId, Quantity = 0 };
            }
            return new StockDTO { BookId = stock.BookId, Quantity = stock.Quantity };
        }

        public async Task ManageStock(StockDTO stock)
        {
            await _stockRepo.ManageStock(stock);
        }
    }
}
