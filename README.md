# 📚 Flashcard Quiz App

A modern, responsive flashcard application for studying and memorization. Create, edit, and study with custom flashcards in a clean and intuitive interface.

## ✨ Features

- **Create Custom Flashcards**: Add your own questions and answers
- **Edit & Delete**: Modify existing flashcards or remove them
- **Navigation**: Easy navigation between cards with Previous/Next buttons
- **Show/Hide Answers**: Toggle between question and answer views
- **Keyboard Support**: Navigate using arrow keys, space, and enter
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Local Storage**: Your flashcards are saved locally in your browser
- **Clean UI**: Modern, gradient design with smooth animations

## 🚀 Getting Started

1. **Open the App**: Simply open `index.html` in your web browser
2. **Create Your First Card**: Click "Create First Card" or "Add New Card"
3. **Start Studying**: Navigate through your cards and test your knowledge!

## 🎮 How to Use

### Creating Flashcards
- Click the "Add New Card" button
- Enter your question and answer
- Click "Save Card" to add it to your collection

### Studying
- Use the "Show Answer" button to reveal the answer
- Navigate between cards using "Previous" and "Next" buttons
- Click directly on the flashcard to flip between question and answer

### Managing Cards
- Click the ✏️ icon to edit a flashcard
- Click the 🗑️ icon to delete a flashcard
- Use the counter to see your current position (e.g., "1 / 5")

## ⌨️ Keyboard Shortcuts

- **Arrow Left/Right**: Navigate between cards
- **Space/Enter**: Show/Hide answer
- **Escape**: Hide answer
- **Ctrl+Enter**: Save card (when editing)
- **F1 or Shift+?**: Show help

## 🛠️ Technical Details

### Files Structure
```
flashcard-quiz-app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md          # This documentation
```

### Technologies Used
- **HTML5**: Semantic structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **Vanilla JavaScript**: Core functionality without external dependencies
- **Local Storage API**: Data persistence

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🎨 Customization

### Colors
The app uses a beautiful gradient color scheme. You can customize colors in `styles.css`:
- Primary gradient: `#667eea` to `#764ba2`
- Background colors are defined in the CSS custom properties

### Styling
- Modify `styles.css` to change the appearance
- The design is fully responsive with mobile-first approach
- Uses CSS Grid and Flexbox for layouts

### Functionality
- Add new features by extending the `FlashcardApp` class in `script.js`
- The code is well-commented and modular for easy modification

## 💾 Data Management

### Local Storage
- Flashcards are automatically saved to your browser's local storage
- Data persists between sessions
- No account or internet connection required

### Export/Import (Future Feature)
The code includes methods for importing and exporting flashcards:
```javascript
// Export flashcards
window.flashcardApp.exportFlashcards();

// Import flashcards
window.flashcardApp.importFlashcards(jsonData);
```

## 🐛 Troubleshooting

### Common Issues

**Flashcards not saving:**
- Ensure your browser allows local storage
- Check if you're in private/incognito mode
- Clear browser cache and try again

**Layout issues:**
- Make sure you have a modern browser
- Disable browser extensions that might interfere
- Check browser zoom level (100% recommended)

**Performance:**
- The app can handle hundreds of flashcards efficiently
- If you notice slowdown, try refreshing the browser

## 🚀 Future Enhancements

Potential features that could be added:
- [ ] Import/Export functionality with file picker
- [ ] Categories and tags for flashcards
- [ ] Spaced repetition algorithm
- [ ] Statistics and progress tracking
- [ ] Dark mode theme
- [ ] Audio support for pronunciation
- [ ] Collaborative study sets
- [ ] Cloud sync

## 🤝 Contributing

This is a standalone project, but you can enhance it by:
1. Adding new features
2. Improving the UI/UX
3. Optimizing performance
4. Adding accessibility features

## 📄 License

This project is open source and available under the MIT License.

## 🎯 Perfect For

- **Students**: Study for exams, learn vocabulary, memorize formulas
- **Language Learners**: Practice vocabulary and phrases
- **Professionals**: Memorize industry terms, certifications, procedures
- **Anyone**: General knowledge, trivia, personal learning goals

---

**Happy Studying! 📚✨**

*Made with ❤️ for better learning experiences*