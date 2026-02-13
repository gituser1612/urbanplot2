import { createContext, useContext, useState, useEffect } from 'react';

const SearchContext = createContext();

export function useSearch() {
    return useContext(SearchContext);
}

export function SearchProvider({ children }) {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    // Filter State
    const [filters, setFilters] = useState({
        location: '',
        type: [],
        priceRange: [0, 10000000], // Default max high enough to cover all
        minPrice: '',
        maxPrice: ''
    });

    // Debounced Location Search
    const [debouncedLocation, setDebouncedLocation] = useState(filters.location);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedLocation(filters.location);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [filters.location]);

    const toggleSearch = () => {
        setIsSearchOpen(prev => !prev);
    };

    const closeSearch = () => {
        setIsSearchOpen(false);
    };

    const updateFilter = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const clearFilters = () => {
        setFilters({
            location: '',
            type: [],
            priceRange: [0, 10000000],
            minPrice: '',
            maxPrice: ''
        });
    };

    const activeFilterCount = () => {
        let count = 0;
        if (filters.location) count++;
        if (filters.type.length > 0) count++;
        if (filters.minPrice || filters.maxPrice) count++;
        return count;
    };

    const value = {
        isSearchOpen,
        toggleSearch,
        closeSearch,
        filters,
        debouncedLocation,
        updateFilter,
        clearFilters,
        activeFilterCount
    };

    return (
        <SearchContext.Provider value={value}>
            {children}
        </SearchContext.Provider>
    );
}
