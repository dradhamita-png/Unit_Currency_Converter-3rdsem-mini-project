# ⚡ ConvertX – Smart Unit & Currency Converter

**ConvertX** is a modern, user-friendly web application developed to make unit and currency conversions simple, fast, and convenient. It provides multiple conversion categories, live currency exchange rates, voice-based conversion, multilingual support, conversion history, and favorite conversions in one platform.

The project also includes useful everyday calculators and Progressive Web App (PWA) functionality.

---

## 🌟 Features

### 1. Unit Converter
- Convert different types of measurements.
- Supports multiple categories:
  - Length
  - Weight
  - Temperature
  - Area
  - Volume
  - Speed
  - Time
  - Digital Data
- Instant conversion results.
- Swap conversion units easily.

### 2. Currency Converter
- Convert between different international currencies.
- Live exchange rates using external currency APIs.
- Refresh exchange rates.
- Supports currencies such as INR, USD, EUR, GBP, JPY, AUD, and CAD.

### 3. Voice-Based Conversion
- Voice input for unit and currency conversions.
- Speak conversion commands instead of typing.
- Voice recognition and speech support through browser capabilities.

### 4. Multilingual Support
- Language selection for a multilingual experience.
- Supports:
  - English
  - Assamese
  - Hindi
  - Bengali
  - Nepali
  - Malayalam
  - Punjabi
  - Bhojpuri
  - Marathi
  - Gujarati

### 5. Conversion History
- Automatically save conversion records.
- View previously performed conversions.
- Clear conversion history.
- Export history as CSV.
- Print conversion records.

### 6. Favorites
- Save frequently used conversions.
- View saved favorite conversions.
- Reuse saved conversions.
- Delete individual favorites or clear favorites.

### 7. Everyday Calculators

ConvertX also provides four useful calculators:

- EMI Calculator
- BMI Calculator
- Age Calculator
- Discount Calculator

### 8. Additional Features
- Light and Dark Mode.
- Responsive user interface.
- Smooth animations and transitions.
- Copy conversion results.
- Progressive Web App (PWA) support.
- Installable application experience.
- Offline support for basic conversions.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive functionality and calculations |
| PHP | Server-side development |
| MySQL | Database management |
| XAMPP | Local development server |
| phpMyAdmin | Database management |
| Exchange Rate API | Live currency exchange rates |
| Web Speech API | Voice recognition and speech |
| Service Workers | Offline and PWA functionality |

---

## 📂 Project Structure

```text
ConvertX/
│
├── index.php
├── converter.php
├── calculators.php
├── history.php
├── favorites.php
├── about.php
├── config.php
│
├── save_history.php
├── get_history.php
├── clear_history.php
│
├── save_favorite.php
├── get_favorite.php
├── delete_favorite.php
├── clear_favorite.php
│
├── css/
│   └── style.css
│
## 📂 Project Structure

```text
ConvertX/
│
├── js/
│   ├── home.js
│   ├── converter.js
│   ├── calculators.js
│   ├── favorites.js
│   ├── history.js
│   ├── theme.js
│   ├── voice.js
│   ├── i18n.js
│   ├── motion.js
│   └── pwa.js
│
├── database/
│   └── database.sql
│
├── icons/
│
├── manifest.webmanifest
├── sw.js
└── .htaccess
```

---

## ⚙️ Installation & Setup

Follow these steps to install and run ConvertX on your local computer.

### Step 1: Install XAMPP

- Download and install [XAMPP](https://www.apachefriends.org/).
- Open the XAMPP Control Panel.
- Start **Apache** and **MySQL** services.

### Step 2: Copy the Project

Extract the ConvertX project folder and place it inside the XAMPP `htdocs` directory.

```text
C:\xampp\htdocs\
```

### Step 3: Create the Database

1. Open [phpMyAdmin](http://localhost/phpmyadmin/).
2. Create a database named `convertx_db`, or import the provided SQL file.
3. Import `database/database.sql` into the database.

### Step 4: Configure Database Connection

Open `config.php` and configure the database connection details according to your local MySQL setup.

```php
$host = "127.0.0.1";
$user = "root";
$password = "";
$database = "convertx_db";
$port = 3307;
```

**Note:** Change the MySQL port if your local server uses a different port.

### Step 5: Run the Application

Open your preferred web browser and visit:

```text
http://localhost/ConvertX/index.php
```

ConvertX is now ready to use!

---

## 🗄️ Database Structure

ConvertX uses **MySQL** to manage and store conversion-related information.

### 1. Conversion History (`conversion_history`)

Stores previously performed conversion records.

- Conversion type
- Source unit or currency
- Target unit or currency
- Input value
- Converted result
- Date and time

### 2. Favorites (`favorites`)

Stores frequently used or saved conversions.

- Conversion type
- Source unit or currency
- Target unit or currency
- Saved conversion details
- Date and time

---

## 🔐 System Requirements

The following software and technologies are required to run ConvertX:

| Requirement | Description |
|---|---|
| Operating System | Windows, Linux or macOS |
| PHP | Server-side scripting |
| MySQL | Database management |
| Apache | Local web server |
| XAMPP | Local development environment |
| phpMyAdmin | Database administration |
| Web Browser | Google Chrome, Microsoft Edge or other modern browsers |
| Internet Connection | Required for live currency exchange rates |

**Additional Notes:**
- Voice recognition depends on browser compatibility and microphone permissions.
- Voice features require a secure context, such as HTTPS or localhost.
- Live currency exchange rates require an active internet connection.
- Basic unit conversions may work offline depending on service worker caching.

---

## 🎯 Project Objective

The main objective of **ConvertX – Smart Unit & Currency Converter** is to develop a single, convenient platform that simplifies everyday unit conversions, currency conversions, and calculations.

The application combines multiple conversion tools with voice interaction, multilingual accessibility, conversion history, favorites, and everyday calculators.

It also provides practical experience in frontend development, backend programming, database management, API integration, and modern web application development.

---

## 🚀 Future Scope

ConvertX has the potential for further development and improvement through the following enhancements:

- **More Currency Support:** Integrate additional international currencies and improve exchange rate updates.
- **Language Expansion:** Introduce more regional and international languages.
- **Advanced Voice Recognition:** Improve voice input and speech support for regional languages.
- **User Authentication:** Introduce secure registration, login, and personalized user accounts.
- **Enhanced Offline Support:** Improve offline accessibility and data availability.
- **Additional Calculators:** Include more scientific, mathematical, and financial calculators.
- **Improved Accessibility:** Enhance usability and accessibility for different categories of users.

---

## 👩‍💻 Development Team

**Project Name:** ConvertX – Smart Unit & Currency Converter

**Project Type:** Academic Mini Project

**Project Domain:** Web Development

**Technologies Used:** HTML5, CSS3, JavaScript, PHP and MySQL

### Team Members

| Sl. No. | Name |
|:---:|---|
| 01 | Radhamita Debnath |
| 02 | Saloni Gupta |
| 03 | Shamiksha Gupta |
| 04 | Intoli Awomi |

---

## 🤝 Acknowledgement

We would like to express our sincere gratitude to our faculty members, mentors, and everyone who supported and guided us throughout the development of this project.

Working on ConvertX provided us with valuable practical experience in web development, programming, database management, API integration, problem-solving, and teamwork.

We are grateful for the opportunity to apply our theoretical knowledge to develop a practical web-based application.

---

## ⭐ Conclusion

**ConvertX – Smart Unit & Currency Converter** is designed to simplify everyday conversions and calculations through a single, user-friendly web application.

By combining unit conversion, currency conversion, voice interaction, multilingual support, conversion history, favorites, and useful calculators, the application aims to provide an efficient and accessible digital experience.

The development of this project helped us understand the practical implementation of web technologies and strengthened our technical and collaborative skills.

---

### 💙 Thank You!

Thank you for visiting our repository. We hope you find ConvertX useful and interesting!

If you find this project helpful, feel free to explore the repository.
