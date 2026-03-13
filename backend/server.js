const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Pure JS haversine distance (km)
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180 ) * Math.cos(lat2 * Math.PI / 180 ) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Mock mechanics data (in real: DB)
const mechanics = [
    { id: 1, name: 'AutoFix Garage', lat: 28.6139, lon: 77.2090, phone: '+91-9876543210', services: ['Engine repair', 'Breakdown service'] },
    { id: 2, name: 'Speedy Mechanics', lat: 28.6120, lon: 77.2300, phone: '+91-9876543211', services: ['Tire change', 'Battery jump'] },
    { id: 3, name: 'Roadside Pros', lat: 28.6200, lon: 77.2000, phone: '+91-9876543212', services: ['AC repair', 'Electrical'] },
    { id: 4, name: 'QuickFix Mobile', lat: 28.6100, lon: 77.2150, phone: '+91-9876543213', services: ['On-site service', 'Towing'] },
];

app.get('/api/mechanics', (req, res) => {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
        return res.status(400).json({ error: 'Lat and Lon required' });
    }

    const userLat = parseFloat(lat);
    const userLon = parseFloat(lon);

    const nearest = mechanics
        .map(m => ({
            ...m,
            distance: haversine(userLat, userLon, m.lat, m.lon) / 1000 // km
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3); // Top 3 nearest

    res.json(nearest);
});

app.listen(PORT, () => {
    console.log(`TrackMyMech Backend running on http://localhost:${PORT}`);
});
