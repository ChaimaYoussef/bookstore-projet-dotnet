using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Projet.Services;
using Projet.Services.Interfaces;
using System.Security.Claims;
using System.Threading.Tasks;

namespace API.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UserOrderController : ControllerBase
    {
        private readonly IUserOrderService _userOrderService;

        public UserOrderController(IUserOrderService userOrderService)
        {
            _userOrderService = userOrderService;
        }

        // GET: api/UserOrder
        [HttpGet]
        public async Task<IActionResult> GetUserOrders()
        {
            // Récupération de l'utilisateur connecté
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            var orders = await _userOrderService.GetUserOrders(userId);

            return Ok(orders);
        }
    }
}
