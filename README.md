1. src/services/api.js

Purpose: Central place to handle all API requests.

Why we created it:

Keeps your API logic separate from your UI.

Makes it easy to reuse API calls across multiple components.

Example: If tomorrow you change from TMDb to OMDb, you just update this file—your components don’t need to change.

What it does:

Defines functions like searchMovies(query) and getMovieDetails(id) that fetch data from the TMDb API.

Returns clean data that components can use directly.

2. src/components/

This folder contains reusable UI elements.

Files we suggested:

SearchBar.jsx → Input field for typing movie queries.

Why? Keeps the search input separate so you can style or reuse it easily.

MovieCard.jsx → Shows a movie poster, title, rating, etc.

Why? Makes each movie result consistent and reusable.

Navbar.jsx → Optional top navigation for branding or links.

Why? Keeps the header separate from page content, easy to manage globally.

Key idea: Components = building blocks. Each block does one thing and can be reused.

3. src/pages/

This folder contains entire screens/pages of your app.

Files we suggested:

Home.jsx → Search input + list of movies.

MovieDetails.jsx → Detailed view for a selected movie.

Why separate from components:

Pages are full views, often composed of multiple components.

Helps keep routes organized when using React Router.

4. App.jsx

The root component that sets up routing.

Why? React Router needs a top-level component to define which pages show for which paths.

5. main.jsx

Entry point of the app.

Why? Tells React where in the HTML to render the app (<div id="root">) and wraps everything in <React.StrictMode>.

6. index.css

Global styles for your app.

Why? Keeps your CSS centralized and separate from component logic.

Summary Concept

Services → Handle external data (API).

Components → Small reusable UI pieces.

Pages → Full views/screens built from components.

App.jsx / main.jsx → Set up routing and bootstraps the app.

CSS → Styling for the whole app.