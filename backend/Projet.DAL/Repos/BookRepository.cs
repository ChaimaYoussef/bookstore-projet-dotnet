using Microsoft.EntityFrameworkCore;
using Projet.Context;
using Projet.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Projet.DAL.Repos
{
     public interface IBookRepository
    {
            Task AddBook(Book book);
            Task DeleteBook(Book book);
            Task<Book?> GetBookById(int id);
            Task<IEnumerable<Book>> GetBooks();
            Task UpdateBook(Book book);
        }

        public class BookRepository : IBookRepository
        {
            private readonly DataContext _context;
            public BookRepository(DataContext context)
            {
                _context = context;
            }

            public async Task AddBook(Book book)
            {
                _context.Books.Add(book);
                await _context.SaveChangesAsync();
            }

            public async Task UpdateBook(Book book)
            {
                _context.Books.Update(book);
                await _context.SaveChangesAsync();
            }

            public async Task DeleteBook(Book book)
            {
                _context.Books.Remove(book);
                await _context.SaveChangesAsync();
            }

            public async Task<Book?> GetBookById(int id) => await _context.Books.FindAsync(id);

            public async Task<IEnumerable<Book>> GetBooks() => await _context.Books.Include(a => a.Genre).Include(a => a.Stock).ToListAsync();
        }
    }

