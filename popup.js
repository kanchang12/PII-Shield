// PII Shield Popup Script

// Load stats
async function loadStats() {
  const result = await chrome.storage.local.get(['maskedToday', 'maskedTotal', 'lastReset']);
  
  const today = new Date().toDateString();
  let maskedToday = result.maskedToday || 0;
  const maskedTotal = result.maskedTotal || 0;
  const lastReset = result.lastReset || today;

  // Reset daily counter if it's a new day
  if (lastReset !== today) {
    maskedToday = 0;
    await chrome.storage.local.set({ maskedToday: 0, lastReset: today });
  }

  document.getElementById('masked-today').textContent = maskedToday;
  document.getElementById('masked-total').textContent = maskedTotal;
}

// Load settings
async function loadSettings() {
  const result = await chrome.storage.local.get(['settings']);
  const settings = result.settings || {
    email: true,
    names: true,
    phone: true,
    company: true,
    ids: true
  };

  // Update toggle states
  document.querySelectorAll('.toggle').forEach(toggle => {
    const setting = toggle.dataset.setting;
    if (settings[setting]) {
      toggle.classList.add('active');
    } else {
      toggle.classList.remove('active');
    }
  });
}

// Save settings
async function saveSetting(setting, value) {
  const result = await chrome.storage.local.get(['settings']);
  const settings = result.settings || {};
  settings[setting] = value;
  await chrome.storage.local.set({ settings });
}

// Setup toggle listeners
document.querySelectorAll('.toggle').forEach(toggle => {
  toggle.addEventListener('click', async () => {
    const isActive = toggle.classList.contains('active');
    const setting = toggle.dataset.setting;
    
    if (isActive) {
      toggle.classList.remove('active');
      await saveSetting(setting, false);
    } else {
      toggle.classList.add('active');
      await saveSetting(setting, true);
    }
  });
});

// Initialize
loadStats();
loadSettings();

// Refresh stats every 2 seconds
setInterval(loadStats, 2000);
