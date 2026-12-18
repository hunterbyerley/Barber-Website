# Vintage Barbershop Website

A responsive barbershop website featuring service information, business details, and an interactive appointment-booking calendar.

This project demonstrates practical front-end development skills using HTML5, CSS3, and JavaScript.

## Project Overview

The Vintage Barbershop Website provides visitors with a simple way to explore services, review business information, and select an appointment date and time.

The project is organized into separate HTML, CSS, and JavaScript files to make the code easier to understand, maintain, and expand.

## Features

### Website
- Responsive website layout.
- Navigation menu for desktop and mobile devices.
- Hero section with promotional content.
- Dynamically generated service cards.
- Business hours and contact information.
- Responsive footer.

### Appointment Calendar
- Dynamic monthly calendar.
- Previous and next month navigation.
- Date selection.
- Weekday and Saturday appointment availability.
- Appointment time selection.
- Customer information form.
- Basic form validation.
- Booking confirmation messages.
- Visual indicators for selected, unavailable, and booked dates.

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Layout, styling, and responsive design |
| JavaScript | Website interactions and calendar functionality |
| DOM Manipulation | Dynamically updating website elements |
| CSS Grid | Page and calendar layouts |
| Flexbox | Navigation, buttons, and content alignment |

## Project Structure

```text
vintage-barbershop/
│
├── index.html
├── README.md
│
├── css/
│   ├── styles.css
│   └── calendar.css
│
├── js/
│   ├── main.js
│   └── calendar.js
│
└── assets/
    └── images/
        ├── hero.jpg
        ├── logo.png
        ├── feature-1.jpg
        ├── feature-2.jpg
        ├── feature-3.jpg
        └── feature-4.jpeg
```

## Getting Started

### Requirements

- Visual Studio Code or another code editor.
- A modern web browser.
- Basic knowledge of HTML, CSS, and JavaScript.

### Installation

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Confirm that the CSS, JavaScript, and image folders are in their correct locations.
4. Open `index.html` in your browser.

For local development, the Visual Studio Code Live Server extension can be used to preview changes.

## File Responsibilities

### index.html

Contains the website structure, navigation, services, appointment interface, and footer.

### css/styles.css

Controls the primary website appearance, including colors, typography, layout, navigation, buttons, and responsive styling.

### css/calendar.css

Controls the appointment calendar, date buttons, time slots, booking form, and calendar-specific responsive styling.

### js/main.js

Controls the primary website interactions, including navigation, mobile menu behavior, service cards, and page updates.

### js/calendar.js

Controls calendar rendering, date selection, month navigation, appointment availability, and booking form behavior.

## Current Limitations

This project currently uses front-end JavaScript to demonstrate appointment selection and booking.

- Appointment information is stored in browser memory.
- Refreshing the page clears appointments created during the session.
- Bookings are not stored in a permanent database.
- There is no administrator dashboard or customer account system.
- Appointment availability is not synchronized between multiple visitors.

These features can be developed in future versions using a backend application and database.

## Future Improvements

Potential improvements include:

- Database integration.
- Permanent appointment storage.
- Customer appointment management.
- Administrator dashboard.
- Barber scheduling and availability.
- Email booking confirmations.
- Server-side form validation.
- Improved security and data protection.
- Search engine optimization.

## Development

This project is designed to grow through regular updates and improvements.

Future changes should be organized into meaningful Git commits so development progress can be tracked.

## Author

**Developer:** [Hunter Byerley]

**GitHub:** [(https://github.com/hunterbyerley)]
