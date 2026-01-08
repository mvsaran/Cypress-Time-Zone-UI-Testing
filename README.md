# Cypress Time Zone UI Testing

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Chrome](https://img.shields.io/badge/Chrome-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)](https://github.com/yourusername/cypress-timezone-testing/graphs/commit-activity)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Test Status](https://img.shields.io/badge/tests-passing-brightgreen.svg)](https://github.com/yourusername/cypress-timezone-testing)


This project demonstrates a robust strategy for testing UI features that depend on the user's local time zone. It leverages **Cypress** for the test runner and the **Chrome DevTools Protocol (CDP)** to simulate different geographic locations at the browser level.

---

## 🎯 Project Verification Goal

Modern web applications often need to display dates and times in the user's local format. Verifying this manually requires changing your system clock, which is tedious and unreliable. This project automates that verification, ensuring your app correctly adapts to users in New York, Tokyo, or London without leaving your desk.

---

## ✨ Features

- ✅ Browser-level time zone simulation using CDP
- ✅ No system clock modifications required
- ✅ Supports all IANA time zone identifiers
- ✅ CI/CD pipeline ready
- ✅ Simple and extensible test structure
- ✅ Real-world use case demonstrations

---

## 🔍 Deep Dive: The Code & Strategy

### 1. The Challenge

Standard Cypress commands like `cy.clock()` allow you to control the *current time* (e.g., freezing the clock at 10:00 AM). However, they do not easily allow you to change the *time zone* (e.g., the offset from UTC). JavaScript's `Date` object picks up the operating system's time zone by default, making it difficult to test how your application behaves for users in different regions.

### 2. The Solution: Chrome DevTools Protocol (CDP)

To solve this, we bypass the JavaScript layer and communicate directly with the browser engine using the Chrome DevTools Protocol, specifically the `Emulation.setTimezoneOverride` command. This command instructs Chrome to behave as if it is operating in a specific time zone region, allowing us to test time zone-dependent features accurately.

### 3. Test Implementation (`cypress/e2e/timezone.cy.js`)

The core logic lies in this helper function within our test file:

```javascript
const setTimezone = (timezoneId) => {
  return Cypress.automation('remote:debugger:protocol', {
    command: 'Emulation.setTimezoneOverride',
    params: {
      timezoneId: timezoneId 
    }
  });
};
```

**Understanding the Code:**

- **`Cypress.automation`**: A low-level Cypress API that enables communication with the browser's internal automation protocol.
- **`remote:debugger:protocol`**: Specifies that we want to send a raw CDP command.
- **`Emulation.setTimezoneOverride`**: The specific CDP method that forces the browser to adopt a new time zone ID (e.g., `America/New_York`).

When we call `setTimezone('Asia/Tokyo')` in a test block, the browser immediately switches contexts. Any subsequent call to `new Date()` or `Intl.DateTimeFormat()` in the application will reflect Japan Standard Time (JST).

### 4. The Application Logic (`app.js`)

The application is kept simple to prove the concept. It uses the `Intl` API, which is the modern standard for internationalization in JavaScript:

```javascript
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
```

This line asks the browser "What time zone are we in?". Thanks to our CDP override in the test, the browser truthfully reports the simulated zone (e.g., "Asia/Tokyo") instead of the real system zone.

---

## 📋 Prerequisites

- **Node.js** (v14 or higher recommended)
- **npm** or **yarn**
- A modern browser (Chrome/Chromium-based recommended)

---

## 🚀 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd cypress-timezone-testing
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

---

## ▶️ Running the Project

### Step 1: Start the Local Server

Before running tests, you need to serve the application locally:

```bash
npx serve -l 3000
```

This starts a local server at `http://localhost:3000`.

### Step 2: Run Cypress Tests

**Headless mode** (for CI/CD pipelines):
```bash
npx cypress run
```

**Interactive mode** (for development and debugging):
```bash
npx cypress open
```

In interactive mode, you can watch tests execute in real-time and debug failures more easily.

---

## 🧪 Test Scenarios

The test suite validates four key states:

| Test Case | Time Zone | UTC Offset | Description |
|-----------|-----------|------------|-------------|
| **Default State** | System Default | Varies | Verifies the app loads normally with the system's default time zone |
| **UTC** | `Etc/UTC` | UTC+0 | Confirms the app displays UTC time correctly |
| **New York** | `America/New_York` | UTC-5/UTC-4 | Validates Eastern Time (with DST consideration) |
| **Tokyo** | `Asia/Tokyo` | UTC+9 | Validates Japan Standard Time |

Each test case ensures that the application correctly detects and displays the simulated time zone.

---

## 📁 Project Structure

```
.
├── cypress/
│   ├── e2e/
│   │   └── timezone.cy.js      # Main test file with CDP integration
│   ├── support/
│   │   ├── commands.js          # Custom Cypress commands
│   │   └── e2e.js               # Support file for test configuration
│   └── fixtures/                # Test data files (if any)
├── app.js                       # Simple application logic using Intl API
├── index.html                   # HTML page for the application
├── cypress.config.js            # Cypress configuration file
├── package.json                 # Project dependencies and scripts
├── .gitignore                   # Git ignore file
└── README.md                    # This file
```

---

## 🛠️ Key Technologies

| Technology | Purpose |
|------------|---------|
| **Cypress** | End-to-end testing framework |
| **Chrome DevTools Protocol** | Low-level browser automation protocol |
| **Intl API** | JavaScript internationalization API for time zone handling |
| **Node.js & npm** | Runtime and package management |
| **Serve** | Simple local development server |

---

## 💡 Why This Approach?

### Benefits:
- ✅ **True Browser-Level Simulation**: Unlike mocking at the JavaScript level, CDP changes the browser's actual time zone context.
- ✅ **Accurate Testing**: Tests reflect real user experience across different regions.
- ✅ **No System Changes Required**: No need to modify your operating system's time zone settings.
- ✅ **CI/CD Friendly**: Can be integrated into automated pipelines for continuous verification.
- ✅ **Deterministic Results**: Tests produce consistent results regardless of where they run.

### Use Cases:
- 📅 Testing booking systems that show availability in local time
- 🌍 Verifying that scheduled events display correctly for international users
- 🕐 Ensuring date/time formatting adheres to locale-specific conventions
- ⏰ Testing daylight saving time transitions
- 📊 Validating time-based analytics and reporting features

---

## 🎓 Common Time Zones for Testing

Here are some commonly used IANA time zone identifiers you can use in your tests:

| Region | Time Zone ID | UTC Offset |
|--------|--------------|------------|
| **UTC** | `Etc/UTC` | UTC+0 |
| **New York** | `America/New_York` | UTC-5/UTC-4 |
| **Los Angeles** | `America/Los_Angeles` | UTC-8/UTC-7 |
| **London** | `Europe/London` | UTC+0/UTC+1 |
| **Paris** | `Europe/Paris` | UTC+1/UTC+2 |
| **Tokyo** | `Asia/Tokyo` | UTC+9 |
| **Sydney** | `Australia/Sydney` | UTC+10/UTC+11 |
| **Dubai** | `Asia/Dubai` | UTC+4 |
| **Mumbai** | `Asia/Kolkata` | UTC+5:30 |

---

## 🔧 Configuration

### Cypress Configuration (`cypress.config.js`)

```javascript
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    supportFile: 'cypress/support/e2e.js',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    video: false,
    screenshotOnRunFailure: true,
  },
});
```

---

## 🐛 Troubleshooting

### Issue: Tests fail with "Protocol error"
**Solution**: Ensure you're using a Chromium-based browser. CDP commands are not supported in Firefox or WebKit.

### Issue: Time zone not changing
**Solution**: Verify the time zone ID is valid. Use IANA time zone identifiers (e.g., `America/New_York`, not `EST`).

### Issue: Application not loading
**Solution**: Make sure the local server is running on port 3000 before executing tests.

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements or find bugs, please open an issue or submit a pull request.

### How to Contribute:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 📞 Contact

**Author**: Saran Kumar

For questions or feedback, feel free to reach out or open an issue in the repository.

---

## 🌟 Show Your Support

If you found this project helpful, please consider giving it a ⭐️ on GitHub!

---

## 🔗 Additional Resources

- [Cypress Documentation](https://docs.cypress.io/)
- [Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
- [MDN: Intl API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- [IANA Time Zone Database](https://www.iana.org/time-zones)
- [Cypress Automation API](https://docs.cypress.io/api/cypress-api/automation)

---

## 📈 Roadmap

- [ ] Add support for testing DST transitions
- [ ] Create reusable Cypress custom commands
- [ ] Add TypeScript support
- [ ] Implement visual regression testing
- [ ] Add more complex time zone scenarios
- [ ] Create GitHub Actions workflow for CI/CD

---

## 🙏 Acknowledgments

- Cypress team for the excellent testing framework
- Chrome DevTools Protocol contributors
- The open-source community

---

<p align="center">Made with ❤️ by Saran Kumar</p>