# Project Topic Recommendation System

A simple, browser-based tool that recommends project topics to students based on their branch, skill level, and interest area. This system helps students find suitable project ideas for their academic coursework without requiring any backend or server.

## Features

- **Branch-based recommendations**: Get project ideas tailored to your engineering discipline
- **Skill-level-based recommendations**: Find projects appropriate for your expertise level (Beginner, Intermediate, Advanced)
- **Interest-based project suggestions**: Discover topics aligned with your personal interests
- **Responsive design**: Works well on both desktop and mobile devices
- **No installation required**: Runs directly in any modern browser

## Tech Stack

- **HTML**: Structure and content
- **CSS**: Styling and responsive design
- **JavaScript**: Logic and interactivity
- **No backend**: Completely client-side application

## How to Run

1. Download or clone this repository to your local machine
2. Navigate to the project folder
3. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari, etc.)

## How it Works

The recommendation system uses a rule-based approach to suggest project topics:

1. **Input Collection**: Users select their branch, skill level, and interest area from dropdown menus
2. **Mapping Lookup**: The system checks a predefined mapping of combinations to project topics
3. **Fallback Logic**: If an exact match isn't found, the system tries:
   - Branch + skill level combinations
   - Interest + skill level combinations
   - Generic topics based on skill level
4. **Display**: Recommended topics are shown in a clean, easy-to-read list format

The mapping contains specific combinations for various branches and interests. For example:
- CSE/IT beginners interested in web development get suggestions like "Student Attendance Management System"
- ECE beginners interested in IoT get hardware simulation projects
- Mechanical beginners interested in management get inventory tracking systems

## Project Structure

```
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # Recommendation logic and DOM interactions
└── README.md           # This documentation file
```

## Customization

To add more project recommendations:
1. Open `script.js`
2. Locate the `recommendationMapping` object
3. Add new entries following the existing structure:
   ```javascript
   'BranchCode': {
       'SkillLevel': {
           'InterestArea': [
               "Project Topic 1",
               "Project Topic 2",
               // ... more topics
           ]
       }
   }
   ```

## Browser Support

This application works in all modern browsers that support ES6 JavaScript features:
- Chrome 50+
- Firefox 50+
- Safari 10+
- Edge 15+

## License

This project is open-source and available under the MIT License.