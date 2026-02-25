using Projet.DAL.Repos;
using Projet.Entities;
using Projet.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.Services
{
    public class BookService : IBookService
    {
        private readonly IBookRepository _bookRepo;

        public BookService(IBookRepository bookRepo)
        {
            _bookRepo = bookRepo;
        }

        public async Task<IEnumerable<Book>> GetAllBooks()
        {
            return await _bookRepo.GetBooks();
        }

        public async Task<Book> GetBookById(int id)
        {
            return await _bookRepo.GetBookById(id);
        }

        public async Task AddBook(Book book)
        {
            await _bookRepo.AddBook(book);
        }

        public async Task UpdateBook(Book book)
        {
            await _bookRepo.UpdateBook(book);
        }

        public async Task DeleteBook(int id)
        {
            var book = await _bookRepo.GetBookById(id);
            if (book != null)
            {
                await _bookRepo.DeleteBook(book);
            }
        }
    }
}
