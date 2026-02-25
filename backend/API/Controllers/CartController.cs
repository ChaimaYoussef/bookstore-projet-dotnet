using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Projet.Services.Interfaces;
using Projet.ViewModel;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    //[Authorize]
    public class CartController : ControllerBase
    {
        private readonly ICartService _cartService;

        public CartController(ICartService cartService)
        {
            _cartService = cartService;
        }

        [HttpPost("AddItem")]
        public async Task<IActionResult> AddItem(int bookId, int qty = 1)
        {
            int cartCount = await _cartService.AddItem(bookId, qty);
            return Ok(cartCount);
        }

        [HttpPost("RemoveItem")]
        public async Task<IActionResult> RemoveItem(int bookId)
        {
            int cartCount = await _cartService.RemoveItem(bookId);
            return Ok(cartCount);
        }

        [HttpGet("GetUserCart")]
        public async Task<IActionResult> GetUserCart()
        {
            var cart = await _cartService.GetUserCart();
            return Ok(cart);
        }

        [HttpGet("GetCartItemCount")]
        public async Task<IActionResult> GetCartItemCount()
        {
            int count = await _cartService.GetCartItemCount();
            return Ok(count);
        }

        [HttpPost("Checkout")]
        public async Task<IActionResult> Checkout([FromBody] CheckoutModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            bool success = await _cartService.DoCheckout(model);
            if (!success)
                return BadRequest(new { Message = "Checkout failed. Please check stock or details." });

            return Ok(new { Message = "Checkout successful" });
        }
    }
}
