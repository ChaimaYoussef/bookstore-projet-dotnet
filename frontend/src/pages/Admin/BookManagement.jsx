import React, { useState, useEffect } from 'react';
import BookService from '../../services/bookService';
import GenreService from '../../services/genreService';
import { Plus, Edit, Trash2, Search, Loader2, Image as ImageIcon } from 'lucide-react';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input from '../../components/UI/Input';

const BookManagement = () => {
    const [books, setBooks] = useState([]);
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const [formLoading, setFormLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        bookName: '',
        authorName: '',
        price: '',
        genreId: '',
        quantity: '',
        imageFile: null,
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [booksData, genresData] = await Promise.all([
                BookService.getAll(),
                GenreService.getAll()
            ]);
            setBooks(booksData);
            setGenres(genresData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (book = null) => {
        if (book) {
            setEditingBook(book);
            setFormData({
                bookName: book.bookName,
                authorName: book.authorName,
                price: book.price,
                genreId: book.genreId,
                quantity: book.stock?.quantity || 0,
                imageFile: null,
            });
        } else {
            setEditingBook(null);
            setFormData({
                bookName: '',
                authorName: '',
                price: '',
                genreId: '',
                quantity: '',
                imageFile: null,
            });
        }
        setIsModalOpen(true);
    };

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'imageFile') {
            setFormData({ ...formData, imageFile: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        try {
            if (editingBook) {
                const updateData = { ...formData, id: editingBook.id };
                await BookService.update(editingBook.id, updateData);
            } else {
                await BookService.add(formData);
            }
            await fetchData();
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error saving book:', error);
            alert('Failed to save book');
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this book?')) {
            try {
                await BookService.delete(id);
                setBooks(books.filter(b => b.id !== id));
            } catch (error) {
                console.error('Error deleting book:', error);
            }
        }
    };

    const filteredBooks = books.filter(b =>
        b.bookName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.authorName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Manage Books</h1>
                    <p className="text-gray-500 text-sm">Create, edit, and delete books in your inventory.</p>
                </div>
                <Button onClick={() => handleOpenModal()} className="shadow-lg shadow-primary-200">
                    <Plus className="mr-2 h-5 w-5" />
                    Add New Book
                </Button>
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm"
                    placeholder="Search by title or author..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-20 flex justify-center"><Loader2 className="h-10 w-10 animate-spin text-primary-600" /></div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-100">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Book</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Author</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Genre</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredBooks.map((book) => (
                                <tr key={book.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-12 w-10 flex-shrink-0">
                                                <img
                                                    className="h-full w-full object-cover rounded shadow-sm"
                                                    src={book.image ? `http://localhost:2093/images/${book.image}` : 'https://via.placeholder.com/100x150?text=No+Img'}
                                                    alt=""
                                                />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-bold text-gray-900">{book.bookName}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{book.authorName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2.5 py-1 text-xs font-medium bg-primary-50 text-primary-700 rounded-full">
                                            {book.genreName}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{book.price.toFixed(3)} DT</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                        <div className="flex justify-center space-x-2">
                                            <button onClick={() => handleOpenModal(book)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"><Edit className="h-5 w-5" /></button>
                                            <button onClick={() => handleDelete(book.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="h-5 w-5" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingBook ? 'Edit Book' : 'Add New Book'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Book Title"
                        name="bookName"
                        value={formData.bookName}
                        onChange={handleInputChange}
                        required
                    />
                    <Input
                        label="Author Name"
                        name="authorName"
                        value={formData.authorName}
                        onChange={handleInputChange}
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Price (DT)"
                            name="price"
                            type="number"
                            step="0.01"
                            value={formData.price}
                            onChange={handleInputChange}
                            required
                        />
                        <div className="space-y-1">
                            <label className="block text-sm font-medium text-gray-700">Genre</label>
                            <select
                                name="genreId"
                                value={formData.genreId}
                                onChange={handleInputChange}
                                className="block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-primary-600 sm:text-sm outline-none"
                                required
                            >
                                <option value="">Select Genre</option>
                                {genres.map(g => <option key={g.id} value={g.id}>{g.genreName}</option>)}
                            </select>
                        </div>
                    </div>

                    <Input
                        label="Initial Stock Quantity"
                        name="quantity"
                        type="number"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        required
                    />

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Book Cover Image</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-primary-400 transition-colors">
                            <div className="space-y-1 text-center">
                                <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                                <div className="flex text-sm text-gray-600">
                                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none">
                                        <span>Upload a file</span>
                                        <input name="imageFile" type="file" className="sr-only" onChange={handleInputChange} accept="image/*" />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                {formData.imageFile && <p className="text-sm text-green-600 font-bold mt-2">Selected: {formData.imageFile.name}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end space-x-3">
                        <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" isLoading={formLoading}>{editingBook ? 'Update' : 'Create'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default BookManagement;
