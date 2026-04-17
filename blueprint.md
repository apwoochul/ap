
# Project Blueprint

## Overview

This document outlines the design, features, and implementation plan for this web application.

## Current State

The application is a simple "Hello, world!" page with a button. It has a basic HTML structure, a CSS file for styling, and a JavaScript file for client-side logic.

## Plan for Dark/Light Mode

I will implement a dark and light mode feature with the following steps:

1.  **HTML:** Add a toggle switch to `index.html` to allow users to switch between themes.
2.  **CSS:**
    *   Use CSS variables to define color palettes for both light and dark modes.
    *   Create a `data-theme` attribute on the `<html>` element to control the active theme.
3.  **JavaScript:**
    *   Implement a function to toggle the `data-theme` attribute.
    *   Use `localStorage` to save the user's preferred theme, so it persists across sessions.
    *   Check for the user's system preference using `prefers-color-scheme` as a default.

