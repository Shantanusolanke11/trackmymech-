document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('getHelpBtn');
    const status = document.getElementById('status');
    const locationDiv = document.getElementById('location');
    const mechanicsDiv = document.getElementById('mechanics');
    const mapDiv = document.getElementById('map');

    btn.addEventListener('click', async () => {
        status.textContent = 'Detecting vehicle breakdown and location...';
        btn.disabled = true;

        try {
            // Simulate vehicle breakdown detection (in real: from device sensors/API)
            await new Promise(resolve => setTimeout(resolve, 2000));
            status.textContent = 'Breakdown detected! Getting your location...';

            // Get user geolocation
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject);
            });

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            locationDiv.innerHTML = `<strong>Your Location:</strong> Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`;

            status.textContent = 'Finding nearest mechanic...';

            // Call backend API
            const response = await fetch(`http://localhost:3000/api/mechanics?lat=${lat}&lon=${lon}`);
            const mechanics = await response.json();

            mechanicsDiv.innerHTML = '';
            mechanics.forEach((m, index) => {
                const card = document.createElement('div');
                card.className = 'mechanic-card';
                card.innerHTML = `
                    <div>
                        <h3>${m.name}</h3>
                        <p>${m.distance.toFixed(2)} km away | ${m.phone}</p>
                        <p>${m.services.join(', ')}</p>
                    </div>
                    <button onclick="callMechanic('${m.phone}')">Call Now</button>
                `;
                mechanicsDiv.appendChild(card);
            });

            mapDiv.innerHTML = `Map showing you and nearest mechanic (mock)`;

            status.textContent = 'Nearest mechanic found! Call them to come fix your vehicle.';
        } catch (error) {
            status.textContent = 'Error: ' + error.message + '. Make sure backend server is running.';
        }

        btn.disabled = false;
    });
});

function callMechanic(phone) {
    window.location.href = `tel:${phone}`;
}
