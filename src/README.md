# ☀️ Weather Application

A simple and responsive weather application that allows users to search for a city and view real-time weather conditions, including temperature, humidity, and sky conditions.

This project demonstrates API integration, asynchronous JavaScript, and dynamic UI updates based on live data.

---

## Features

-  Search weather by city name
-  Display temperature (converted from Kelvin to Fahrenheit)
-  Show humidity levels
-  Display sky conditions (clear, rain, snow, etc.)
-  Dynamic UI updates based on weather conditions
-  Error handling for invalid city input

---

##  Technical Highlights

- Asynchronous JavaScript using `async/await`
- API integration with OpenWeatherMap
- Dynamic DOM manipulation
- Conditional rendering based on weather data
- Input validation and error handling
- Temperature conversion logic (Kelvin → Fahrenheit)

---

##  Tech Stack

- HTML
- CSS
- JavaScript (ES6+)
- OpenWeatherMap API

---

##  How It Works

1. User enters a city name
2. Application sends a request to the OpenWeatherMap API
3. Weather data is retrieved and parsed
4. UI updates dynamically with:
   - Temperature
   - Humidity
   - Weather description
   - Icon and background styling

---

##  Project Structure

project-root/
│
├── index.html
├── styles.css
├── index.js
└── README.md


---

##  API Configuration

This project uses the OpenWeatherMap API.

To run this project securely:

1. Sign up at: https://openweathermap.org/api
2. Get your API key
3. Replace the API key in your JavaScript file:

```javascript
const apiKey = "YOUR_API_KEY_HERE";

## Challenges & Lessons Learned
1. Handling Asynchronous Data

Fetching data from an external API required properly handling asynchronous operations and ensuring the UI updates only after data is received.

Lesson Learned:
Improved understanding of async/await and how to manage API responses effectively.

2. Parsing Nested API Data

The OpenWeather API returns deeply nested objects, requiring careful destructuring to access relevant values.

Lesson Learned:
Gained experience working with complex JSON structures and extracting only necessary data.

3. Dynamic UI Updates

Changing styles and icons based on weather conditions required conditional logic tied to weather codes.

Lesson Learned:
Strengthened ability to connect backend data with frontend presentation logic.

4. Error Handling & User Feedback

Handling invalid city names and failed API requests required clear user feedback and UI fallback behavior.

Lesson Learned:
Improved ability to design user-friendly error handling and validation flows.

Future Improvements
--Add loading indicator during API requests
--Improve error messaging (more user-friendly)
--Support for Celsius/Fahrenheit toggle
--Add search history or saved locations
--Improve UI/UX design and animations


## About Me

I’m a developer focused on building practical, real-world applications that combine clean frontend interfaces with functional backend logic. I enjoy solving problems and continuously improving my skills through hands-on projects.

📫 Contact
GitHub: https://github.com/dmiller72
LinkedIn: https://linkedin.com/in/davidtmiller