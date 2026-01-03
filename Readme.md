# Timer App

A clean, minimalist countdown timer with a dark theme interface. Set your time, start the countdown, and get notified when time's up.

## Features

- **Simple Time Input**: Set hours, minutes, and seconds using dedicated input fields
- **Visual Timer Display**: Large, easy-to-read countdown display with stylish formatting
- **Pause & Resume**: Pause the timer at any point and resume when ready
- **Reset Functionality**: Reset the timer and return to input screen
- **Keyboard Navigation**: Navigate between input fields using arrow keys
- **Keyboard Shortcuts**: 
  - `Enter` to start the timer
  - `Spacebar` to pause/resume during countdown
- **Input Validation**: Automatically clamps values to valid ranges (hours: 0-12, minutes/seconds: 0-59)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## How to Use

1. **Set Time**: Enter your desired hours, minutes, and seconds in the input fields
2. **Start Timer**: Click the "ok" button or press `Enter`
3. **Pause**: Click "pause" or press `Spacebar` to pause the countdown
4. **Resume**: Click the "Resume" button that appears, or press `Spacebar` again
5. **Reset**: Click "reset" to stop the timer and return to the input screen

## Keyboard Controls

- `Arrow Left/Right`: Navigate between input fields
- `Enter`: Start the timer from input screen
- `Spacebar`: Toggle pause/resume while timer is running

## Installation

No installation required! Simply open `index.html` in any modern web browser.

```bash
# Clone or download the repository
# Open index.html in your browser
```

## Files Structure

- `index.html` - Main HTML structure
- `script.js` - Timer logic and event handlers
- `style.css` - Dark theme styling and responsive layout

## Browser Compatibility

Works on all modern browsers including Chrome, Firefox, Safari, and Edge.

## Technical Details

- Pure vanilla JavaScript (no frameworks required)
- Input clamping prevents invalid time entries
- Interval-based countdown with proper cleanup
- Dynamic resume button generation
- Responsive breakpoints at 768px and 480px

---

Built with vanilla HTML, CSS, and JavaScript.