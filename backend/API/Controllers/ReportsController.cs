using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Projet.DAL.Repos;
using Projet.Services.Interfaces;
using System.Threading.Tasks;

namespace API.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class ReportsController : ControllerBase
    {
        private readonly IReportService _reportService;

        public ReportsController(IReportService reportService)
        {
            _reportService = reportService;
        }

        // GET: api/Reports/top-selling?startDate=2026-01-01&endDate=2026-01-07&n=5
        [HttpGet("top-selling")]
        public async Task<IActionResult> TopNSellingBooks(int n = 5, DateTime? startDate = null, DateTime? endDate = null)
        {
            try
            {
                DateTime sDate = startDate ?? DateTime.UtcNow.AddDays(-7);
                DateTime eDate = endDate ?? DateTime.UtcNow;

                var topBooks = await _reportService.GetTopNSellingBooks(n, sDate, eDate);

                return Ok(new
                {
                    StartDate = sDate,
                    EndDate = eDate,
                    TopSellingBooks = topBooks
                });
            }
            catch (Exception)
            {
                return BadRequest(new { Message = "Something went wrong" });
            }
        }
    }
}

