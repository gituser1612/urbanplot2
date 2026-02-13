import luxuryVilla1 from '../assets/images/luxury-villa-1.jpg';
import luxuryVilla2 from '../assets/images/luxury-villa-2.jpg';
import luxuryVilla3 from '../assets/images/luxury-villa-3.jpg';
import luxuryVilla4 from '../assets/images/luxury-villa-4.jpg';
import luxuryVilla5 from '../assets/images/luxury-villa-5.jpg';

const propertyImages = [luxuryVilla1, luxuryVilla2, luxuryVilla3, luxuryVilla4, luxuryVilla5];

export const newListed = Array.from({ length: 20 }).map((_, i) => ({
    id: `new-${i}`,
    image: propertyImages[i % 5],
    price: `$${(1200000 + i * 50000).toLocaleString()}`,
    title: `Luxury Villa ${i + 1}`,
    location: 'Beverly Hills, CA',
    beds: 4 + (i % 3),
    baths: 3 + (i % 2),
    sqft: 2500 + i * 100,
    featured: i % 3 === 0,
    type: 'Villa',
    listing_type: i % 3 === 0 ? 'rent' : 'buy', // Mix of buy and rent
    created_at: new Date(Date.now() - i * 86400000).toISOString(), // Simulate dates
    description: "Experience the epitome of luxury living in this stunning architectural masterpiece, featuring breathtaking views, state-of-the-art amenities, and meticulous attention to detail throughout. The open-concept living space is perfect for entertaining, while the private master suite offers a serene retreat."
}));

export const nearbyProperties = Array.from({ length: 20 }).map((_, i) => ({
    id: `nearby-${i}`,
    image: propertyImages[(i + 2) % 5], // Offset to look different
    price: `$${(850000 + i * 25000).toLocaleString()}`,
    title: `Modern Apartment ${i + 1}`,
    location: 'West Hollywood, CA',
    beds: 2 + (i % 2),
    baths: 2,
    sqft: 1200 + i * 50,
    type: 'Apartment',
    listing_type: i % 2 === 0 ? 'rent' : 'buy', // Mix of buy and rent
    created_at: new Date(Date.now() - (i + 20) * 86400000).toISOString(),
    description: "A stunning modern residence offering the perfect blend of style and comfort. Located in a prime neighborhood, this property features high-end finishes, spacious interiors, and easy access to local amenities."
}));

export const allProperties = [...newListed, ...nearbyProperties];
