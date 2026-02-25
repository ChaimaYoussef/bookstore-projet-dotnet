using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Projet.Entities;
using Projet.Services.Interfaces;
using System.Threading.Tasks;
namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    // [Authorize(Roles = "Admin")]
    public class BookController : ControllerBase
    {
        private readonly IBookService _bookService;

        public BookController(IBookService bookService)
        {
            _bookService = bookService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Book>>> GetAllBooks()
        {
            var books = await _bookService.GetAllBooks();
            return Ok(books);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Book>> GetBookById(int id)
        {
            var book = await _bookService.GetBookById(id);
            if (book == null)
                return NotFound();
            return Ok(book);
        }

        [HttpPost]
       // [Authorize(Roles = "Admin")]
        public async Task<ActionResult> AddBook([FromForm] Projet.ViewModel.BookDTO bookDto)
        {
            if (!ModelState.IsValid)
            {
                var errors = ModelState.Values.SelectMany(v => v.Errors).Select(e => e.ErrorMessage);
                Console.WriteLine($"AddBook validation failed: {string.Join(", ", errors)}");
                return BadRequest(new { Message = "Validation failed", Errors = errors });
            }

            try 
            {
                var book = new Book
                {
                    BookName = bookDto.BookName,
                    AuthorName = bookDto.AuthorName,
                    Price = bookDto.Price,
                    GenreId = bookDto.GenreId
                };

                if (bookDto.ImageFile != null)
                {
                    var fileName = Guid.NewGuid().ToString() + Path.GetExtension(bookDto.ImageFile.FileName);
                    var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images", fileName);
                    
                    var directory = Path.GetDirectoryName(filePath);
                    if (!Directory.Exists(directory)) Directory.CreateDirectory(directory);

                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await bookDto.ImageFile.CopyToAsync(stream);
                    }
                    book.Image = fileName;
                }

                await _bookService.AddBook(book);

                // Handle Stock/Quantity
                if (bookDto.Quantity > 0)
                {
                    // Assuming you have a way to add stock. 
                    // For now, let's just create the Stock entity if the service allows it 
                    // or if we can access the context (though not recommended in controller).
                    // Better yet, let's check if the Book entity has a Stock property we can set.
                    book.Stock = new Stock { BookId = book.Id, Quantity = bookDto.Quantity };
                    await _bookService.UpdateBook(book);
                }

                return CreatedAtAction(nameof(GetBookById), new { id = book.Id }, book);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error in AddBook: {ex.Message}");
                if (ex.InnerException != null) Console.WriteLine($"Inner: {ex.InnerException.Message}");
                return StatusCode(500, new { Message = "Internal server error during book creation" });
            }
        }

        [HttpPut("{id}")]
        //[Authorize(Roles = "Admin")]
        public async Task<ActionResult> UpdateBook(int id, [FromForm] Projet.ViewModel.BookDTO bookDto)
        {
            //if (id != bookDto.Id)
            //    return BadRequest();

            try
            {
                var book = await _bookService.GetBookById(id);
                if (book == null) return NotFound();

                book.BookName = bookDto.BookName;
                book.AuthorName = bookDto.AuthorName;
                book.Price = bookDto.Price;
                book.GenreId = bookDto.GenreId;

                if (bookDto.ImageFile != null)
                {
                    var fileName = Guid.NewGuid().ToString() + Path.GetExtension(bookDto.ImageFile.FileName);
                    var filePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images", fileName);

                    var directory = Path.GetDirectoryName(filePath);
                    if (!Directory.Exists(directory)) Directory.CreateDirectory(directory);

                    using (var stream = new FileStream(filePath, FileMode.Create))
                    {
                        await bookDto.ImageFile.CopyToAsync(stream);
                    }
                    book.Image = fileName;
                }

                await _bookService.UpdateBook(book);

                // Update stock if needed (this might need a more specialized service)
                
                return NoContent();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error in UpdateBook: {ex.Message}");
                return StatusCode(500, new { Message = "Internal server error during book update" });
            }
        }

        [HttpDelete("{id}")]
        //[Authorize(Roles = "Admin")]
        public async Task<ActionResult> DeleteBook(int id)
        {
            await _bookService.DeleteBook(id);
            return NoContent();
        }
    }
}
