using Moq;
using Projet.Entities;
using Projet.Services;
using Projet.Services.Interfaces;
using Projet.DAL.Contracts;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Xunit;

namespace Projet.Tests
{
    public class UserOrderServiceTests
    {
        [Fact]
        public async Task GetUserOrders_ShouldReturnOnlyUserOrders()
        {
            //  créer le mock du repository
            var repoMock = new Mock<IUserOrderRepository>();

            // Création de commandes fictives
            var orders = new List<Order>
            {
                new Order { Id = 1, UserId = "user1" },
                new Order { Id = 2, UserId = "user2" },
                new Order { Id = 3, UserId = "user1" }
            };

            repoMock.Setup(r => r.UserOrders(It.IsAny<bool>()))
                    .ReturnsAsync(orders);

            var service = new UserOrderService(repoMock.Object);

            //   appeler la méthode pour "user1"
            var result = await service.GetUserOrders("user1");

            //  vérifier que seules les commandes de "user1" sont retournées
            Assert.Equal(2, result.Count());
            Assert.All(result, o => Assert.Equal("user1", o.UserId));

            // Vérifier que la méthode du repo a été appelée exactement 1 fois
            repoMock.Verify(r => r.UserOrders(true), Times.Once);
        }

        [Fact]
        public async Task GetUserOrders_ShouldReturnEmpty_WhenUserHasNoOrders()
        {
            //   mock du repository
            var repoMock = new Mock<IUserOrderRepository>();

            var orders = new List<Order>
            {
                new Order { Id = 1, UserId = "user1" },
                new Order { Id = 2, UserId = "user2" }
            };

            repoMock.Setup(r => r.UserOrders(It.IsAny<bool>()))
                    .ReturnsAsync(orders);

            var service = new UserOrderService(repoMock.Object);

            //  appeler la méthode avec un userId qui n'existe pas
            var result = await service.GetUserOrders("user3");

            // vérifier que la liste est vide

            Assert.Empty(result);

            // Vérifier que la méthode du repo a été appelée exactement 1 fois
            repoMock.Verify(r => r.UserOrders(true), Times.Once);
        }

    }
}
