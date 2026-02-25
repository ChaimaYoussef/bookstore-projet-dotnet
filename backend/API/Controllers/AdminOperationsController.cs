using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Projet.Enums;
using Projet.Services;
using Projet.Services.Interfaces;
using Projet.ViewModel;

namespace API.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    //[Authorize(Roles = nameof(Roles.Admin))]
    public class AdminOperationsController : ControllerBase
    {
        private readonly IAdminOperationsService _adminService;

        public AdminOperationsController(IAdminOperationsService adminService)
        {
            _adminService = adminService;
        }

        // GET: api/AdminOperations/AllOrders
        [HttpGet("AllOrders")]
        public async Task<IActionResult> GetAllOrders()
        {
            var orders = await _adminService.GetAllOrders(true);
            Console.WriteLine($"Admin: Found {orders.Count()} orders.");
            var orderDtos = orders.Select(o => new {
                o.Id,
                o.CreateDate,
                o.Name,
                o.Email,
                o.MobileNumber,
                o.Address,
                o.PaymentMethod,
                o.IsPaid,
                o.OrderStatusId,
                OrderStatusName = o.OrderStatus?.StatusName ?? "Unknown",
                TotalOrder = o.OrderDetail?.Sum(d => d.UnitPrice * d.Quantity) ?? 0,
                OrderDetails = o.OrderDetail?.Select(d => new {
                    d.Id,
                    d.BookId,
                    BookName = d.Book?.BookName ?? "Unknown",
                    d.Quantity,
                    Price = d.UnitPrice
                }).ToList()
            });
            return Ok(orderDtos);
        }

        // POST: api/AdminOperations/UpdateOrderStatus
        [HttpPost("UpdateOrderStatus")]
        public async Task<IActionResult> UpdateOrderStatus(int orderId, int orderStatusId)
        {
            try
            {
                var model = new UpdateOrderStatusModel { OrderId = orderId, OrderStatusId = orderStatusId };
                await _adminService.ChangeOrderStatus(model);
                return Ok(new { Message = "Order status updated successfully" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { Message = "Error updating order status: " + ex.Message });
            }
        }

        // GET: api/AdminOperations/Dashboard
        [HttpGet("Dashboard")]
        public async Task<IActionResult> Dashboard([FromServices] IBookService bookService, [FromServices] IUserService userService)
        {
            var orders = await _adminService.GetAllOrders(true);
            var books = await bookService.GetAllBooks();
            var users = userService.GetUsers();

            Console.WriteLine($"Dashboard Debug: Orders={orders.Count()}, Books={books.Count()}, Users={users?.Count() ?? 0}");

            var totalOrders = orders.Count();
            var totalRevenue = orders.Where(o => o.IsPaid || o.OrderStatusId >= 2).Sum(o => o.OrderDetail?.Sum(d => d.UnitPrice * d.Quantity) ?? 0);
            var totalBooks = books.Count();
            var totalUsers = users?.Count() ?? 0;
            
            return Ok(new { 
                totalSales = totalRevenue,
                totalOrders = totalOrders,
                totalBooks = totalBooks,
                totalUsers = totalUsers,
                recentOrders = orders.OrderByDescending(o => o.CreateDate).Take(5).Select(o => new {
                    id = o.Id,
                    customerName = o.Name,
                    total = o.OrderDetail?.Sum(d => d.UnitPrice * d.Quantity) ?? 0,
                    status = o.OrderStatus?.StatusName ?? "Unknown"
                })
            });
        }
    }
}