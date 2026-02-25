using System.Collections.Generic;

namespace Projet.ViewModel
{
    public class CartDTO
    {
        public int Id { get; set; }
        public string UserId { get; set; }
        public List<CartItemDTO> CartDetails { get; set; } = new List<CartItemDTO>();
    }

    public class CartItemDTO
    {
        public int Id { get; set; }
        public int BookId { get; set; }
        public string BookName { get; set; }
        public string BookImage { get; set; }
        public string GenreName { get; set; }
        public int Quantity { get; set; }
        public double UnitPrice { get; set; }
        public double Price => UnitPrice; // For frontend compatibility
    }
}
