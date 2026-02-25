using Microsoft.AspNetCore.Identity;
using Projet.Entities;
using Projet.Services.Interfaces;

namespace Projet.Services
{
    public class UserService : IUserService
    {
        private readonly UserManager<User> _userManager;
        
        public UserService(UserManager<User> userManager)
        {
            _userManager = userManager;
        }
        
        public IEnumerable<User> GetUsers()
        {
            return _userManager.Users;
        }
    }
}