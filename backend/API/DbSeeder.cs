using Microsoft.AspNetCore.Identity;
using Projet.Entities;
using Projet.Enums;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

public static class DbSeeder
{
    public static async Task SeedDefaultData(IServiceProvider serviceProvider)
    {
        var userManager = serviceProvider.GetRequiredService<UserManager<User>>();
        var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();
        var context = serviceProvider.GetRequiredService<Projet.Context.DataContext>();

        // Seed Roles
        string[] roles = { nameof(Roles.Admin), nameof(Roles.User) };
        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole(role));
            }
        }

        // Seed Admin User
        string adminEmail = "admin@bookstore.com";
        var adminUser = await userManager.FindByEmailAsync(adminEmail);
        if (adminUser == null)
        {
            adminUser = new User
            {
                UserName = adminEmail,
                Email = adminEmail,
                FirstName = "Admin",
                LastName = "User",
                EmailConfirmed = true,
                IsActive = true
            };

            var result = await userManager.CreateAsync(adminUser, "Admin123!");
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(adminUser, nameof(Roles.Admin));
                Console.WriteLine("Admin user created successfully.");
            }
            else
            {
                Console.WriteLine($"Error creating admin user: {string.Join(", ", result.Errors.Select(e => e.Description))}");
            }
        }
        else
        {
            // Reset password to guarantee it works for the user
            var token = await userManager.GeneratePasswordResetTokenAsync(adminUser);
            var resetResult = await userManager.ResetPasswordAsync(adminUser, token, "Admin123!");
            if (resetResult.Succeeded)
            {
                Console.WriteLine("Admin password has been reset to Admin123!");
            }

            // Ensure admin user has Admin role
            if (!await userManager.IsInRoleAsync(adminUser, nameof(Roles.Admin)))
            {
                await userManager.AddToRoleAsync(adminUser, nameof(Roles.Admin));
                Console.WriteLine("Admin role assigned to existing admin user.");
            }
        }

        // Seed Genres
        if (!context.Genres.Any())
        {
            context.Genres.AddRange(
                new Genre { GenreName = "Action" },
                new Genre { GenreName = "Romance" },
                new Genre { GenreName = "Comedy" },
                new Genre { GenreName = "Drama" },
                new Genre { GenreName = "Horror" },
                new Genre { GenreName = "Fantasy" },
                new Genre { GenreName = "Sci-Fi" }
            );
            await context.SaveChangesAsync();
        }

        // Seed Books and Stock
        if (!context.Books.Any())
        {
            var actionGenre = await context.Genres.FirstOrDefaultAsync(g => g.GenreName == "Action");
            var romanceGenre = await context.Genres.FirstOrDefaultAsync(g => g.GenreName == "Romance");
            var sciFiGenre = await context.Genres.FirstOrDefaultAsync(g => g.GenreName == "Sci-Fi");
            var fantasyGenre = await context.Genres.FirstOrDefaultAsync(g => g.GenreName == "Fantasy");

            var books = new List<Book>
            {
                new Book { BookName = "The Great Adventure", AuthorName = "John Doe", Price = 45.00, GenreId = actionGenre.Id },
                new Book { BookName = "Love in Paris", AuthorName = "Jane Smith", Price = 35.50, GenreId = romanceGenre.Id },
                new Book { BookName = "Galactic Odyssey", AuthorName = "Isaac Asimov", Price = 55.00, GenreId = sciFiGenre.Id },
                new Book { BookName = "Shadow of the Dragon", AuthorName = "Robert Jordan", Price = 42.99, GenreId = fantasyGenre.Id },
                new Book { BookName = "The Silent Witness", AuthorName = "Agatha Christie", Price = 25.00, GenreId = actionGenre.Id },
                new Book { BookName = "Midnight Secrets", AuthorName = "Stephen King", Price = 38.00, GenreId = actionGenre.Id }
            };

            context.Books.AddRange(books);
            await context.SaveChangesAsync();

            // Seed Stock for these books
            foreach (var book in books)
            {
                context.Stocks.Add(new Stock { BookId = book.Id, Quantity = 50 });
            }
            await context.SaveChangesAsync();
            Console.WriteLine("Books and Stock seeded with TND prices.");
        }
        
        // Seed Order Statuses if they don't exist
        if(!context.orderStatuses.Any())
        {
            context.orderStatuses.AddRange(
                new OrderStatus { StatusId = 1, StatusName = "Pending" },
                new OrderStatus { StatusId = 2, StatusName = "Shipped" },
                new OrderStatus { StatusId = 3, StatusName = "Delivered" },
                new OrderStatus { StatusId = 4, StatusName = "Cancelled" },
                new OrderStatus { StatusId = 5, StatusName = "Returned" }
            );
            await context.SaveChangesAsync();
        }
    }
}
