# 3D Virtual Apartment Tour (Three.js)

An interactive 3D architectural visualization and virtual tour of a modern studio apartment set in Funchal, Madeira Island, built using **Three.js**.

<img width="1615" height="794" alt="image" src="https://github.com/user-attachments/assets/6c591371-7e45-49dc-8808-c96ff1b8e367" />

## Overview

Developed as a Computer Graphics project at the University of Trás-os-Montes and Alto Douro (UTAD), this web application allows users to explore a fully furnished, interactive 3D apartment scene directly in the browser. 

The project combines custom-built complex 3D objects modeled from Three.js primitives (such as the sofa, bed, refrigerator, and furniture) with imported GLTF 3D assets, custom textures, dynamic lighting, and interactive animations.

## Demo Videos

### Virtual Tour Timelapse



https://github.com/user-attachments/assets/01d2e149-8f8f-47ff-8169-3c8785de4e35



### Sun Path Rotation Timelapse



https://github.com/user-attachments/assets/0841e873-e317-4b8c-81ef-0cfdc91bf70d



## Key Features

* **Dual Camera System:** Switch seamlessly between a **Perspective Camera** (for first-person exploration) and an **Orthographic Camera** (for an architectural top-down floor plan view).
* **Multi-Source Dynamic Lighting:** Toggleable lighting setup featuring `AmbientLight`, dual `PointLight` (configured for soft shadow falloff), `SpotLight`, and a `DirectionalLight` simulating the Sun path rotation/curve (of a given day near Summer for the latitude of around 32-33° N), with an emissive city skybox.
* **Interactive Animations & Time-Lapse:** 
  * Clickable objects with repeatable animations.
  * Interactive TV screen playing video and audio inside the 3D scene.
  * Automated Sun movement time-lapse simulating daylight changes throughout the day by pressing the key no. 7 on keyboard.
  * Automated guided virtual tour mode by pressing the key no. 8 on keyboard.
* **Keyboard & Mouse Navigation:** Full camera rotation, movement controls (`WASD`), and raycasting mouse interactions.

## Screenshots


| Perspective View | Nighttime after daylight time-lapse simulation |
| :---: | :---: |
| <img width="100%" alt="Perspective View" src="https://github.com/user-attachments/assets/b1f786d4-e823-47ea-a389-f2ac3c91c753" /> | <img width="100%" alt="Nighttime after daylight time-lapse simulation" src="https://github.com/user-attachments/assets/7f7f64ab-63b6-403c-b979-0fcad5559858" /> |


## Tech Stack

* **3D Engine:** Three.js
* **Asset Loading:** `GLTFLoader`
* **Frontend:** JavaScript (`appThree.js`), HTML5 (`threejs.html`), CSS

## How to Run Locally

Because the scene loads external 3D models (`.gltf`/`.glb`) and textures, it must be served via a local HTTP server to avoid browser CORS restrictions:

1. Clone the repository.
2. Open the project folder in **VS Code** and launch `threejs.html` using the **Live Server** extension (or run `npx serve` in the terminal).

## Credits

* **Rodrigo Pinheiro** — Scene architecture, lighting & shadow system, camera controls, mouse/keyboard interactions, animations, and custom primitive modeling (living room, furniture, bedroom, appliances).
* **Vitor Roque** — Kitchen modeling and scene integration.
