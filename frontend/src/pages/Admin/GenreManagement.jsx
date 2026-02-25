import React, { useState, useEffect } from 'react';
import GenreService from '../../services/genreService';
import { Plus, Edit, Trash2, Loader2, Tags } from 'lucide-react';
import Button from '../../components/UI/Button';
import Modal from '../../components/UI/Modal';
import Input from '../../components/UI/Input';

const GenreManagement = () => {
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingGenre, setEditingGenre] = useState(null);
    const [formLoading, setFormLoading] = useState(false);
    const [genreName, setGenreName] = useState('');

    useEffect(() => {
        fetchGenres();
    }, []);

    const fetchGenres = async () => {
        setLoading(true);
        try {
            const data = await GenreService.getAll();
            setGenres(data);
        } catch (error) {
            console.error('Error fetching genres:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (genre = null) => {
        if (genre) {
            setEditingGenre(genre);
            setGenreName(genre.genreName);
        } else {
            setEditingGenre(null);
            setGenreName('');
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        try {
            if (editingGenre) {
                await GenreService.update(editingGenre.id, { id: editingGenre.id, genreName });
            } else {
                await GenreService.add({ genreName });
            }
            await fetchGenres();
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error saving genre:', error);
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this genre?')) {
            try {
                await GenreService.delete(id);
                setGenres(genres.filter(g => g.id !== id));
            } catch (error) {
                console.error('Error deleting genre:', error);
            }
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center">
                    <div className="bg-primary-100 p-3 rounded-xl mr-4">
                        <Tags className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Manage Genres</h1>
                        <p className="text-gray-500 text-sm">Organize books into categories.</p>
                    </div>
                </div>
                <Button onClick={() => handleOpenModal()}>
                    <Plus className="mr-2 h-5 w-5" />
                    Add Genre
                </Button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-20 flex justify-center"><Loader2 className="h-10 w-10 animate-spin text-primary-600" /></div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-100">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Genre Name</th>
                                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {genres.map((genre) => (
                                <tr key={genre.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400 font-mono">#{genre.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="text-sm font-bold text-gray-900">{genre.genreName}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                        <div className="flex justify-center space-x-2">
                                            <button onClick={() => handleOpenModal(genre)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"><Edit className="h-5 w-5" /></button>
                                            <button onClick={() => handleDelete(genre.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="h-5 w-5" /></button>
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
                title={editingGenre ? 'Edit Genre' : 'Add New Genre'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Genre Name"
                        placeholder="e.g. Science Fiction"
                        value={genreName}
                        onChange={(e) => setGenreName(e.target.value)}
                        required
                        autoFocus
                    />
                    <div className="mt-6 flex justify-end space-x-3">
                        <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" isLoading={formLoading}>{editingGenre ? 'Update' : 'Create'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default GenreManagement;
