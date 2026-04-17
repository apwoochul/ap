
# Project Blueprint

## Overview

This document outlines the design, features, and implementation plan for this web application.

## Current State

The application is a simple "Hello, world!" page with a theme switcher for dark and light modes. It has a basic HTML structure, a CSS file for styling, and a JavaScript file for client-side logic.

## Plan for Dark/Light Mode

I have implemented a dark and light mode feature with the following steps:

1.  **HTML:** Added a toggle switch to `index.html` to allow users to switch between themes.
2.  **CSS:**
    *   Used CSS variables to define color palettes for both light and dark modes.
    *   Created a `data-theme` attribute on the `<html>` element to control the active theme.
3.  **JavaScript:**
    *   Implemented a function to toggle the `data-theme` attribute.
    *   Used `localStorage` to save the user's preferred theme, so it persists across sessions.
    *   Checked for the user's system preference using `prefers-color-scheme` as a default.

## Plan for Partnership Inquiry Form

I will add a partnership inquiry form using Formspree:

1.  **HTML:** Add a form to `index.html` with fields for name, email, and message. The form will submit to the provided Formspree URL.
2.  **CSS:** Add styles for the form to ensure it is readable and fits the overall design of the page in both light and dark modes.
