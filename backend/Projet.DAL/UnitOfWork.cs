using Projet.Context;
using Projet.DAL.Contracts;
using Projet.Entities;
using System.Collections.Concurrent;

namespace Projet.DAL
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly IServiceProvider _serviceProvider;
        private readonly ConcurrentDictionary<Type, object> _repositories = new();

        public UnitOfWork(IServiceProvider serviceProvider)
        {
            _serviceProvider = serviceProvider;
        }

        public IRepository<T> GetRepository<T>() where T : class
        {
            return (IRepository<T>)_repositories.GetOrAdd(typeof(T), _ =>
            {
                var repositoryType = typeof(IRepository<T>);
                var repository = _serviceProvider.GetService(repositoryType);
                if (repository == null)
                {
                    // Create a new instance of GenericRepository<T> if not registered
                    var genericRepoType = typeof(GenericRepository<T>);
                    return Activator.CreateInstance(genericRepoType, _serviceProvider.GetService(typeof(DataContext))) as IRepository<T>;
                }
                return repository;
            });
        }
    }
}