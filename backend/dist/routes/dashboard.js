"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const supabase_1 = require("../services/supabase");
const router = (0, express_1.Router)();
// GET dashboard statistics
router.get('/stats', async (_req, res) => {
    try {
        const { data: properties, error } = await supabase_1.supabase
            .from('properties')
            .select('*');
        if (error)
            throw error;
        const props = (properties || []);
        const totalRentals = props.length;
        // Calculate average price
        const averagePrice = totalRentals > 0
            ? Math.round(props.reduce((sum, p) => sum + p.price, 0) / totalRentals)
            : 0;
        // Calculate location distribution
        const locationStats = {};
        props.forEach(p => {
            // Get city name from "City, Country"
            const city = p.location.split(',')[0].trim();
            locationStats[city] = (locationStats[city] || 0) + 1;
        });
        // Calculate average rating
        const averageRating = totalRentals > 0
            ? parseFloat((props.reduce((sum, p) => sum + p.rating, 0) / totalRentals).toFixed(2))
            : 0;
        // Mock monthly revenue / booking statistics for dashboard charts
        const monthlyRevenue = [
            { month: 'Jan', revenue: 45000, bookings: 12 },
            { month: 'Feb', revenue: 52000, bookings: 15 },
            { month: 'Mar', revenue: 61000, bookings: 18 },
            { month: 'Apr', revenue: 58000, bookings: 16 },
            { month: 'May', revenue: 75000, bookings: 22 },
            { month: 'Jun', revenue: 90000, bookings: 28 }, // Peak season
        ];
        // Compile some mock recent activity notifications
        const recentActivity = [
            {
                id: 1,
                type: 'BOOKING',
                message: 'New booking requested for Madras House by Rahul.',
                time: '10 minutes ago',
            },
            {
                id: 2,
                type: 'LISTING',
                message: `Stay Brick was created in Bengaluru, India.`,
                time: '2 hours ago',
            },
            {
                id: 3,
                type: 'REVIEW',
                message: '5-star review submitted for Leasepeak House.',
                time: '1 day ago',
            },
        ];
        res.status(200).json({
            summary: {
                totalRentals,
                averagePrice,
                averageRating,
                uniqueLocations: Object.keys(locationStats).length,
            },
            locationDistribution: Object.entries(locationStats).map(([city, count]) => ({
                city,
                count,
                percentage: totalRentals > 0 ? Math.round((count / totalRentals) * 100) : 0,
            })),
            monthlyRevenue,
            recentActivity,
        });
    }
    catch (err) {
        res.status(500).json({ message: 'Error fetching stats', error: err.message });
    }
});
exports.default = router;
