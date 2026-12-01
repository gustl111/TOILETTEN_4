let scene, camera, renderer, model;
const hotspots = []; // Array für Hotspots
const hotspotData = [
    { position: new THREE.Vector3(0, 1, 0), title: 'Hotspot 1', description: 'Beschreibung 1' },
    // Weitere Hotspots hier hinzufügen
];

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('viewer').appendChild(renderer.domElement);

    // Licht hinzufügen
    const light = new THREE.AmbientLight(0xffffff, 1);
    scene.add(light);

    // Modell laden
    const loader = new THREE.GLTFLoader();
    loader.load('model.glb', (gltf) => {
        model = gltf.scene;
        scene.add(model);
        createHotspots(); // Hotspots erstellen
    });

    camera.position.z = 5;
    window.addEventListener('resize', onWindowResize, false);
    document.addEventListener('click', onDocumentClick, false); // Event zum Klicken
    animate();
}

function createHotspots() {
    hotspotData.forEach(data => {
        const hotspot = document.createElement('div');
        hotspot.className = 'hotspot';
        hotspot.title = data.title;
        hotspot.style.position = 'absolute';
        hotspots.push({ element: hotspot, position: data.position });
        document.body.appendChild(hotspot);
    });
}

function updateHotspots() {
    hotspots.forEach(hotspot => {
        const vector = hotspot.position.clone();
        vector.project(camera);
        const x = (vector.x *  .5 + .5) * window.innerWidth;
        const y = -(vector.y * .5 + .5) * window.innerHeight;

        hotspot.element.style.left = `${x}px`;
        hotspot.element.style.top = `${y}px`;
    });
}

function onDocumentClick(event) {
    const mouse = new THREE.Vector2();
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, camera);
    
    const intersects = raycaster.intersectObjects(scene.children, true);
    if (intersects.length > 0) {
        const clickedHotspot = intersects.filter(h => hotspots.find(hs => hs.position.equals(h.point)));
        if (clickedHotspot.length > 0) {
            alert(clickedHotspot[0].title); // Beispiel für die Anzeige einer Nachricht
        }
    }
}

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
    updateHotspots(); // Hotspots aktualisieren
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

init();
