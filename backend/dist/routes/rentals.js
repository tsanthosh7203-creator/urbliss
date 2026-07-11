"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const supabase_1 = require("../services/supabase");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const router = (0, express_1.Router)();
// Helper to save base64 image to local disk (uploads)
function saveBase64Image(base64Str, id) {
    if (!base64Str || !base64Str.startsWith('data:image/')) {
        return base64Str; // Return unchanged if not base64
    }
    try {
        const matches = base64Str.match(/^data:image\/([A-Za-z-+\/]+);base64,(.+)$/);
        if (!matches || matches.length !== 3) {
            return base64Str;
        }
        let ext = matches[1];
        if (ext === 'jpeg')
            ext = 'jpg';
        if (ext === 'svg+xml')
            ext = 'svg';
        const data = Buffer.from(matches[2], 'base64');
        const uploadsDir = path_1.default.join(__dirname, '..', '..', 'uploads');
        if (!fs_1.default.existsSync(uploadsDir)) {
            fs_1.default.mkdirSync(uploadsDir, { recursive: true });
        }
        const filename = `property-${id}-${Date.now()}-${Math.floor(Math.random() * 10000)}.${ext}`;
        const filepath = path_1.default.join(uploadsDir, filename);
        fs_1.default.writeFileSync(filepath, data);
        return `http://localhost:5000/uploads/${filename}`;
    }
    catch (err) {
        console.error('Error saving base64 image:', err);
        return base64Str;
    }
}
function getLevenshteinDistance(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++)
        matrix[i] = [i];
    for (let j = 0; j <= a.length; j++)
        matrix[0][j] = j;
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            }
            else {
                matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, // substitution
                Math.min(matrix[i][j - 1] + 1, // insertion
                matrix[i - 1][j] + 1 // deletion
                ));
            }
        }
    }
    return matrix[b.length][a.length];
}
const CITIES = ['chennai', 'bengaluru', 'kochi', 'coimbatore', 'palakkad', 'pollachi', 'tirupur', 'mumbai'];
function correctTypo(term) {
    const t = term.toLowerCase().trim();
    if (!t)
        return term;
    // Synonyms and common misspellings
    if (t === 'bangalore' || t === 'banglore' || t === 'bengalooru')
        return 'bengaluru';
    if (t === 'madras')
        return 'chennai';
    if (t === 'cochin')
        return 'kochi';
    if (t === 'cheenai' || t === 'chenai')
        return 'chennai';
    if (t === 'coimbator' || t === 'covai')
        return 'coimbatore';
    if (t === 'palakad')
        return 'palakkad';
    if (t === 'polachi')
        return 'pollachi';
    if (t === 'tirupoor')
        return 'tirupur';
    // Levenshtein fuzzy distance matching
    let bestMatch = '';
    let minDistance = 3; // Allow max distance of 2 errors
    for (const city of CITIES) {
        const dist = getLevenshteinDistance(t, city);
        if (dist < minDistance) {
            minDistance = dist;
            bestMatch = city;
        }
    }
    return bestMatch ? bestMatch : term;
}
// GET all properties / rentals (optionally filter by location, minPrice, and maxPrice)
router.get('/', async (req, res) => {
    try {
        const { location, search, minPrice, maxPrice } = req.query;
        let query = supabase_1.supabase.from('properties').select('*').order('id', { ascending: true });
        if (location && typeof location === 'string') {
            const correctedLocation = correctTypo(location);
            if (correctedLocation !== location.toLowerCase()) {
                query = query.or(`location.ilike.%${location}%,location.ilike.%${correctedLocation}%`);
            }
            else {
                query = query.ilike('location', `%${location}%`);
            }
        }
        if (search && typeof search === 'string') {
            const correctedSearch = correctTypo(search);
            if (correctedSearch !== search.toLowerCase()) {
                query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%,location.ilike.%${search}%,title.ilike.%${correctedSearch}%,description.ilike.%${correctedSearch}%,location.ilike.%${correctedSearch}%`);
            }
            else {
                query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%,location.ilike.%${search}%`);
            }
        }
        if (minPrice && typeof minPrice === 'string' && !isNaN(Number(minPrice))) {
            query = query.gte('price', Number(minPrice));
        }
        if (maxPrice && typeof maxPrice === 'string' && !isNaN(Number(maxPrice))) {
            query = query.lte('price', Number(maxPrice));
        }
        const { data: properties, error } = await query;
        if (error)
            throw error;
        res.status(200).json(properties);
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching properties', error: err.message });
    }
});
// GET a single property / rental by ID (including description and details)
router.get('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const { data: property, error } = await supabase_1.supabase
            .from('properties')
            .select('*')
            .eq('id', id)
            .single();
        if (error || !property) {
            res.status(404).json({ message: `Property with ID ${id} not found.` });
            return;
        }
        res.status(200).json(property);
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching property', error: err.message });
    }
});
// POST a new property / rental
router.post('/', async (req, res) => {
    try {
        const { title, location, price, rating, imageUrl, additionalImages, beds, halls, baths, currency, period, description, amenities, ownerName, ownerContact } = req.body;
        // Basic validation
        if (!title || !location || !price || !description) {
            res.status(400).json({ message: 'Missing required fields (title, location, price, description).' });
            return;
        }
        const tempId = Date.now();
        const finalImageUrl = saveBase64Image(imageUrl, tempId);
        const finalAdditionalImages = Array.isArray(additionalImages)
            ? additionalImages.map((img) => saveBase64Image(img, tempId))
            : [];
        const newProperty = {
            title,
            location,
            price: Number(price),
            rating: Number(rating || 5.0),
            imageUrl: finalImageUrl || '/default-house.jpg',
            additionalImages: finalAdditionalImages,
            beds: Number(beds || 1),
            halls: Number(halls || 0),
            baths: Number(baths || 1),
            currency: currency || '₹',
            period: period || ' / month',
            description,
            amenities: Array.isArray(amenities) ? amenities : [],
            owner: {
                name: ownerName || 'Unknown Owner',
                contact: ownerContact || 'info@urbanbliss.com',
            }
        };
        const { data: createdProperty, error } = await supabase_1.supabase
            .from('properties')
            .insert([newProperty])
            .select()
            .single();
        if (error)
            throw error;
        res.status(201).json({ message: 'Property created successfully.', property: createdProperty });
    }
    catch (err) {
        res.status(500).json({ message: 'Error creating property', error: err.message });
    }
});
// PUT (update) an existing property / rental
router.put('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const { data: existing, error: fetchError } = await supabase_1.supabase
            .from('properties')
            .select('*')
            .eq('id', id)
            .single();
        if (fetchError || !existing) {
            res.status(404).json({ message: `Property with ID ${id} not found.` });
            return;
        }
        const { title, location, price, rating, imageUrl, additionalImages, beds, halls, baths, currency, period, description, amenities, owner, isSold } = req.body;
        const finalImageUrl = imageUrl !== undefined && imageUrl.startsWith('data:image/') ? saveBase64Image(imageUrl, id) : (imageUrl !== undefined ? imageUrl : existing.imageUrl);
        const finalAdditionalImages = additionalImages !== undefined && Array.isArray(additionalImages)
            ? additionalImages.map((img) => img.startsWith('data:image/') ? saveBase64Image(img, id) : img)
            : existing.additionalImages;
        const updatedProperty = {
            title: title !== undefined ? title : existing.title,
            location: location !== undefined ? location : existing.location,
            price: price !== undefined ? Number(price) : existing.price,
            rating: rating !== undefined ? Number(rating) : existing.rating,
            imageUrl: finalImageUrl,
            additionalImages: finalAdditionalImages,
            beds: beds !== undefined ? Number(beds) : existing.beds,
            halls: halls !== undefined ? Number(halls) : existing.halls,
            baths: baths !== undefined ? Number(baths) : existing.baths,
            currency: currency !== undefined ? currency : existing.currency,
            period: period !== undefined ? period : existing.period,
            description: description !== undefined ? description : existing.description,
            amenities: amenities !== undefined && Array.isArray(amenities) ? amenities : existing.amenities,
            owner: owner !== undefined ? { ...existing.owner, ...owner } : existing.owner,
            isSold: isSold !== undefined ? Boolean(isSold) : existing.isSold
        };
        const { data: savedProperty, error: updateError } = await supabase_1.supabase
            .from('properties')
            .update(updatedProperty)
            .eq('id', id)
            .select()
            .single();
        if (updateError)
            throw updateError;
        res.status(200).json({ message: 'Property updated successfully.', property: savedProperty });
    }
    catch (err) {
        res.status(500).json({ message: 'Error updating property', error: err.message });
    }
});
// DELETE a property / rental
router.delete('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const { error } = await supabase_1.supabase
            .from('properties')
            .delete()
            .eq('id', id);
        if (error)
            throw error;
        res.status(200).json({ message: `Property with ID ${id} deleted successfully.` });
    }
    catch (err) {
        res.status(500).json({ message: 'Error deleting property', error: err.message });
    }
});
exports.default = router;
