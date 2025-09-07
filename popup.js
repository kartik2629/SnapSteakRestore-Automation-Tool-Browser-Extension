const formURL = "https://help.snapchat.com/hc/en-us/requests/new?co=true&ticket_form_id=149423";
const statusText = document.getElementById('statusText');
const progressText = document.getElementById('progressText');

// Load saved data from sessionStorage
function loadSavedData() {
  return {
    username: sessionStorage.getItem('ssh_username') || '',
    email: sessionStorage.getItem('ssh_email') || '',
    phone: sessionStorage.getItem('ssh_phone') || '',
    friends: sessionStorage.getItem('ssh_friends') || ''
  };
}

// Save data to sessionStorage
function saveData(data) {
  sessionStorage.setItem('ssh_username', data.username);
  sessionStorage.setItem('ssh_email', data.email);
  sessionStorage.setItem('ssh_phone', data.phone);
  sessionStorage.setItem('ssh_friends', data.friends);
}

function updateStatus(text) {
  statusText.textContent = text;
  statusText.style.animation = 'fadeIn 0.6s ease-out';
}

function updateProgress(remaining, total) {
  if (total === 0) {
    progressText.textContent = '';
    return;
  }
  progressText.textContent = `Friends Remaining: ${remaining} / ${total}`;
  progressText.style.animation = 'fadeIn 0.6s ease-out';
}

document.addEventListener('DOMContentLoaded', () => {
  const savedData = loadSavedData();
  if (savedData.username) document.getElementById('username').value = savedData.username;
  if (savedData.email) document.getElementById('email').value = savedData.email;
  if (savedData.phone) document.getElementById('phone').value = savedData.phone;
  if (savedData.friends) document.getElementById('friends').value = savedData.friends;

  chrome.storage.sync.get(['friends', 'running'], data => {
    updateStatus(data.running ? 'Running' : 'Idle');
    if (Array.isArray(data.friends)) {
      updateProgress(data.friends.length, data.friends.length);
    }
  });

  document.getElementById('detailsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const friendsRaw = document.getElementById('friends').value;

    const friendsArray = friendsRaw.split(',').map(f => f.trim()).filter(Boolean);
    const details = {
      username,
      email,
      phone,
      friends: friendsArray,
      running: true
    };

    saveData(details); // Save to sessionStorage
    chrome.storage.sync.set(details, () => {
      updateStatus('Started');
      updateProgress(friendsArray.length, friendsArray.length);
      chrome.runtime.sendMessage({ action: 'startAutomation' });
    });
  });

  document.getElementById('stopBtn').addEventListener('click', () => {
    chrome.storage.sync.set({ running: false }, () => {
      updateStatus('Stopped');
      updateProgress(0, 0);
    });
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    if (changes.friends) {
      const newVal = changes.friends.newValue || [];
      if (Array.isArray(newVal)) {
        updateProgress(newVal.length, changes.friends.oldValue ? changes.friends.oldValue.length : newVal.length);
      }
    }
    if (changes.running) {
      updateStatus(changes.running.newValue ? 'Running' : 'Stopped');
    }
  });
});