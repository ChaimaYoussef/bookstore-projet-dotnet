using Microsoft.AspNetCore.Http;
using Projet.DAL.Contracts;
using Projet.Services.Interfaces;
using Projet.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace Projet.Services
{
    public class CartService : ICartService
    {
        private readonly ICartRepository _cartRepo;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public CartService(ICartRepository cartRepo, IHttpContextAccessor httpContextAccessor)
        {
            _cartRepo = cartRepo;
            _httpContextAccessor = httpContextAccessor;
        }

        private string GetUserId()
        {
            var principal = _httpContextAccessor.HttpContext?.User;
            if (principal == null) return string.Empty;

            var userId = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value 
                ?? principal.FindFirst("http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier")?.Value
                ?? principal.FindFirst("sub")?.Value
                ?? principal.FindFirst("nameid")?.Value;
            
            return userId ?? string.Empty;
        }

        public async Task<int> AddItem(int bookId, int qty = 1)
        {
            string userId = GetUserId();
            return await _cartRepo.AddItem(userId, bookId, qty);
        }

        public async Task<int> RemoveItem(int bookId)
        {
            string userId = GetUserId();
            return await _cartRepo.RemoveItem(userId, bookId);
        }

        public async Task<CartDTO?> GetUserCart()
        {
            string userId = GetUserId();
            var cart = await _cartRepo.GetUserCart(userId);
            if (cart == null) return null;
            
            return new CartDTO
            {
                Id = cart.Id,
                UserId = cart.UserId,
                CartDetails = cart.CartDetails?.Select(item => new CartItemDTO
                {
                    Id = item.Id,
                    BookId = item.BookId,
                    BookName = item.Book?.BookName ?? "Unknown",
                    BookImage = item.Book?.Image,
                    GenreName = item.Book?.Genre?.GenreName ?? "Unknown",
                    Quantity = item.Quantity,
                    UnitPrice = item.UnitPrice
                }).ToList() ?? new List<CartItemDTO>()
            };
        }

        public async Task<int> GetCartItemCount()
        {
            string userId = GetUserId();
            return await _cartRepo.GetCartItemCount(userId);
        }

        public async Task<bool> DoCheckout(CheckoutModel model)
        {
            string userId = GetUserId();
            return await _cartRepo.DoCheckout(userId, model);
        }
    }
}
