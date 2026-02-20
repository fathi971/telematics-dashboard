// Telematics Dashboard Logic

// Elements
const timeDisplay = document.getElementById('utc-time');
const latVal = document.getElementById('lat-val');
const lngVal = document.getElementById('lng-val');
const voltageVal = document.getElementById('voltage-val');
const speedVal = document.getElementById('speed-val');
const ignitionVal = document.getElementById('ignition-val');
const signalVal = document.getElementById('signal-val');
const operatorVal = document.getElementById('operator-val');
const immobBtn = document.getElementById('immob-btn');
const immobStatus = document.getElementById('immob-status');

// 1. Update UTC Time continuously
function updateTime() {
    const now = new Date();
    const utcString = now.toISOString().split('T')[1].split('.')[0] + ' UTC';
    timeDisplay.textContent = utcString;
}
setInterval(updateTime, 1000);
updateTime();

// 2. Simulate Incoming Data from ESP32/Server
// In production, this would be updated via WebSocket or fetch() polling
let isImmobilized = false;

function simulateIncomingData() {
    // Simulated hard-coded/dynamic payload
    const payload = {
        latitude: 10.0601, // Near Kothamangalam context
        longitude: 76.6221,
        analogVoltage: (Math.random() * (4.2 - 3.8) + 3.8).toFixed(2), // Simulating battery drop
        speed: Math.floor(Math.random() * 60),
        ignition: Math.random() > 0.5 ? 1 : 0,
        signalStrength: Math.floor(Math.random() * (31 - 10) + 10),
        operator: "04-JIO"
    };

    updateDashboard(payload);
}

// 3. Update the UI
function updateDashboard(data) {
    latVal.textContent = data.latitude;
    lngVal.textContent = data.longitude;
    voltageVal.textContent = `${data.analogVoltage} V`;
    speedVal.textContent = `${data.speed} km/h`;

    // Ignition (DI)
    if (data.ignition === 1) {
        ignitionVal.textContent = "ON";
        ignitionVal.style.color = "var(--success-green)";
    } else {
        ignitionVal.textContent = "OFF";
        ignitionVal.style.color = "var(--text-secondary)";
    }

    // Network Info
    signalVal.textContent = `${data.signalStrength} (Scale 0-31)`;
    operatorVal.textContent = data.operator;
}

// 4. Immobilizer Control (DO)
immobBtn.addEventListener('click', () => {
    isImmobilized = !isImmobilized;

    if (isImmobilized) {
        immobStatus.textContent = "ACTIVATED (Engine Cut)";
        immobStatus.className = "status-danger";
        immobBtn.textContent = "Deactivate Immobilizer";
        immobBtn.style.backgroundColor = "var(--danger-red)";
        immobBtn.style.color = "white";
        // Here you would send a POST request or MQTT publish to the server
        console.log("Command sent: Immobilize ON (DO=1)");
    } else {
        immobStatus.textContent = "Deactivated (Normal)";
        immobStatus.className = "status-safe";
        immobBtn.textContent = "Activate Immobilizer";
        immobBtn.style.backgroundColor = "transparent";
        immobBtn.style.color = "var(--danger-red)";
        console.log("Command sent: Immobilize OFF (DO=0)");
    }
});

// Update mock data every 2 seconds
setInterval(simulateIncomingData, 2000);
simulateIncomingData();