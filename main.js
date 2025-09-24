// Main Three.js Solar System Simulation

// --- Scene, Camera, Renderer, Controls (Setup) ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a); // Darker space blue

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 50, 100);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById('scene-container').appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// --- Lighting Enhancement ---
scene.add(new THREE.AmbientLight(0x404040, 0.5)); // Soft ambient light
const pointLight = new THREE.PointLight(0xffffff, 1.8, 0); // Sun light
scene.add(pointLight);

// --- Starfield Background ---
function createStars() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1, transparent: true });
    const starsVertices = [];
    for (let i = 0; i < 15000; i++) {
        starsVertices.push(
            (Math.random() - 0.5) * 2000,
            (Math.random() - 0.5) * 2000,
            (Math.random() - 0.5) * 2000
        );
    }
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
}
createStars();

// --- Texture Paths ---
const textureLoader = new THREE.TextureLoader();
const textures = {
    Sun: 'textures/sun.jpeg', Mercury: 'textures/mercury.jpeg', Venus: 'textures/venus.jpeg',
    Earth: 'textures/earth.jpeg', Mars: 'textures/mars.jpeg', Jupiter: 'textures/jupiter.jpeg',
    Saturn: 'textures/saturn.jpeg', Uranus: 'textures/uranus.jpeg', Neptune: 'textures/neptune.jpeg'
};

// --- ENHANCEMENT: Planet data expanded with real info ---
const planets = [
    { name: 'Sun', radius: 10, distance: 0, speed: 0, rotationSpeed: 0.005, isSun: true, info: { type: 'G-type Star', diameter: '1.39 million km', day: '~27 Earth days', year: 'N/A', fact: 'The Sun contains 99.8% of the total mass of the entire Solar System.' } },
    { name: 'Mercury', radius: 0.8, distance: 20, speed: 0.04, rotationSpeed: 0.004, info: { type: 'Terrestrial Planet', diameter: '4,880 km', day: '59 Earth days', year: '88 Earth days', fact: 'The smallest planet, not much larger than Earth\'s Moon.' } },
    { name: 'Venus', radius: 1.5, distance: 30, speed: 0.015, rotationSpeed: 0.002, info: { type: 'Terrestrial Planet', diameter: '12,104 km', day: '243 Earth days', year: '225 Earth days', fact: 'Rotates backwards (retrograde) and has the hottest surface of any planet.' } },
    { name: 'Earth', radius: 1.6, distance: 40, speed: 0.01, rotationSpeed: 0.02, info: { type: 'Terrestrial Planet', diameter: '12,742 km', day: '24 hours', year: '365.25 days', fact: 'The only planet in our solar system known to harbor life.' } },
    { name: 'Mars', radius: 1.2, distance: 50, speed: 0.008, rotationSpeed: 0.018, info: { type: 'Terrestrial Planet', diameter: '6,779 km', day: '24.6 hours', year: '687 Earth days', fact: 'Known as the "Red Planet" due to iron oxide (rust) on its surface.' } },
    { name: 'Jupiter', radius: 4.5, distance: 75, speed: 0.002, rotationSpeed: 0.04, info: { type: 'Gas Giant', diameter: '139,820 km', day: '9.9 hours', year: '11.9 Earth years', fact: 'The largest planet; its Great Red Spot is a storm larger than Earth.' } },
    { name: 'Saturn', radius: 3.8, distance: 100, speed: 0.0009, rotationSpeed: 0.038, hasRings: true, info: { type: 'Gas Giant', diameter: '116,460 km', day: '10.7 hours', year: '29.5 Earth years', fact: 'Its rings are made mostly of ice particles, with some rock and dust.' } },
    { name: 'Uranus', radius: 2.5, distance: 125, speed: 0.0004, rotationSpeed: 0.03, info: { type: 'Ice Giant', diameter: '50,724 km', day: '17.2 hours', year: '84 Earth years', fact: 'Tilted on its side, it rotates at a nearly 90-degree angle from its orbit.' } },
    { name: 'Neptune', radius: 2.4, distance: 150, speed: 0.0001, rotationSpeed: 0.032, info: { type: 'Ice Giant', diameter: '49,244 km', day: '16.1 hours', year: '165 Earth years', fact: 'The windiest planet in our solar system, with speeds up to 2,100 km/h.' } }
];

const planetObjects = [];

// --- Create Planets & Orbits ---
planets.forEach(planetData => {
    const geometry = new THREE.SphereGeometry(planetData.radius, 32, 32);
    let material;
    if (planetData.isSun) {
        material = new THREE.MeshBasicMaterial({ map: textureLoader.load(textures[planetData.name]) });
    } else {
        material = new THREE.MeshStandardMaterial({ map: textureLoader.load(textures[planetData.name]) });
    }
    
    const mesh = new THREE.Mesh(geometry, material);
    if (!planetData.isSun) mesh.position.x = planetData.distance;
    scene.add(mesh);

    planetObjects.push({ mesh, data: planetData, angle: Math.random() * Math.PI * 2, originalSpeed: planetData.speed, currentSpeed: planetData.speed });

    if (!planetData.isSun) {
        const orbitGeometry = new THREE.RingGeometry(planetData.distance - 0.1, planetData.distance + 0.1, 128);
        const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0x555555, side: THREE.DoubleSide });
        const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
        orbit.rotation.x = -Math.PI / 2;
        scene.add(orbit);
    }
    
    if (planetData.hasRings) {
        const ringTexture = textureLoader.load('textures/saturn_ring.png');
        const ringGeometry = new THREE.RingGeometry(planetData.radius * 1.5, planetData.radius * 2.2, 64);
        const ringMaterial = new THREE.MeshBasicMaterial({ map: ringTexture, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.rotation.x = -Math.PI / 2;
        mesh.add(ring);
    }
});

// --- UI Controls Population (Speed Sliders) ---
const speedControlsContainer = document.getElementById('speed-controls');
planetObjects.forEach(planet => {
    if (planet.data.isSun) return;
    const controlGroup = document.createElement('div');
    controlGroup.className = 'control-group';
    controlGroup.innerHTML = `
        <label>${planet.data.name}</label>
        <input type="range" min="0" max="3" step="0.01" value="1" title="Adjust ${planet.data.name} speed">
        <span>1.00x</span>
    `;
    const input = controlGroup.querySelector('input');
    const valueDisplay = controlGroup.querySelector('span');
    input.addEventListener('input', (e) => {
        const value = parseFloat(e.target.value);
        planet.currentSpeed = planet.originalSpeed * value;
        valueDisplay.textContent = `${value.toFixed(2)}x`;
    });
    speedControlsContainer.appendChild(controlGroup);
});

// --- UI Button Event Listeners ---
let isPaused = false;
document.getElementById('pause-btn').addEventListener('click', () => {
    isPaused = !isPaused;
    document.getElementById('pause-btn').textContent = isPaused ? '▶' : '⏯';
});

document.getElementById('reset-btn').addEventListener('click', () => {
    document.querySelectorAll('.control-group input').forEach(input => {
        input.value = '1';
        input.dispatchEvent(new Event('input')); // Trigger event to update speed
    });
});

document.getElementById('reset-camera-btn').addEventListener('click', () => resetCamera());

// --- ENHANCEMENT: Hover Info Panel Logic ---
const infoPanel = document.getElementById('info-panel');
const infoName = document.getElementById('info-name');
const infoType = document.getElementById('info-type');
const infoDiameter = document.getElementById('info-diameter');
const infoDay = document.getElementById('info-day');
const infoYear = document.getElementById('info-year');
const infoFact = document.getElementById('info-fact');

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const meshes = planetObjects.map(p => p.mesh);
    const intersects = raycaster.intersectObjects(meshes);
    
    if (intersects.length > 0) {
        const intersected = intersects[0].object;
        const planet = planetObjects.find(p => p.mesh === intersected);
        if (planet) {
            infoName.textContent = planet.data.name;
            infoType.textContent = planet.data.info.type;
            infoDiameter.textContent = planet.data.info.diameter;
            infoDay.textContent = planet.data.info.day;
            infoYear.textContent = planet.data.info.year;
            infoFact.textContent = planet.data.info.fact;
            infoPanel.classList.add('visible');
        }
    } else {
        infoPanel.classList.remove('visible');
    }
}
renderer.domElement.addEventListener('mousemove', onMouseMove);

// --- Camera Animation & Controls ---
let isCameraMoving = false;
let cameraMoveStart = null;
const cameraMoveDuration = 1.5;
const cameraStartPos = new THREE.Vector3();
const cameraEndPos = new THREE.Vector3();
const cameraStartTarget = new THREE.Vector3();
const cameraEndTarget = new THREE.Vector3();

function animateCameraMove(timestamp) {
    if (!cameraMoveStart) cameraMoveStart = timestamp;
    const elapsed = (timestamp - cameraMoveStart) / 1000;
    const t = Math.min(elapsed / cameraMoveDuration, 1);
    const easeT = t * t * (3 - 2 * t); // Smoothstep easing

    camera.position.lerpVectors(cameraStartPos, cameraEndPos, easeT);
    controls.target.lerpVectors(cameraStartTarget, cameraEndTarget, easeT);
    controls.update();

    if (t < 1) {
        requestAnimationFrame(animateCameraMove);
    } else {
        isCameraMoving = false;
        cameraMoveStart = null;
    }
}

function resetCamera() {
    isCameraMoving = true;
    cameraMoveStart = null;
    cameraStartPos.copy(camera.position);
    cameraStartTarget.copy(controls.target);
    cameraEndPos.set(0, 50, 100);
    cameraEndTarget.set(0, 0, 0);
    requestAnimationFrame(animateCameraMove);
}

renderer.domElement.addEventListener('click', (event) => {
    if (isCameraMoving) return;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planetObjects.map(p => p.mesh));
    if (intersects.length > 0) {
        const planet = planetObjects.find(p => p.mesh === intersects[0].object);
        if (planet) {
            isCameraMoving = true;
            cameraMoveStart = null;
            cameraStartPos.copy(camera.position);
            cameraStartTarget.copy(controls.target);
            const direction = new THREE.Vector3().subVectors(camera.position, planet.mesh.position).normalize();
            const distance = planet.data.radius * 5;
            cameraEndTarget.copy(planet.mesh.position);
            cameraEndPos.copy(planet.mesh.position).add(direction.multiplyScalar(distance));
            requestAnimationFrame(animateCameraMove);
        }
    }
});

// --- Animation Loop ---
const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();

    if (!isPaused) {
        planetObjects.forEach(planet => {
            planet.mesh.rotation.y += planet.data.rotationSpeed * delta * 5;
            if (!planet.data.isSun) {
                planet.angle += planet.currentSpeed * delta * 20; // Increased simulation speed
                planet.mesh.position.x = planet.data.distance * Math.cos(planet.angle);
                planet.mesh.position.z = planet.data.distance * Math.sin(planet.angle);
            }
        });
    }

    if (!isCameraMoving) {
        controls.update();
    }
    renderer.render(scene, camera);
}

// --- Resize Handler ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start animation
animate();