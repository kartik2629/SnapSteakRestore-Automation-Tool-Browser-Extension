# Snapchat Streak Helper Chrome Extension

A Chrome extension designed to automate the process of submitting Snapchat streak restoration forms for multiple friends with a modern and user-friendly interface.

## Overview

The **Snapchat Streak Helper** extension simplifies the tedious task of manually filling out Snapchat's streak restoration forms. It automatically populates the required fields (username, email, phone, and friend's username) and submits the form, proceeding to the next friend after a successful submission. The extension features a sleek, animated UI and saves your input data temporarily in the browser session.

## Features

- **Automation**: Automatically fills and submits Snapchat streak restoration forms.
- **Multi-Friend Support**: Process multiple friends' usernames in sequence.
- **Modern UI**: Sleek design with animations and a responsive layout.
- **Session Storage**: Saves your form data (username, email, phone, friends) for the current session.
- **Scroll to Submit**: Smoothly scrolls to the submit button after filling the form.
- **Foreground Tabs**: Opens form tabs in the foreground for easy monitoring.

## Installation

### Prerequisites
- Google Chrome browser (latest version recommended).

### Steps
1. Clone or download this repository to your local machine:
   ```bash
   git clone https://github.com/your-username/snapchat-streak-helper.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable "Developer mode" using the toggle in the top-right corner.
4. Click "Load unpacked" and select the folder containing the extension files (e.g., the cloned repository folder).
5. The extension should now appear in your Chrome extensions list.

### Required Files
- Ensure the following files are included in the root directory:
  - `background.js`
  - `content.js`
  - `manifest.json`
  - `popup.html`
  - `popup.css`
  - `popup.js`
- Add icon files (`icon16.png`, `icon48.png`, `icon128.png`) in the root directory for the extension icon.

## Usage

1. **Open the Extension**:
   - Click the extension icon in your Chrome toolbar to open the popup.

2. **Enter Details**:
   - **Your Snapchat Username**: Required field.
   - **Your Email Address**: Optional but recommended.
   - **Your Phone Number**: Optional but recommended.
   - **Friends' Usernames**: Enter a comma-separated list of friends' usernames (e.g., `friend1, friend2, friend3`).

3. **Start Automation**:
   - Click the "Start" button to begin the automation process. The extension will:
     - Open a new tab with the Snapchat form.
     - Fill in the details.
     - Scroll to and click the submit button.
     - Proceed to the next friend after a successful submission (detected on the success page).

4. **Stop Automation**:
   - Click the "Stop" button at any time to halt the process.

5. **Manual Intervention**:
   - If a reCAPTCHA appears, solve it manually in the foreground tab before the process continues.

## How It Works

- The extension uses a background script (`background.js`) to manage tab creation and sequencing.
- A content script (`content.js`) handles form filling, submission, and success page detection.
- The popup UI (`popup.html`, `popup.css`, `popup.js`) provides a modern interface to input data and control the automation.
- Data is saved in `sessionStorage` and synced with `chrome.storage.sync` for runtime use.

## Development

### File Structure
```
snapchat-streak-helper/
├── background.js
├── content.js
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── icon16.png
├── icon48.png
├── icon128.png
└── README.md
```

### Technologies Used
- **HTML5**: For the popup structure.
- **CSS3**: For modern styling and animations.
- **JavaScript**: For logic and automation.
- **Chrome Extensions API**: For browser integration.

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature-branch`).
3. Make your changes and commit them (`git commit -m "Description of changes"`).
4. Push to the branch (`git push origin feature-branch`).
5. Open a Pull Request with a clear description of your changes.

## License

This project is licensed under the [MIT License](LICENSE). Feel free to use, modify, and distribute it as per the license terms.

## Disclaimer

This extension is intended for personal use to automate repetitive tasks on Snapchat's support forms. Use it responsibly and in compliance with Snapchat's terms of service. The developers are not responsible for any misuse or account issues arising from its use.

## Support

For issues or questions, please open an issue on the [GitHub Issues page](https://github.com/your-username/snapchat-streak-helper/issues) or contact the maintainers.

---

*Last updated: September 07, 2025*
```

---

### Notes
- **Customization**: Replace `your-username` with your actual GitHub username and update the repository URL accordingly.
- **License**: Add a `LICENSE` file if you intend to use the MIT License (or choose another license and update the link).
- **Icons**: Mentioned in the required files section—ensure you include them or replace with your own.
- **Date**: The last updated date is set to today (September 07, 2025) as per the system time.

Save this as `README.md` in your project root directory, and it will render nicely on GitHub. Let me know if you'd like to adjust any sections!
