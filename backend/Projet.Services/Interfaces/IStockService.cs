using Projet.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.Services.Interfaces
{
    public interface IStockService
    {
        Task<IEnumerable<StockDisplayModel>> GetStocks(string searchTerm = "");
        Task<StockDTO> GetStockByBookId(int bookId);
        Task ManageStock(StockDTO stock);
    }
}
