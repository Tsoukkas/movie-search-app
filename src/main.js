import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/* main.jsx (or index.js) Explanation

Imports React and ReactDOM

import React from 'react';
import ReactDOM from 'react-dom/client';


React is required because you’re using JSX syntax (<App />).

ReactDOM is the package that connects your React components to the actual DOM (the web page).

Imports App and CSS

import App from './App';
import './index.css';


App is your root React component, the top-level component that contains everything else in your app (like routing, Home page, etc.).

index.css contains global styles that apply across the entire application.

Creates a React Root

ReactDOM.createRoot(document.getElementById('root'))


This line finds the <div id="root"></div> element inside your index.html file.

It tells React where to “mount” your app — that’s where all your React components will be rendered dynamically inside the webpage.

Renders the App

.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


.render() actually displays your React app on the screen.

<App /> is your main component, and all other components (Home, MovieDetails, etc.) are nested inside it.

<React.StrictMode> is a special wrapper that helps you catch potential issues in development — it doesn’t affect production.

✅ In short:
This file is the starting point of your application.
It initializes React, attaches it to the root div in your HTML, loads global styles, and renders your App component — which then controls the rest of your movie search app. */