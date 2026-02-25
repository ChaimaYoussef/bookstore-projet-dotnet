using Projet.DAL.Contracts;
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

    public class HomeService : IHomeService
    {
        private readonly IHomeRepository _homeRepository;

        public HomeService(IHomeRepository homeRepository)
        {
            _homeRepository = homeRepository;
        }

        public async Task<IEnumerable<Book>> GetBooks(string sterm = "", int genreId = 0)
        {
            // On récupère et filtre les livres selon le terme et le genre
            return await _homeRepository.GetBooks(sterm, genreId);
        }

        public async Task<IEnumerable<Genre>> GetGenres()
        {
            return await _homeRepository.Genres();
        }
    }
}
