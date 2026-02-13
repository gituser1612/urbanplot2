import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, MoreHorizontal, MapPin, Home, DollarSign } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

const AdminProperties = () => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('properties')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setProperties(data || []);
        } catch (err) {
            console.error('Error fetching properties:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this property?')) {
            try {
                const { error } = await supabase
                    .from('properties')
                    .delete()
                    .eq('id', id);

                if (error) throw error;
                // Remove from state
                setProperties(properties.filter(p => p.id !== id));
            } catch (err) {
                console.error('Error deleting property:', err);
                alert('Failed to delete property');
            }
        }
    };

    const filteredProperties = properties.filter(property =>
        property.property_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h1 className="text-2xl font-display font-bold text-text-main-light dark:text-text-main-dark">Properties</h1>
                <Link
                    to="/add-property"
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-black px-4 py-2 rounded-lg font-bold text-sm transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    <span>Add Property</span>
                </Link>
            </div>

            {/* Filters and Search */}
            <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-lg border border-border-light dark:border-border-dark flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted-light w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search properties..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-background-light dark:bg-black border border-border-light dark:border-border-dark rounded focus:outline-none focus:ring-1 focus:ring-primary text-sm"
                    />
                </div>
                {/* Add filters here if needed */}
            </div>

            {/* Properties Table */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-lg border border-border-light dark:border-border-dark overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-border-light dark:border-border-dark text-text-muted-light">
                            <tr>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Property</th>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Location</th>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Price</th>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Type</th>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider text-xs">Status</th>
                                <th className="px-6 py-4 text-right font-bold uppercase tracking-wider text-xs">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-light dark:divide-gray-800">
                            {filteredProperties.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-text-muted-light">
                                        No properties found.
                                    </td>
                                </tr>
                            ) : (
                                filteredProperties.map((property) => (
                                    <tr key={property.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded bg-gray-200 dark:bg-gray-700 overflow-hidden shrink-0">
                                                    {property.images && property.images[0] ? (
                                                        <img src={property.images[0]} alt="" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <Home className="w-full h-full p-2 text-gray-400" />
                                                    )}
                                                </div>
                                                <span className="font-bold text-text-main-light dark:text-text-main-dark truncate max-w-[150px]">{property.property_name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-text-muted-light">
                                            <div className="flex items-center gap-1">
                                                <MapPin className="w-3 h-3" />
                                                <span className="truncate max-w-[120px]">{property.location}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-text-main-light dark:text-text-main-dark">
                                            ${property.price?.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-text-muted-light">{property.property_type}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                                                ${property.status === 'available' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                                                    property.status === 'sold' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                                                        'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'}`}>
                                                {property.status || 'Draft'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    to={`/property/${property.id}`} // Edit link could be /admin/properties/edit/:id later
                                                    className="p-1 text-text-muted-light hover:text-primary transition-colors"
                                                    title="View"
                                                >
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </Link>
                                                {/* <button className="p-1 text-text-muted-light hover:text-blue-500 transition-colors">
                                                    <Edit className="w-4 h-4" />
                                                </button> */}
                                                <button
                                                    onClick={() => handleDelete(property.id)}
                                                    className="p-1 text-text-muted-light hover:text-red-500 transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminProperties;
