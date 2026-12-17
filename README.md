# Hostel Management System

## Project Overview

The **Hostel Management System** is a web-based application developed to simplify and organize hostel administration. It helps manage hostel blocks, floors, rooms, and student information through a simple and user-friendly interface.

The system allows administrators to add, view, and delete records while maintaining relationships between blocks, floors, rooms, and students.

## Features

- **Dashboard:** Displays an overview of the hostel management system.
- **Block Management:** Add, view, and delete hostel blocks.
- **Floor Management:** Manage floors under different blocks.
- **Room Management:** Add and manage rooms under specific blocks and floors.
- **Student Management:** Register students and assign them to rooms.
- **Room Capacity:** Supports a maximum of 7 students per room.
- **Explorer:** Navigate from blocks to floors, rooms, and student details.
- **Delete Confirmation:** Displays confirmation before deleting records.
- **Data Storage:** Uses browser Local Storage to save records.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.

## Technologies Used

- HTML5 – Website structure.
- CSS3 – Styling and responsive design.
- JavaScript – Functionality and data management.
- Local Storage – Stores hostel records in the browser.

## Project Folder Structure

```text
Hostel-Management/
│
├── index.html
├── blocks.html
├── floors.html
├── rooms.html
├── students.html
├── explorer.html
├── login.html
│
├── styles/
│   ├── style.css
│   ├── management.css
│   └── explorer.css
│
├── script/
│   ├── main.js
│   ├── hostel-data.js
│   ├── management.js
│   └── explorer.js
│
├── images/
│   └── hostel-building.jpg
│
├── icons/
│   ├── hostel-logo.jpg
│   ├── block-icon.png
│   ├── room-icon.png
│   └── student-icon.png
│
└── README.md
```

*Note: Update the folder structure if your actual project contains additional or differently named files.*

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.
6. The Hostel Management System will open in your browser.

## Data Management

The application uses browser Local Storage to maintain records.

- Data is saved in the browser.
- Records remain available after refreshing the page.
- All management pages use shared hostel data.
- Deletion restrictions help prevent removing blocks, floors, or rooms that still contain related records.

**Important:** Local Storage is browser-specific. Data is not automatically shared between different devices or browsers.

## Future Enhancements

- Edit existing records.
- Search and filter student information.
- Generate student and room reports.
- Add administrator authentication.
- Integrate a database for permanent centralized storage.

## Author

Shaik Khaja Sadhiya
Developed as a Web Development Project using HTML, CSS, and JavaScript.

---

**Hostel Management System – Smart Stay. Better Management.**