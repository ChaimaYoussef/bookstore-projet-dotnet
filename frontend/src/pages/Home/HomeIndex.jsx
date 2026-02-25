import React, { useState, useEffect } from 'react';
import BookService from '../../services/bookService';
import GenreService from '../../services/genreService';
import BookCard from '../../components/Common/BookCard';
import { Search, Filter, Loader2 } from 'lucide-react';
import Input from '../../components/UI/Input';

const HomeIndex = () => {
    const [books, setBooks] = useState([]);
    const [genres, setGenres] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGenres();
        fetchBooks();
    }, []);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchBooks();
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, selectedGenre]);

    const fetchGenres = async () => {
        try {
            const data = await GenreService.getAll();
            setGenres(data);
        } catch (error) {
            console.error('Error fetching genres:', error);
        }
    };

    const fetchBooks = async () => {
        setLoading(true);
        try {
            const data = await BookService.getAll(searchTerm, selectedGenre);
            setBooks(data);
        } catch (error) {
            console.error('Error fetching books:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <section className="text-center py-12 bg-primary-600 rounded-2xl text-white shadow-lg overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-800 opacity-90" />
                <div className="relative z-10 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                        Discover Your Next Favorite Book
                    </h1>
                    <p className="text-xl text-primary-100 max-w-2xl mx-auto">
                        Explore our vast collection of genres and authors.
                    </p>
                </div>
            </section>

            {/* Search and Filters */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1 w-full space-y-2">
                    <label className="text-sm font-medium text-gray-700">Search Books</label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                            type="text"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="Search by title, author, or ISBN..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <div className="w-full md:w-64 space-y-2">
                    <label className="text-sm font-medium text-gray-700">Filter by Genre</label>
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <select
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none appearance-none"
                            value={selectedGenre}
                            onChange={(e) => setSelectedGenre(e.target.value)}
                        >
                            <option value="">All Genres</option>
                            {genres.map((genre) => (
                                <option key={genre.id} value={genre.id}>
                                    {genre.genreName}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Book Grid */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="h-12 w-12 text-primary-500 animate-spin" />
                    <p className="mt-4 text-gray-500">Loading books...</p>
                </div>
            ) : books.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {books.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-200">
                    <p className="text-xl text-gray-500">No books found matching your criteria.</p>
                    <button
                        onClick={() => { setSearchTerm(''); setSelectedGenre(''); }}
                        className="mt-4 text-primary-600 font-semibold hover:underline"
                    >
                        Clear all filters
                    </button>
                </div>
            )}
        </div>
    );
};

export default HomeIndex;
