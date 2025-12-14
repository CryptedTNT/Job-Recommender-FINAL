# Career Matcher — Cleaned Project (Performance & Code Cleanup)

This cleaned project includes:
- Optimized app.js with safety checks and useCallback
- InputForm with localStorage autosave/load and improved validation
- Safer mlModel stub prepared for real ML integration
- Component files annotated (Header, About, Disclaimer, Loading, Results, Icon)

Important: Place vendor files inside `vendor/`:
- react.min.js
- react-dom.min.js
- babel.min.js
- tailwind.js
- lucide.css
- (Already Placed)

Removed dependency on unstable CDN links
- Updated all script/link tags to load local vendor files:
vendor/react.min.js
vendor/react-dom.min.js
vendor/babel.min.js
vendor/tailwind.js
vendor/lucide.css
vendor/lucide.woff2
vendor/lucide.woff
vendor/lucide.ttf

Top Recommendation reduced from 5 → 3

How to run locally:
1. Ensure `vendor/` contains the files listed above.
2. Open `index.html` with Live Server 

