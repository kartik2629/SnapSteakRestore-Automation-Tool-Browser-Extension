(function () {
  const FORM_URL_PATTERN = /^https:\/\/help\.snapchat\.com\/hc\/en-us\/requests\/new\?co=true&ticket_form_id=149423/;
  const SUCCESS_URL_PATTERN = /^https:\/\/help\.snapchat\.com\/hc\/en-us\/p\/success\?ticket_form_id=149423/;
  const FIELD_USERNAME = 'request_custom_fields_24281229';
  const FIELD_EMAIL = 'request_custom_fields_24335325';
  const FIELD_PHONE = 'request_custom_fields_24369716';
  const FIELD_FRIEND = 'request_custom_fields_24369736';
  const SUBMIT_SELECTOR = 'input[type="submit"][name="commit"], button[type="submit"], input[value="Submit"]';

  const $id = (id) => document.getElementById(id);

  function isFormPage() {
    return FORM_URL_PATTERN.test(window.location.href);
  }

  function isSuccessPage() {
    return SUCCESS_URL_PATTERN.test(window.location.href);
  }

  window.addEventListener('load', initAutomation);

  function initAutomation() {
    chrome.storage.sync.get(['username', 'email', 'phone', 'friends', 'running'], (data) => {
      if (!data || !data.running) {
        console.log('[Snapchat Streak Helper] Automation stopped or no data available');
        return;
      }

      let friendsArr = Array.isArray(data.friends)
        ? [...data.friends]
        : String(data.friends || '').split(',').map(f => f.trim()).filter(Boolean);

      if (friendsArr.length === 0) {
        console.log('[Snapchat Streak Helper] No friends left to process, stopping');
        chrome.storage.sync.set({ running: false });
        return;
      }

      if (isFormPage()) {
        const currentFriend = friendsArr.shift();
        console.log('[Snapchat Streak Helper] Processing friend:', currentFriend);
        chrome.storage.sync.set({ friends: friendsArr }, () => {
          fillAndSubmitForm(data, currentFriend);
        });
      } else if (isSuccessPage()) {
        // On success page, immediately trigger next form
        console.log('[Snapchat Streak Helper] Success page detected, proceeding to next friend');
        chrome.runtime.sendMessage({ action: 'next' });
      }
    });
  }

  function fillAndSubmitForm(data, friend) {
    console.log('[Snapchat Streak Helper] Filling form with data:', { username: data.username, email: data.email, phone: data.phone, friend });
    const usernameField = $id(FIELD_USERNAME);
    const emailField = $id(FIELD_EMAIL);
    const phoneField = $id(FIELD_PHONE);
    const friendField = $id(FIELD_FRIEND);

    if (usernameField) usernameField.value = data.username || '';
    else console.warn('[Snapchat Streak Helper] Username field not found');
    if (emailField) emailField.value = data.email || '';
    else console.warn('[Snapchat Streak Helper] Email field not found');
    if (phoneField) phoneField.value = data.phone || '';
    else console.warn('[Snapchat Streak Helper] Phone field not found');
    if (friendField) friendField.value = friend || '';
    else console.warn('[Snapchat Streak Helper] Friend field not found');

    // Scroll to submit button after filling
    const submitBtn = document.querySelector(SUBMIT_SELECTOR) || document.querySelector('button:not([type="button"]):not([type="reset"])');
    if (submitBtn) {
      submitBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
      console.log('[Snapchat Streak Helper] Scrolled to submit button');
    } else {
      console.warn('[Snapchat Streak Helper] Submit button not found for scrolling');
    }

    // Submit the form
    if (submitBtn) {
      console.log('[Snapchat Streak Helper] Submit button found:', submitBtn);
      submitBtn.click();
      console.log('[Snapchat Streak Helper] Submit button clicked');
    } else {
      console.error('[Snapchat Streak Helper] No submit button found, pausing automation');
      chrome.storage.sync.get(['friends'], (store) => {
        const remaining = Array.isArray(store.friends) ? store.friends : [];
        chrome.storage.sync.set({ friends: [friend, ...remaining], running: false });
      });
      return;
    }
  }
})();