// PII Shield Background Service Worker

// Initialize storage on install
chrome.runtime.onInstalled.addListener(async () => {
  console.log('PII Shield: Extension installed');
  
  // Initialize storage
  const result = await chrome.storage.local.get(['maskedToday', 'maskedTotal', 'lastReset', 'settings']);
  
  if (!result.maskedToday) {
    await chrome.storage.local.set({ maskedToday: 0 });
  }
  
  if (!result.maskedTotal) {
    await chrome.storage.local.set({ maskedTotal: 0 });
  }
  
  if (!result.lastReset) {
    await chrome.storage.local.set({ lastReset: new Date().toDateString() });
  }
  
  if (!result.settings) {
    await chrome.storage.local.set({
      settings: {
        email: true,
        names: true,
        phone: true,
        company: true,
        ids: true
      }
    });
  }
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'incrementMasked') {
    incrementMaskedCount(request.count);
    sendResponse({ success: true });
  }
  return true;
});

// Increment masked count
async function incrementMaskedCount(count) {
  const result = await chrome.storage.local.get(['maskedToday', 'maskedTotal', 'lastReset']);
  
  const today = new Date().toDateString();
  let maskedToday = result.maskedToday || 0;
  let maskedTotal = result.maskedTotal || 0;
  const lastReset = result.lastReset || today;

  // Reset daily counter if it's a new day
  if (lastReset !== today) {
    maskedToday = 0;
  }

  maskedToday += count;
  maskedTotal += count;

  await chrome.storage.local.set({
    maskedToday,
    maskedTotal,
    lastReset: today
  });
}

// Daily reset check (runs every hour)
chrome.alarms.create('dailyReset', { periodInMinutes: 60 });

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'dailyReset') {
    const result = await chrome.storage.local.get(['lastReset']);
    const today = new Date().toDateString();
    
    if (result.lastReset !== today) {
      await chrome.storage.local.set({
        maskedToday: 0,
        lastReset: today
      });
    }
  }
});

console.log('PII Shield: Background service worker initialized');
