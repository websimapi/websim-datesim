// Location definitions for the dating simulator
const locations = [
    {
        id: 'cafe',
        name: 'Cozy Corner Café',
        description: 'A charming café with ambient music and the aroma of freshly brewed coffee.',
        ambience: 'Warm, intimate, and perfect for conversation',
        activities: ['Drink coffee', 'Share a dessert', 'People watch', 'Discuss books'],
        imagePrompt: 'cozy cafe interior with warm lighting, wooden tables, and steaming coffee cups',
        seed: 1000
    },
    {
        id: 'park',
        name: 'Riverside Park',
        description: 'A picturesque park with walking paths, blooming flowers, and a serene river view.',
        ambience: 'Peaceful, natural, and refreshing',
        activities: ['Take a walk', 'Feed the ducks', 'Have a picnic', 'Watch the sunset'],
        imagePrompt: 'beautiful park with a winding river, green trees, and flowering plants',
        seed: 2000
    },
    {
        id: 'restaurant',
        name: 'Bella Luna Restaurant',
        description: 'An elegant restaurant with dimmed lighting, fine cuisine, and a sophisticated atmosphere.',
        ambience: 'Romantic, upscale, and relaxed',
        activities: ['Order fine wine', 'Try the chef's special', 'Enjoy live music', 'Share a fancy dessert'],
        imagePrompt: 'elegant restaurant interior with soft lighting, white tablecloths, and wine glasses',
        seed: 3000
    },
    {
        id: 'beach',
        name: 'Sunset Beach',
        description: 'A beautiful beach with golden sand, clear blue water, and spectacular sunset views.',
        ambience: 'Breezy, calming, and scenic',
        activities: ['Walk along the shore', 'Build a sandcastle', 'Watch the waves', 'Have a beachside dinner'],
        imagePrompt: 'beautiful beach at sunset with golden sand, blue ocean waves, and orange sky',
        seed: 4000
    },
    {
        id: 'arcade',
        name: 'Retro Arcade Zone',
        description: 'A vibrant arcade with classic and modern games, colorful lights, and a playful atmosphere.',
        ambience: 'Energetic, nostalgic, and fun',
        activities: ['Play competitive games', 'Try the VR experience', 'Win prizes', 'Share childhood memories'],
        imagePrompt: 'colorful retro arcade with neon lights, vintage game machines, and people playing games',
        seed: 5000
    }
];

// Export the locations array
if (typeof module !== 'undefined' && module.exports) {
    module.exports = locations;
}

