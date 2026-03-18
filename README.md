# Restricted Textarea

An interactive textarea component with live character counting, input restrictions, and real-time visual feedback.

This project demonstrates practical frontend engineering skills including DOM manipulation, event handling, UX improvements, and handling real-world edge cases.

---

## 🚀 Live Demo

👉 https://yanamak89.github.io/restricted-textarea/

---

## 📌 Features

### Core Functionality
- Live character counter (updates on each keystroke)
- Maximum character limit (250 characters)
- Input restriction using native HTML `maxlength`
- Visual feedback when limit is reached

### UX Enhancements
- Remaining characters indicator (instead of total count)
- Warning state when approaching the limit
- Red border when limit is reached
- Smooth UI transitions

### Advanced Features
- Auto-resizing textarea (grows with content)
- Paste overflow protection (prevents exceeding limit)
- LocalStorage persistence (input is saved after refresh)
- Accessibility support (ARIA attributes)

---

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)
- DOM Manipulation

---

## 📂 Project Structure
restricted-textarea/
```
├── index.html     # Main HTML structure
├── styles.css     # Styling and layout
├── script.js      # Application logic
└── README.md      # Project documentation
```

---

## ⚙️ How It Works

1. The textarea listens to the `input` event.
2. On each update:
   - Character length is calculated
   - Remaining characters are displayed
   - UI updates dynamically (warning / limit state)
3. When the limit is reached:
   - Input is blocked via `maxlength`
   - Border turns red
4. Paste events are handled to prevent overflow.
5. Input is saved to `localStorage` and restored on reload.

---

## 🧠 Key Concepts Practiced

- DOM selection (`getElementById`)
- Event handling (`input`, `paste`)
- Dynamic UI updates
- Conditional styling with `classList`
- State management without frameworks
- Accessibility using ARIA attributes

---

## 🧪 Edge Cases Handled

- Pasting text longer than allowed limit
- Refreshing the page (data persistence)
- Typing exactly at the limit (250 characters)
- Responsive behavior on different screen sizes

---

## 📚 Project Source

https://roadmap.sh/projects/restricted-textarea

---

## 👩‍💻 Author

Yana Makogon  
Frontend Developer | SDET

---

## ⭐️ Support

If you like this project, give it a ⭐ on GitHub!
