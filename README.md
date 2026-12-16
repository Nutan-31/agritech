# AgriTech Platform

A comprehensive digital platform empowering farmers through AI-driven advisory systems, real-time market intelligence, and sustainable farming practices.

## 📁 Project Structure

```
agritech/
│
├── index.html              # Main HTML file
│
├── css/
│   ├── styles.css         # Custom styles (hero backgrounds, form elements, ticker)
│   └── animations.css     # Animation definitions (reveal, pulse, ticker)
│
└── js/
    ├── tailwind-config.js # Tailwind CSS custom configuration
    ├── translations.js    # Multi-language support (English, Kannada, Hindi)
    ├── agriData.js        # Agricultural data (soil types, crops, recommendations)
    └── main.js            # Main application logic (UI interactions, form handling)
```

## 🚀 Features

- **Multi-Language Support**: English, Kannada (ಕನ್ನಡ), Hindi (हिंदी)
- **AI Soil Scanner**: Mock soil analysis from uploaded images
- **Advisory System**: Personalized crop recommendations based on soil type
- **Live Market Dashboard**: Real-time commodity prices and weather data
- **Voice Assistant**: Interactive voice command interface
- **Community Forum**: Farmer-to-farmer knowledge sharing

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework
- **Vanilla JavaScript** - No framework dependencies
- **Font Awesome** - Icon library
- **Google Fonts** - Inter, Playfair Display, Noto Sans (regional)

## 📦 Getting Started

1. **Clone or download** this project to your local machine
2. **Open** `index.html` in a modern web browser
3. **Select** your preferred language and login or continue as guest

No build process or server required - just open and run!

## 🎨 Customization

### Colors
Edit `js/tailwind-config.js` to modify the color scheme:
```javascript
colors: {
    'agri-main': '#105642',
    'agri-accent': '#2F9E44',
    // ... add more
}
```

### Translations
Add new languages in `js/translations.js`:
```javascript
const translations = {
    en: { ... },
    kn: { ... },
    hi: { ... },
    // Add your language here
};
```

### Agricultural Data
Modify crop recommendations in `js/agriData.js`:
```javascript
const agriData = {
    soilType: {
        crops: [...],
        recommendations: { ... }
    }
};
```

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📄 License

This project is open source and available for educational purposes.

## 👥 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

---

**Built with ❤️ for farmers worldwide**
