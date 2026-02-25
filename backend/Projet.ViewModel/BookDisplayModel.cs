using Projet.Entities; // pour Book, Genre
using Microsoft.AspNetCore.Http; // pour IFormFile
using Microsoft.AspNetCore.Mvc.Rendering; // pour SelectListItem
                                          
namespace Projet.ViewModel
{
    public class BookDisplayModel
    {

        public IEnumerable<Book> Books { get; set; }
        public IEnumerable<Genre> Genres { get; set; }
        public string STerm { get; set; } = "";
        public int GenreId { get; set; } = 0;
    }
}