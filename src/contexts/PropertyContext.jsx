import { createContext, useContext, useState, useEffect } from 'react';
import { allProperties as initialProperties } from '../data/mockProperties';

const PropertyContext = createContext();

export const PropertyProvider = ({ children }) => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load properties from local storage or fall back to mock data
        const savedProperties = localStorage.getItem('urbanplot_properties');
        if (savedProperties) {
            setProperties(JSON.parse(savedProperties));
        } else {
            // Initialize with mock data, adding 'status' field if missing
            const initializedProps = initialProperties.map(p => ({
                ...p,
                status: 'approved', // Default mock data is approved
                images: [p.image, p.image, p.image, p.image] // Ensure array for gallery
            }));
            setProperties(initializedProps);
            localStorage.setItem('urbanplot_properties', JSON.stringify(initializedProps));
        }
        setLoading(false);
    }, []);

    const saveProperties = (updatedProperties) => {
        try {
            setProperties(updatedProperties);
            localStorage.setItem('urbanplot_properties', JSON.stringify(updatedProperties));
        } catch (error) {
            console.error("Failed to save properties:", error);
            if (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
                alert("Storage Limit Reached. Unable to save more properties locally. Please delete some items.");
            }
        }
    };

    const addProperty = (newProperty) => {
        const property = {
            ...newProperty,
            id: `prop-${Date.now()}`,
            created_at: new Date().toISOString(),
            status: newProperty.status || 'approved' // Default to approved if not specified
        };
        const updated = [property, ...properties];
        saveProperties(updated);
        return property;
    };

    const updateProperty = (id, updatedData) => {
        const updated = properties.map(p => p.id === id ? { ...p, ...updatedData } : p);
        saveProperties(updated);
    };

    const deleteProperty = (id) => {
        const updated = properties.filter(p => p.id !== id);
        saveProperties(updated);
    };

    const approveProperty = (id) => {
        updateProperty(id, { status: 'approved' });
    };

    const rejectProperty = (id) => {
        updateProperty(id, { status: 'rejected' });
    };

    // Filter helpers
    const getApprovedProperties = () => properties.filter(p => p.status === 'approved');
    const getPendingProperties = () => properties.filter(p => p.status === 'pending');

    return (
        <PropertyContext.Provider value={{
            properties,
            loading,
            addProperty,
            updateProperty,
            deleteProperty,
            approveProperty,
            rejectProperty,
            getApprovedProperties,
            getPendingProperties
        }}>
            {children}
        </PropertyContext.Provider>
    );
};

export const useProperties = () => {
    const context = useContext(PropertyContext);
    if (!context) {
        throw new Error('useProperties must be used within a PropertyProvider');
    }
    return context;
};
