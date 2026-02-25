using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Projet.Entities;
using Projet.Services.Interfaces;
using System.Threading.Tasks;

namespace API.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class HomeController : ControllerBase
    {
        private readonly IHomeService _homeService;

        public HomeController(IHomeService homeService)
        {
            _homeService = homeService;
        }

        // Endpoint "tout-en-un" pour l'accueil
        [HttpGet("all")]
        public async Task<IActionResult> GetHomeData(string sterm = "", int genreId = 0)
        {
            IEnumerable<Book> books = await _homeService.GetBooks(sterm, genreId);
            IEnumerable<Genre> genres = await _homeService.GetGenres();

            var response = new
            {
                Books = books,
                Genres = genres,
                STerm = sterm,
                GenreId = genreId
            };

            return Ok(response);
        }
    }
}
