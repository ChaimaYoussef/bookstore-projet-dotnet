using Microsoft.AspNetCore.Authorization;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Projet.Context;
using Projet.DAL.Contracts;
using Projet.Enums;
using Projet.ViewModel;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Projet.DAL.Repos
{
    [Authorize(Roles = nameof(Roles.Admin))]
    public class ReportRepository : IReportRepository
    {
        private readonly DataContext _context;
        public ReportRepository(DataContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<TopNSoldBookModel>> GetTopNSellingBooksByDate(int n, DateTime startDate, DateTime endDate)
        {
            var nParam = new SqlParameter("@n", n);
            var startDateParam = new SqlParameter("@startDate", startDate);
            var endDateParam = new SqlParameter("@endDate", endDate);
            var topFiveSoldBooks = await _context.Set<TopNSoldBookModel>().FromSqlRaw("exec Usp_GetTopNSellingBooksByDate @n,@startDate,@endDate", nParam, startDateParam, endDateParam).ToListAsync();
            return topFiveSoldBooks;
        }

    }
}
