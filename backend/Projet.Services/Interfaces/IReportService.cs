using Projet.DAL.Repos;
using Projet.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.Services.Interfaces
{
    public interface IReportService
    {
        Task<IEnumerable<TopNSoldBookModel>> GetTopNSellingBooks(int n, DateTime startDate, DateTime endDate);
    }
}
