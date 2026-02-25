using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Projet.Enums;
using Projet.Services.Interfaces;
using Projet.ViewModel;
using System.Threading.Tasks;

namespace API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    // [Authorize(Roles = nameof(Roles.Admin))]
    public class StockController : ControllerBase
    {
        private readonly IStockService _stockService;

        public StockController(IStockService stockService)
        {
            _stockService = stockService;
        }

        // GET: api/Stock?searchTerm=keyword
        [HttpGet]
        public async Task<IActionResult> GetStocks(string searchTerm = "")
        {
            IEnumerable<StockDisplayModel> stocks = await _stockService.GetStocks(searchTerm);
            return Ok(stocks);
        }

        // GET: api/Stock/5
        [HttpGet("{bookId}")]
        public async Task<IActionResult> GetStock(int bookId)
        {
            StockDTO stock = await _stockService.GetStockByBookId(bookId);
            return Ok(stock);
        }

        // POST: api/Stock
        [HttpPost]
        public async Task<IActionResult> ManageStock([FromBody] StockDTO stock)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                await _stockService.ManageStock(stock);
                return Ok(new { Message = "Stock updated successfully" });
            }
            catch
            {
                return BadRequest(new { Message = "Something went wrong" });
            }
        }
    }
    }
