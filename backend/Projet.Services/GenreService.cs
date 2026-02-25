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
    public class GenreService : IGenreService
    {
        private readonly IGenreRepository _genreRepo;

        public GenreService(IGenreRepository genreRepo)
        {
            _genreRepo = genreRepo;
        }

        public async Task<IEnumerable<Genre>> GetAllGenres()
        {
            return await _genreRepo.GetGenres();
        }

        public async Task<Genre> GetGenreById(int id)
        {
            return await _genreRepo.GetGenreById(id);
        }

        public async Task AddGenre(Genre genre)
        {
            await _genreRepo.AddGenre(genre);
        }

        public async Task UpdateGenre(Genre genre)
        {
            await _genreRepo.UpdateGenre(genre);
        }

        public async Task DeleteGenre(int id)
        {
            var genre = await _genreRepo.GetGenreById(id);
            if (genre != null)
                await _genreRepo.DeleteGenre(genre);
        }
    }
}
