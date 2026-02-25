using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace Projet.ViewModel
{
    public class BookDTO
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(40)]
        public string? BookName { get; set; }

        [Required]
        [MaxLength(40)]
        public string? AuthorName { get; set; }

        [Required]
        public double Price { get; set; }

        [Required]
        public int GenreId { get; set; }

        public int Quantity { get; set; }

        public IFormFile? ImageFile { get; set; }
    }
}
