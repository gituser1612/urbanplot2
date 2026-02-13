import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit2,
    Trash2,
    CheckCircle,
    XCircle,
    Eye,
    MapPin,
    Home
} from 'lucide-react';
import { useProperties } from '../../contexts/PropertyContext';
import { useToast } from '../../contexts/ToastContext';

export default function AdminProperties() {
    const { properties, deleteProperty, approveProperty, rejectProperty } = useProperties();
    const { showToast } = useToast();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all'); // all, approved, pending, rejected
    const [selectedProperty, setSelectedProperty] = useState(null); // For delete confirmation or details

    const filteredProperties = properties.filter(property => {
        const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            property.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || property.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
            deleteProperty(id);
            showToast('Property deleted successfully', 'success');
        }
    };

    const handleStatusChange = (id, newStatus) => {
        if (newStatus === 'approved') {
            approveProperty(id);
            showToast('Property approved and is now live', 'success');
        } else {
            rejectProperty(id);
            showToast('Property rejected', 'info');
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="font-serif text-3xl text-[#0D0D0D] mb-2">Properties</h1>
                    <p className="text-[#0D0D0D]/60 text-sm">Manage your property listings and approvals.</p>
                </div>
                <Link
                    to="/admin/properties/new"
                    className="flex items-center justify-center gap-2 bg-[#0D0D0D] text-white px-6 py-3 rounded-xl hover:bg-[#d4a574] hover:text-[#0D0D0D] transition-all font-medium text-sm"
                >
                    <Plus size={18} />
                    Add Property
                </Link>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl border border-[#0D0D0D]/5 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0D0D0D]/40" />
                    <input
                        type="text"
                        placeholder="Search properties..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-[#F5F5F0] rounded-lg border-none outline-none text-sm focus:ring-1 focus:ring-[#d4a574]"
                    />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                    {['all', 'approved', 'pending', 'rejected'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${filterStatus === status
                                ? 'bg-[#0D0D0D] text-white'
                                : 'bg-[#F5F5F0] text-[#0D0D0D]/60 hover:bg-[#d4a574]/20 hover:text-[#0D0D0D]'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-2xl border border-[#0D0D0D]/5 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F5F5F0] text-[#0D0D0D]/60 text-xs uppercase tracking-wider font-bold">
                                <th className="p-6">Property</th>
                                <th className="p-6">Location</th>
                                <th className="p-6">Price</th>
                                <th className="p-6">Status</th>
                                <th className="p-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#0D0D0D]/5">
                            {filteredProperties.length > 0 ? (
                                filteredProperties.map((property) => (
                                    <tr key={property.id} className="hover:bg-[#F5F5F0]/50 transition-colors">
                                        <td className="p-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                                                    <img
                                                        src={Array.isArray(property.images) ? property.images[0] : property.image}
                                                        alt={property.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-[#0D0D0D] text-sm mb-1 line-clamp-1">{property.title}</h3>
                                                    <div className="flex items-center gap-1 text-xs text-[#0D0D0D]/50">
                                                        <Home size={12} />
                                                        <span>{property.type} • {property.listing_type}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <div className="flex items-center gap-2 text-sm text-[#0D0D0D]/70">
                                                <MapPin size={14} className="text-[#d4a574]" />
                                                <span className="truncate max-w-[150px]">{property.location}</span>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <span className="font-serif font-bold text-[#0D0D0D]">{property.price}</span>
                                        </td>
                                        <td className="p-6">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${property.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                property.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                {property.status === 'approved' && <CheckCircle size={10} />}
                                                {property.status === 'pending' && <Clock size={10} />}
                                                {property.status || 'Approved'}
                                            </span>
                                        </td>
                                        <td className="p-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                {property.status === 'pending' && (
                                                    <>
                                                        <button
                                                            onClick={() => handleStatusChange(property.id, 'approved')}
                                                            title="Approve"
                                                            className="p-2 rounded-lg text-green-600 hover:bg-green-50 transition-colors"
                                                        >
                                                            <CheckCircle size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleStatusChange(property.id, 'rejected')}
                                                            title="Reject"
                                                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                                                        >
                                                            <XCircle size={18} />
                                                        </button>
                                                    </>
                                                )}
                                                <Link
                                                    to={`/admin/properties/edit/${property.id}`}
                                                    className="p-2 rounded-lg text-[#0D0D0D]/60 hover:text-[#d4a574] hover:bg-[#d4a574]/10 transition-colors"
                                                >
                                                    <Edit2 size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(property.id)}
                                                    className="p-2 rounded-lg text-[#0D0D0D]/60 hover:text-red-600 hover:bg-red-50 transition-colors"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-12 text-center text-[#0D0D0D]/40">
                                        No properties found matching your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

// Helper icon component since it wasn't imported
function Clock({ size, className }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
    );
}
