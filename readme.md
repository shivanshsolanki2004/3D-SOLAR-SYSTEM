# Interactive 3D Solar System Simulation

An interactive 3D solar system simulation built with **Three.js**. Explore our solar system with high-quality planetary textures, realistic orbits, and dynamic rotations. Hover over celestial bodies to display real-time facts in a clean, modern interface.

The simulation is fully interactive, with controls for camera movement, animation speed, and pausing.



---

## Features

-   **Interactive 3D Scene**: Full 3D camera control (zoom, pan, rotate) to view the solar system from any angle.
-   **Real Planet Data**: Hover over any planet or the Sun to view real-world information like its type, diameter, and orbital period in a sleek info panel.
-   **Dynamic UI Controls**: A modern control panel allows you to:
    -   Individually adjust the orbital speed of each planet using sliders.
    -   Pause and resume the entire simulation.
    -   Reset all speeds to their default values.
    -   Reset the camera to the default view with a single click.
-   **High-Quality Textures**: Features distinct, high-resolution textures for all 8 planets, the Sun, and Saturn's iconic rings.
-   **Click to Focus**: Simply click on any planet to have the camera smoothly animate and focus on it.
-   **Immersive Environment**: A procedurally generated starfield creates a beautiful and immersive deep-space background.
-   **Responsive Design**: The simulation fluidly adapts to any screen size, making it accessible on both desktop and mobile devices.

---

## 📁 Folder Structure

The project is organized with a simple and clean file structure.

```
3D-SOLAR-SYSTEM/
├── textures/
│   ├── earth.jpeg
│   ├── jupiter.jpeg
│   ├── mars.jpeg
│   ├── mercury.jpeg
│   ├── neptune.jpeg
│   ├── saturn_ring.png
│   ├── saturn.jpeg
│   ├── sun.jpeg
│   ├── uranus.jpeg
│   └── venus.jpeg
├── index.html
├── main.js
├── style.css
└── README.md
```

---

## How to Run Locally

To run this project on your local machine, follow these simple steps:

1.  **Download the Project**
    -   Clone the repository or download the ZIP file containing `index.html`, `main.js`, `style.css`, and the `textures` folder.

2.  **Open in Browser**
    -   Ensure all files and the `textures` folder are in the same directory.
    -   Open the `index.html` file in a modern web browser (like Chrome, Firefox, or Edge).

> **Note:** For the best experience and to avoid potential browser security issues with loading local textures (CORS policy), it's recommended to serve the files using a local web server. A simple way to do this is with the **Live Server** extension in Visual Studio Code.

---

## Controls

-   **Rotate View**: Left-click and drag your mouse.
-   **Zoom In/Out**: Use the mouse scroll wheel.
-   **Pan View**: Right-click and drag your mouse.
-   **Focus on Planet**: Left-click on any celestial body.

---

## Technologies Used

-   **HTML5**
-   **CSS3**
-   **JavaScript (ES6+)**
-   **[Three.js](https://threejs.org/)**: A powerful 3D graphics library for creating and displaying animated 3D computer graphics in a web browser.