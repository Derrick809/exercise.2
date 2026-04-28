# Derry Movie Box - Netflix-Style Landing Page

A Netflix-inspired movie landing page built with pure HTML, CSS, and JavaScript. This frontend application displays trending, popular, and top-rated movies using The Movie Database (TMDB) API.

## Features

✨ **Modern Netflix-Style Design**
- Dark theme with Netflix's iconic red accent color (#E50914)
- Smooth animations and transitions
- Responsive layout (mobile, tablet, desktop)

🎬 **Movie Display**
- Trending movies section
- Popular movies section
- Top-rated movies section
- Beautiful movie cards with hover effects
- Horizontal scrollable rows

🎯 **Hero Banner**
- Large featured movie display
- Movie title and description
- Action buttons (Play, More Info)
- Background image with gradient overlay

🔍 **Search Functionality**
- Search movies by title
- Grid display for search results
- Real-time search results

📱 **Modal Details**
- Click any movie to see full details
- Movie poster, title, rating, release date, and description
- Smooth modal animations

📐 **Responsive Design**
- Mobile-first approach
- Optimized for all screen sizes
- Flexible navigation and layout

## Tech Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Styling with Flexbox, Grid, and Animations
- **JavaScript (ES6+)** - DOM manipulation and API integration
- **TMDB API** - Movie data source
- **No frameworks** - Pure vanilla JavaScript (easily convertible to React)

## Project Structure

```
movie-website/
├── index.html              # Main HTML file
├── src/
│   ├── app.js             # JavaScript logic and API integration
│   └── styles.css         # All styling
├── asset/
│   └── Movie-Documentation/  # Project documentation
└── README.md              # This file
```

## Setup & Usage

### Option 1: Direct Browser Access
1. Open `index.html` in your web browser
2. The page will load and fetch movies from TMDB API

### Option 2: Using a Local Server
For better performance and to avoid CORS issues:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server

# Using Live Server in VS Code
# Install "Live Server" extension and right-click index.html > Open with Live Server
```

Then visit: `http://localhost:8000`

## API Configuration

The app uses TMDB API with a public demo key. For production:

1. Get your own API key from [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api)
2. Replace the `API_KEY` in `src/app.js`:
   ```javascript
   const API_KEY = 'YOUR_API_KEY_HERE';
   ```

## Features in Detail

### Navigation Bar
- Logo with app name
- Search bar to find movies
- Quick navigation links
- Sticky navbar that darkens on scroll

### Hero Banner
- Random featured movie from trending
- Movie title and description
- Two action buttons (Play and More Info)
- Beautiful backdrop image with overlay

### Movie Sections
- **Trending Now** - Most trending movies this week
- **Popular** - Currently popular movies
- **Top Rated** - Highest-rated movies

Each section displays movies in a horizontal scrollable row.

### Search Results
- Grid layout for easy browsing
- Shows all results for searched query
- Responsive grid that adapts to screen size

### Movie Details Modal
- Large poster image
- Full movie information
- Rating and release date
- Complete description

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Dark Background | #141414 | Main background |
| Secondary BG | #0f0f0f | Cards and deeper sections |
| Accent Red | #E50914 | Buttons, highlights, branding |
| Primary Text | #ffffff | Main text |
| Secondary Text | #b3b3b3 | Descriptions, metadata |

## Responsive Breakpoints

- **Desktop** (1201px+) - Full layout with all features
- **Tablet** (769px - 1200px) - Adjusted spacing and card sizes
- **Mobile** (480px - 768px) - Stacked layout, smaller cards
- **Small Mobile** (<480px) - Minimal layout, optimized for small screens

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lazy loading for images
- Optimized CSS animations
- Debounced search function
- Efficient DOM manipulation
- Cached movie data

## Future Enhancements

- Convert to React.js with component structure
- Add local favorites/watchlist feature
- User authentication and profiles
- Movie ratings from users
- Streaming provider information
- Trailer video playback
- Advanced filtering options
- Dark/Light theme toggle

## API Rate Limits

TMDB API has rate limits:
- 40 requests per 10 seconds

The current implementation respects these limits.

## Notes

- This is a demonstration project
- All movie data is sourced from TMDB
- The API key provided is for demonstration only
- For production, use your own API key and environment variables
- Images are loaded from TMDB's CDN

## Disclaimer

This project is for educational purposes. All movie data and images are sourced from The Movie Database (TMDB) API. Please respect their terms of service when using the API.

## License

This project is open source and available for educational use.

---

**Enjoy exploring movies! 🎬**
