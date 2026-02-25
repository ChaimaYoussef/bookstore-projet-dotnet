using Projet.DAL.Contracts;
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
    public class ReportService : IReportService
    {
        private readonly IReportRepository _reportRepository;

        public ReportService(IReportRepository reportRepository)
        {
            _reportRepository = reportRepository;
        }

        public async Task<IEnumerable<TopNSoldBookModel>> GetTopNSellingBooks(int n, DateTime startDate, DateTime endDate)
        {
            return await _reportRepository.GetTopNSellingBooksByDate(n, startDate, endDate);
        }
    }
}
