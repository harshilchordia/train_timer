// TfL API Configuration
const API_URL = 'https://api.tfl.gov.uk/Line/Elizabeth/Arrivals/910GCHDWLHT';
const APP_ID = ''; // Add your app_id here
const APP_KEY = ''; // Add your app_key here

// DOM Elements
const trainList = document.getElementById('trainList');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const lastUpdateEl = document.getElementById('lastUpdate');
const refreshBtn = document.getElementById('refreshBtn');

// Fetch train arrivals
async function fetchTrainArrivals() {
    try {
        showLoading();
        hideError();

        // Build URL with query parameters
        const params = new URLSearchParams({
            direction: 'outbound'
        });

        // Add API credentials if provided
        if (APP_ID) params.append('app_id', APP_ID);
        if (APP_KEY) params.append('app_key', APP_KEY);

        const url = `${API_URL}?${params.toString()}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        
        // Sort by timeToStation (ascending)
        const sortedArrivals = data.sort((a, b) => a.timeToStation - b.timeToStation);
        
        displayTrainArrivals(sortedArrivals);
        updateLastUpdateTime();
        hideLoading();

    } catch (error) {
        console.error('Error fetching train arrivals:', error);
        showError(`Failed to load train times: ${error.message}`);
        hideLoading();
    }
}

// Display train arrivals in the UI
function displayTrainArrivals(arrivals) {
    trainList.innerHTML = '';

    if (arrivals.length === 0) {
        trainList.innerHTML = '<div class="train-card"><p>No trains scheduled at this time.</p></div>';
        return;
    }

    arrivals.forEach(train => {
        const card = createTrainCard(train);
        trainList.appendChild(card);
    });
}

// Create a train card element
function createTrainCard(train) {
    const card = document.createElement('div');
    card.className = 'train-card';

    const timeInMinutes = Math.floor(train.timeToStation / 60);
    const timeInSeconds = train.timeToStation % 60;

    // Mark trains arriving in less than 2 minutes as urgent
    if (timeInMinutes < 2) {
        card.classList.add('arriving-soon');
    }

    // Format the time display
    let timeDisplay;
    if (timeInMinutes === 0) {
        timeDisplay = `${timeInSeconds}s`;
    } else if (timeInMinutes < 60) {
        timeDisplay = `${timeInMinutes} min`;
    } else {
        const hours = Math.floor(timeInMinutes / 60);
        const mins = timeInMinutes % 60;
        timeDisplay = `${hours}h ${mins}m`;
    }

    // Format expected arrival time
    const expectedTime = new Date(train.expectedArrival);
    const formattedTime = expectedTime.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit'
    });

    card.innerHTML = `
        <div class="train-info">
            <div class="destination">${train.destinationName}</div>
            <div class="platform">${train.platformName}</div>
        </div>
        <div class="arrival-time">
            <div class="time-to-station ${timeInMinutes < 2 ? 'urgent' : ''}">${timeDisplay}</div>
            <div class="expected-time">${formattedTime}</div>
        </div>
    `;

    return card;
}

// Update last update timestamp
function updateLastUpdateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    lastUpdateEl.textContent = `Last updated: ${timeString}`;
    lastUpdateEl.style.display = 'block';
}

// Show loading state
function showLoading() {
    loadingEl.style.display = 'block';
}

// Hide loading state
function hideLoading() {
    loadingEl.style.display = 'none';
}

// Show error message
function showError(message) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
}

// Hide error message
function hideError() {
    errorEl.style.display = 'none';
}

// Event Listeners
refreshBtn.addEventListener('click', fetchTrainArrivals);

// Initial fetch
fetchTrainArrivals();

// Auto-refresh every 30 seconds
setInterval(fetchTrainArrivals, 5000);
