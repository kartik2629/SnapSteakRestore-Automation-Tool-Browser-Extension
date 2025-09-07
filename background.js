const formURL = "https://help.snapchat.com/hc/en-us/requests/new?co=true&ticket_form_id=149423";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'startAutomation') {
    chrome.storage.sync.set({ running: true }, () => {
      processNext();
    });
    return;
  }
  if (message.action === 'next') {
    // Close the current tab after submission
    if (sender.tab && sender.tab.id) {
      chrome.tabs.remove(sender.tab.id, () => {
        console.log('[Snapchat Streak Helper] Closed completed tab');
      });
    }
    processNext();
    return;
  }
});

function processNext() {
  chrome.storage.sync.get(['friends', 'running'], (data) => {
    if (!data.running) return;
    if (!data.friends || !Array.isArray(data.friends) || data.friends.length === 0) {
      chrome.storage.sync.set({ running: false });
      return;
    }

    chrome.tabs.create({ url: formURL, active: true }, (tab) => {
      // Tab opened in foreground; content script will handle the rest
    });
  });
}