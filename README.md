# Student Dashboard

A modern, responsive student management dashboard built with HTML, CSS, JavaScript, and Bootstrap 5.

## 📋 Overview

Student Dashboard is a web application that displays student information in an interactive and user-friendly interface. It demonstrates various JavaScript concepts including Fetch API, DOM manipulation, local storage, session storage, cookies, and more.

## ✨ Features

- **Student Cards**: Display student information in beautiful, interactive cards
- **Search Functionality**: Real-time search through students by name, email, course, or university
- **Dark/Light Theme**: Toggle between dark and light themes with preference saved in localStorage
- **Stats Dashboard**: View statistics including total students, displayed students, last search time, and visit status
- **Student Details Modal**: Click on any student card to view detailed information
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **First Visit Tracking**: Tracks if it's your first visit using cookies
- **Window Size Display**: Shows current window dimensions
- **Smooth Animations**: Card hover effects and fade-in animations

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styling with animations
- **JavaScript (ES6+)**: Modern JavaScript features
  - Async/Await
  - Fetch API
  - DOM Manipulation
  - Event Listeners
  - LocalStorage
  - SessionStorage
  - Cookies
- **Bootstrap 5.3**: UI framework
- **Bootstrap Icons**: Icon library

## 📁 File Structure

```
Student Dashboard/
│
├── index.html          # Main HTML structure
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
├── MOCK_DATA.json      # Student data (required)
└── README.md           # Documentation
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended)

### Installation

1. Clone or download this repository
2. Ensure you have `MOCK_DATA.json` file in the same directory
3. Open `index.html` in a web browser

### Using a Local Server (Recommended)

Since the application uses Fetch API, it's recommended to run it on a local server:

**Option 1: Using Python**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 2: Using Node.js (http-server)**
```bash
npm install -g http-server
http-server -p 8000
```

**Option 3: Using VS Code Live Server Extension**
- Install "Live Server" extension in VS Code
- Right-click on `index.html` and select "Open with Live Server"

Then open your browser and navigate to `http://localhost:8000`

## 💾 Data Format

The application expects a `MOCK_DATA.json` file with the following structure:

```json
[
  {
    "id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "gender": "Male",
    "university": "MIT",
    "about": "Computer Science",
    "graduation_year": 2026
  }
]
```

## 🎯 Key Concepts Demonstrated

### JavaScript Concepts:
- **Variables & Data Types**: String, Number, Boolean, Array, Object
- **Async/Await**: Asynchronous data fetching
- **Fetch API**: HTTP requests to load JSON data
- **DOM Manipulation**: Dynamic content creation and updates
- **Event Listeners**: Mouse events (click, mousedown, mouseup, keyup)
- **LocalStorage**: Theme preference persistence
- **SessionStorage**: Search history tracking
- **Cookies**: First visit tracking
- **Array Methods**: map(), filter(), forEach()
- **Template Literals**: Dynamic HTML generation
- **Arrow Functions**: Modern function syntax

### Web Technologies:
- **Responsive Design**: Mobile-first approach
- **CSS Animations**: Keyframe animations and transitions
- **Bootstrap Components**: Cards, Modal, Navbar, Buttons
- **Sticky Positioning**: Fixed search bar on scroll

## 🔍 Features in Detail

### Search
- Type in the search box to filter students in real-time
- Searches across name, email, course, and university fields
- Clear button to reset search

### Theme Toggle
- Click the moon/sun icon to switch themes
- Your preference is saved and persists across sessions

### Student Cards
- Hover over cards for a 3D lift effect
- Click any card to view detailed information in a modal
- Mouse down/up effects for better interactivity

### Statistics
- **Total Students**: Shows total number of students loaded
- **Displayed**: Shows number of students after filtering
- **Last Search**: Displays time of last search
- **Visit Status**: Shows if you're a first-time or returning visitor

## 🎨 Customization

### Changing Colors
Edit `styles.css` to modify:
- `.stats-card`: Gradient colors for stats cards
- `.dark-theme`: Dark mode colors
- Card hover effects

### Modifying Layout
Bootstrap grid classes in `index.html`:
- `col-lg-4`: Large screens (3 cards per row)
- `col-md-6`: Medium screens (2 cards per row)
- Automatic stacking on mobile

## 🐛 Troubleshooting

**Issue**: Students not loading
- **Solution**: Make sure `MOCK_DATA.json` exists in the same directory
- **Solution**: Use a local web server (CORS policy)

**Issue**: Theme not saving
- **Solution**: Check if browser allows localStorage
- **Solution**: Clear browser cache and try again

**Issue**: Search not working
- **Solution**: Check browser console for errors
- **Solution**: Ensure data is loaded successfully

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a practice project to demonstrate modern web development concepts.

## 🙏 Acknowledgments

- Bootstrap for the UI framework
- Bootstrap Icons for the icon library
- Mock data for demonstration purposes

---

**Last Updated**: February 2026
