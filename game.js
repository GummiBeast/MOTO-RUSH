
import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x82d5fa);
// ☁️ WOLKEN AM HIMMEL

const clouds = [];

const cloudMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 1
});

for (let i = 0; i < 18; i++) {
    const cloud = new THREE.Group();

    for (let j = 0; j < 4; j++) {
        const part = new THREE.Mesh(
            new THREE.SphereGeometry(1.5, 10, 8),
            cloudMaterial
        );

        part.position.set(
            j * 1.4 - 2,
            Math.random() * 0.5,
            0
        );

        part.scale.set(
            1.2,
            0.65,
            0.8
        );

        cloud.add(part);
    }

    cloud.position.set(
        (Math.random() - 0.5) * 90,
        18 + Math.random() * 12,
        -Math.random() * 180
    );

    scene.add(cloud);
    clouds.push(cloud);
}

// 🏔️ BERGE IM HINTERGRUND

const mountainMaterial = new THREE.MeshStandardMaterial({
    color: 0x647b91,
    roughness: 1
});

const mountains = [];

for (let i = 0; i < 16; i++) {
    const mountain = new THREE.Mesh(
        new THREE.ConeGeometry(
            7 + Math.random() * 5,
            12 + Math.random() * 10,
            5
        ),
        mountainMaterial
    );

    const side = i % 2 === 0 ? -1 : 1;

    mountain.position.set(
        side * (22 + Math.random() * 15),
        5,
        -i * 13 - 20
    );

    scene.add(mountain);
    mountains.push(mountain);
}

const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    200
);

camera.position.set(0, 5, 11);
camera.lookAt(0, 1, -8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

document.getElementById("game").appendChild(renderer.domElement);

// Licht
scene.add(new THREE.HemisphereLight(0xffffff, 0x567044, 2));

const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.position.set(-5, 12, 8);
sun.castShadow = true;
scene.add(sun);

// Materialien
const roadMat = new THREE.MeshStandardMaterial({ color: 0x34383d });
const grassMat = new THREE.MeshStandardMaterial({ color: 0x43a83b });
const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
const blackMat = new THREE.MeshStandardMaterial({ color: 0x151515 });
const redMat = new THREE.MeshStandardMaterial({ color: 0xe82c35 });
const blueMat = new THREE.MeshStandardMaterial({ color: 0x1689e8 });

// Straße
const road = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 200),
    roadMat
);
road.rotation.x = -Math.PI / 2;
road.position.z = -75;
road.receiveShadow = true;
scene.add(road);

// Gras
const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    grassMat
);
grass.rotation.x = -Math.PI / 2;
grass.position.y = -0.05;
grass.position.z = -75;
scene.add(grass);


// Straßenmarkierungen
const lines = [];

for (let z = 10; z > -170; z -= 10) {
    const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.03, 4),
        whiteMat
    );
    line.position.set(0, 0.025, z);
    scene.add(line);
    lines.push(line);
}

// Motorrad

// NEUES SPORTMOTORRAD
const bike = new THREE.Group();
scene.add(bike);

// Hilfsfunktion für Bauteile
function makeBox(parent, x, y, z, sx, sy, sz, material) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(sx, sy, sz),
        material
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
}

// Stangen und Rohre
function makeRod(parent, start, end, radius, material) {
    const direction = new THREE.Vector3().subVectors(end, start);
    const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, direction.length(), 12),
        material
    );

    rod.position.copy(start).add(end).multiplyScalar(0.5);
    rod.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.normalize()
    );

    rod.castShadow = true;
    parent.add(rod);
    return rod;
}

const redBike = new THREE.MeshStandardMaterial({
    color: 0xe50920,
    metalness: 0.35,
    roughness: 0.3
});

const darkBike = new THREE.MeshStandardMaterial({
    color: 0x111318,
    metalness: 0.3,
    roughness: 0.4
});

const metalBike = new THREE.MeshStandardMaterial({
    color: 0xaaaaaa,
    metalness: 0.85,
    roughness: 0.2
});

const lightBike = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 1.5
});
// 🏍️ MOTORRAD-SHOP-SYSTEM

let unlockedBikes = JSON.parse(
    localStorage.getItem("motoRushUnlockedBikes")
) || ["red"];

let selectedBike = localStorage.getItem("motoRushSelectedBike") || "red";

const bikeColors = {
    red: 0xe50920,
    blue: 0x1689e8,
    purple: 0x9933ff,
    gold: 0xffcc22
};

const bikePrices = {
    red: 0,
    blue: 2000,
    purple: 5000,
    gold: 15000
};

function saveBikeShop() {
    localStorage.setItem(
        "motoRushUnlockedBikes",
        JSON.stringify(unlockedBikes)
    );

    localStorage.setItem("motoRushSelectedBike", selectedBike);
}

function updateBikeAppearance() {
    redBike.color.set(bikeColors[selectedBike]);
}
// Räder und Felgen
function addSportWheel(z) {
    const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.52, 0.52, 0.24, 32),
        darkBike
    );
    tire.rotation.z = Math.PI / 2;
    tire.position.set(0, 0.55, z);
    tire.castShadow = true;
    bike.add(tire);

    const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.31, 0.26, 24),
        metalBike
    );
    rim.rotation.z = Math.PI / 2;
    rim.position.set(0, 0.55, z);
    bike.add(rim);

    const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, 0.28, 16),
        redBike
    );
    hub.rotation.z = Math.PI / 2;
    hub.position.set(0, 0.55, z);
    bike.add(hub);
}

addSportWheel(1.15);
addSportWheel(-0.95);

// Motorblock
makeBox(bike, 0, 0.95, 0.1, 0.85, 0.75, 1.0, darkBike);

// Sportliche Seitenverkleidung
const sideBody = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16),
    redBike
);
sideBody.scale.set(0.52, 0.42, 1.0);
sideBody.position.set(0, 1.2, -0.1);
bike.add(sideBody);

// Tank
const tank = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16),
    redBike
);
tank.scale.set(0.48, 0.38, 0.58);
tank.position.set(0, 1.62, -0.2);
bike.add(tank);

// Frontverkleidung
const front = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 16),
    redBike
);
front.scale.set(0.48, 0.48, 0.45);
front.position.set(0, 1.55, -0.9);
bike.add(front);

// Schwarze Frontscheibe
makeBox(bike, 0, 1.92, -0.82, 0.42, 0.35, 0.12, darkBike);

// Scheinwerfer
for (const x of [-0.23, 0.23]) {
    const lamp = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 16, 16),
        lightBike
    );
    lamp.scale.set(1, 0.7, 0.45);
    lamp.position.set(x, 1.48, -1.3);
    bike.add(lamp);
}

// Sitz
makeBox(bike, 0, 1.55, 0.55, 0.72, 0.2, 0.85, darkBike);

// Heck
makeBox(bike, 0, 1.55, 1.0, 0.7, 0.25, 0.5, redBike);

// Rücklicht
makeBox(bike, 0, 1.55, 1.27, 0.3, 0.12, 0.08, redBike);

// Gabel vorne
for (const x of [-0.22, 0.22]) {
    makeRod(
        bike,
        new THREE.Vector3(x, 0.65, -0.95),
        new THREE.Vector3(x, 1.55, -0.85),
        0.055,
        metalBike
    );
}

// LENKER
makeRod(
    bike,
    new THREE.Vector3(-0.72, 1.7, -0.85),
    new THREE.Vector3(0.72, 1.7, -0.85),
    0.065,
    metalBike
);

// Lenkergriffe
for (const x of [-0.76, 0.76]) {
    makeRod(
        bike,
        new THREE.Vector3(x * 0.85, 1.7, -0.85),
        new THREE.Vector3(x, 1.7, -0.85),
        0.09,
        darkBike
    );
}

// Spiegel
for (const x of [-0.65, 0.65]) {
    makeRod(
        bike,
        new THREE.Vector3(x * 0.65, 1.72, -0.85),
        new THREE.Vector3(x, 2.0, -0.95),
        0.035,
        darkBike
    );

    const mirror = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 16, 12),
        darkBike
    );
    mirror.scale.set(1, 0.7, 0.35);
    mirror.position.set(x, 2.0, -0.95);
    bike.add(mirror);
}

// Auspuff
makeRod(
    bike,
    new THREE.Vector3(0.48, 0.75, 0.15),
    new THREE.Vector3(0.48, 0.75, 1.0),
    0.11,
    metalBike
);

// Fahrer

// REALISTISCHERER FAHRER

const riderSuit = new THREE.MeshStandardMaterial({
    color: 0x171b25,
    roughness: 0.8
});

const riderRed = new THREE.MeshStandardMaterial({
    color: 0xe50920
});

const riderSkin = new THREE.MeshStandardMaterial({
    color: 0xd49a70
});

const helmetMat = new THREE.MeshStandardMaterial({
    color: 0xffcc22,
    metalness: 0.3,
    roughness: 0.25
});

// Oberkörper
const torso = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 24, 20),
    riderSuit
);
torso.scale.set(0.75, 1.15, 0.65);
torso.position.set(0, 2.15, -0.15);
torso.rotation.x = -0.25;
bike.add(torso);

// Brustpanzer
const chest = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 20, 16),
    riderRed
);
chest.scale.set(0.85, 0.65, 0.35);
chest.position.set(0, 2.35, -0.48);
bike.add(chest);

// Arme zum Lenker
for (const side of [-1, 1]) {
    makeRod(
        bike,
        new THREE.Vector3(side * 0.3, 2.35, -0.35),
        new THREE.Vector3(side * 0.48, 1.85, -0.7),
        0.14,
        riderSuit
    );

    makeRod(
        bike,
        new THREE.Vector3(side * 0.48, 1.85, -0.7),
        new THREE.Vector3(side * 0.68, 1.7, -0.85),
        0.11,
        riderSuit
    );

    // Handschuhe
    const glove = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 16, 12),
        darkBike
    );
    glove.position.set(side * 0.68, 1.7, -0.85);
    bike.add(glove);
}

// Beine
for (const side of [-1, 1]) {
    makeRod(
        bike,
        new THREE.Vector3(side * 0.22, 1.85, 0.1),
        new THREE.Vector3(side * 0.35, 1.05, 0.55),
        0.17,
        riderSuit
    );

    makeRod(
        bike,
        new THREE.Vector3(side * 0.35, 1.05, 0.55),
        new THREE.Vector3(side * 0.35, 0.85, 0.15),
        0.13,
        darkBike
    );
}
// 👤 FAHRERKOPF
const riderHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 32, 24),
    riderSkin
);

riderHead.position.set(0, 2.85, -0.4);
bike.add(riderHead);


// 🤠 HUT-SYSTEM

const hatsGroup = new THREE.Group();
hatsGroup.position.set(0, 3.24, -0.4);
bike.add(hatsGroup);

// Cowboyhut
const cowboyHat = new THREE.Group();

const cowboyMat = new THREE.MeshStandardMaterial({
    color: 0x8b4513,
    roughness: 0.8
});

const cowboyBrim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.58, 0.09, 32),
    cowboyMat
);
cowboyBrim.scale.z = 0.8;
cowboyHat.add(cowboyBrim);

const cowboyTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.3, 0.38, 24),
    cowboyMat
);
cowboyTop.position.y = 0.22;
cowboyHat.add(cowboyTop);

hatsGroup.add(cowboyHat);


// Zylinder
const topHat = new THREE.Group();

const topHatMat = new THREE.MeshStandardMaterial({
    color: 0x151515,
    roughness: 0.4
});

const topBrim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.08, 32),
    topHatMat
);
topHat.add(topBrim);

const topCrown = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.55, 32),
    topHatMat
);
topCrown.position.y = 0.3;
topHat.add(topCrown);

hatsGroup.add(topHat);


// 🤡 BUNTER CLOWN-HUT
const clownHat = new THREE.Group();

const clownColors = [
    0xff2222,
    0xffdd22,
    0x2299ff,
    0x22dd66
];

for (let i = 0; i < 4; i++) {
    const piece = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.65, 16),
        new THREE.MeshStandardMaterial({
            color: clownColors[i]
        })
    );

    piece.position.set(
        Math.cos(i * Math.PI / 2) * 0.16,
        0.28,
        Math.sin(i * Math.PI / 2) * 0.16
    );

    piece.rotation.z = Math.cos(i * Math.PI / 2) * 0.25;
    piece.rotation.x = Math.sin(i * Math.PI / 2) * 0.25;

    clownHat.add(piece);
}

const clownPom = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
);
clownPom.position.y = 0.65;
clownHat.add(clownPom);

hatsGroup.add(clownHat);
// Alle Hüte am Anfang verstecken
cowboyHat.visible = false;
topHat.visible = false;
clownHat.visible = false;
// 🪙 HUT-SHOP-SYSTEM

let unlockedHats = JSON.parse(
    localStorage.getItem("motoRushUnlockedHats")
) || ["none"];

let selectedHat = localStorage.getItem("motoRushSelectedHat") || "none";

const hatPrices = {
    none: 0,
    cowboy: 1000,
    top: 2000,
    clown: 3000
};

function saveHatShop() {
    localStorage.setItem(
        "motoRushUnlockedHats",
        JSON.stringify(unlockedHats)
    );

    localStorage.setItem("motoRushSelectedHat", selectedHat);
}

function updateHatAppearance() {
    cowboyHat.visible = selectedHat === "cowboy";
    topHat.visible = selectedHat === "top";
    clownHat.visible = selectedHat === "clown";
}
// 🌈 TRAIL-SHOP-SYSTEM

let unlockedTrails = JSON.parse(
    localStorage.getItem("motoRushUnlockedTrails")
) || [];

let selectedTrail =
    localStorage.getItem("motoRushSelectedTrail") || "none";

const trailPrices = {
    white: 500,
    red: 2000,
    blue: 3000,
    rainbow: 10000
};
// 🔒 NICHT FREIGESCHALTETE TRAILS ABWÄHLEN
if (
    selectedTrail !== "none" &&
    !unlockedTrails.includes(selectedTrail)
) {
    selectedTrail = "none";
    localStorage.setItem("motoRushSelectedTrail", "none");
}

function saveTrailShop() {
    localStorage.setItem(
        "motoRushUnlockedTrails",
        JSON.stringify(unlockedTrails)
    );

    localStorage.setItem("motoRushSelectedTrail", selectedTrail);
}


// 🌈 TRAIL-EFFEKT

const trailParticles = [];
const trailGeometry = new THREE.SphereGeometry(0.11, 8, 8);
let trailFrame = 0;

function getTrailColor() {
    if (selectedTrail === "white") return 0xffffff;
    if (selectedTrail === "red") return 0xff2222;
    if (selectedTrail === "blue") return 0x2299ff;

    if (selectedTrail === "rainbow") {
        return new THREE.Color().setHSL(
            (Date.now() % 3000) / 3000,
            1,
            0.6
        );
    }

    return null;
}

function createTrailParticle() {
    const color = getTrailColor();
    if (color === null) return;

    const material = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.9
    });

    const particle = new THREE.Mesh(trailGeometry, material);

    particle.position.set(
        bike.position.x + (Math.random() - 0.5) * 0.3,
        0.3,
        bike.position.z + 1.45
    );

    particle.userData.life = 1;

    scene.add(particle);
    trailParticles.push(particle);
}

function updateTrail() {
    if (
        selectedTrail !== "none" &&
        unlockedTrails.includes(selectedTrail)
    ) {
        trailFrame++;

        if (trailFrame % 3 === 0) {
            createTrailParticle();
        }
    }

    for (let i = trailParticles.length - 1; i >= 0; i--) {
        const particle = trailParticles[i];

        particle.position.z += 0.12;
        particle.userData.life -= 0.025;

        particle.material.opacity = Math.max(
            0,
            particle.userData.life
        );

        particle.scale.setScalar(
            Math.max(0.1, particle.userData.life)
        );

        if (particle.userData.life <= 0) {
            scene.remove(particle);
            particle.material.dispose();
            trailParticles.splice(i, 1);
        }
    }
}


bike.position.set(0, 0, 4);


// Autos
// 🌲 UMGEBUNG AM STRASSENRAND

const treeMaterials = [
    new THREE.MeshStandardMaterial({ color: 0x176b35 }),
    new THREE.MeshStandardMaterial({ color: 0x238b45 }),
    new THREE.MeshStandardMaterial({ color: 0x10552b })
];

const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x654321
});
// 🏁 ROT-WEISSE LEITPLANKEN

const guardrails = [];

const railRed = new THREE.MeshStandardMaterial({
    color: 0xe52424,
    roughness: 0.7
});

const railWhite = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.7
});

for (let i = 0; i < 30; i++) {
    const z = -i * 7;

    [-1, 1].forEach(side => {
        const rail = new THREE.Mesh(
            new THREE.BoxGeometry(0.35, 0.8, 3.5),
            i % 2 === 0 ? railRed : railWhite
        );

        rail.position.set(side * 6.4, 0.4, z);
        scene.add(rail);
        guardrails.push(rail);
    });
}

function createTree(x, z) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.25, 1.5, 7),
        trunkMaterial
    );
    trunk.position.y = 0.75;
    tree.add(trunk);

    const leaves = new THREE.Mesh(
        new THREE.ConeGeometry(1.1, 2.8, 7),
        treeMaterials[Math.floor(Math.random() * treeMaterials.length)]
    );
    leaves.position.y = 2.5;
    tree.add(leaves);

    tree.position.set(x, 0, z);
    scene.add(tree);

    return tree;
}

const trees = [];
// 🌿 KLEINE BÜSCHE

const bushes = [];

const bushMaterial = new THREE.MeshStandardMaterial({
    color: 0x267a32,
    roughness: 1
});

for (let i = 0; i < 35; i++) {
    const z = -i * 6;

    [-1, 1].forEach(side => {
        const bush = new THREE.Mesh(
            new THREE.SphereGeometry(0.65, 8, 6),
            bushMaterial
        );

        bush.scale.set(1.4, 0.7, 1);
        bush.position.set(
            side * (7 + Math.random() * 2),
            0.4,
            z - Math.random() * 4
        );

        scene.add(bush);
        bushes.push(bush);
    });
}
// 🌼 BLUMEN UND FELSEN

const decorations = [];

const flowerColors = [
    0xffdd33,
    0xff6699,
    0xffffff,
    0xaa66ff
];

for (let i = 0; i < 35; i++) {
    [-1, 1].forEach(side => {

        // Kleine Blumen
        const flower = new THREE.Mesh(
            new THREE.SphereGeometry(0.18, 8, 8),
            new THREE.MeshStandardMaterial({
                color: flowerColors[
                    Math.floor(Math.random() * flowerColors.length)
                ]
            })
        );

        flower.position.set(
            side * (12 + Math.random() * 8),
            0.13,
            -i * 6 - Math.random() * 4
        );

        scene.add(flower);
        decorations.push(flower);

        // Kleine Felsen
        const rock = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.5, 0),
            new THREE.MeshStandardMaterial({
                color: 0x777777,
                roughness: 1
            })
        );

        rock.position.set(
            side * (10 + Math.random() * 12),
            0.45,
            -i * 6 - 3
        );

        rock.rotation.set(
            Math.random(),
            Math.random(),
            Math.random()
        );

        scene.add(rock);
        decorations.push(rock);
    });
}

for (let i = 0; i < 30; i++) {
    const z = -i * 7;

    trees.push(createTree(-8 - Math.random() * 3, z));
    trees.push(createTree(8 + Math.random() * 3, z));
}
const cars = [];


function createCar(x, z, color) {
    const car = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
        color,
        metalness: 0.35,
        roughness: 0.4
    });

    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x182b40,
        metalness: 0.5,
        roughness: 0.2
    });

    const lightMat = new THREE.MeshStandardMaterial({
        color: 0xffffcc,
        emissive: 0xffffaa,
        emissiveIntensity: 0.5
    });

    const redLightMat = new THREE.MeshStandardMaterial({
        color: 0xff1111,
        emissive: 0xff0000,
        emissiveIntensity: 0.5
    });

    // Hauptkarosserie
    makeBox(car, 0, 0.65, 0, 1.6, 0.7, 2.5, bodyMat);

    // Motorhaube und Kofferraum
    makeBox(car, 0, 0.95, 0.85, 1.5, 0.18, 0.75, bodyMat);
    makeBox(car, 0, 0.95, -0.95, 1.5, 0.18, 0.45, bodyMat);

    // Fahrerkabine
    makeBox(car, 0, 1.15, -0.2, 1.3, 0.55, 1.25, glassMat);

    // Dach
    makeBox(car, 0, 1.48, -0.2, 1.2, 0.12, 0.85, bodyMat);

    // Frontscheibe
    makeBox(car, 0, 1.23, 0.48, 1.22, 0.4, 0.06, glassMat);

    // Heckscheibe
    makeBox(car, 0, 1.23, -0.85, 1.22, 0.35, 0.06, glassMat);

    // Stoßstangen
    makeBox(car, 0, 0.5, 1.3, 1.7, 0.22, 0.15, blackMat);
    makeBox(car, 0, 0.5, -1.3, 1.7, 0.22, 0.15, blackMat);

    // Scheinwerfer vorne
    for (const side of [-1, 1]) {
        makeBox(car, side * 0.52, 0.82, 1.27, 0.3, 0.2, 0.06, lightMat);

        // Rücklichter
        makeBox(car, side * 0.52, 0.82, -1.27, 0.3, 0.2, 0.06, redLightMat);
    }

    // Räder und Felgen
    const wheels = [];

    for (const wx of [-0.85, 0.85]) {
        for (const wz of [-0.8, 0.8]) {
            const wheel = new THREE.Mesh(
                new THREE.CylinderGeometry(0.32, 0.32, 0.2, 20),
                blackMat
            );

            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(wx, 0.35, wz);
            car.add(wheel);

            const rim = new THREE.Mesh(
                new THREE.CylinderGeometry(0.16, 0.16, 0.22, 16),
                metalBike
            );

            rim.rotation.z = Math.PI / 2;
            rim.position.set(wx, 0.35, wz);
            car.add(rim);

            wheels.push(wheel);
        }
    }

    scene.add(car);
    car.position.set(x, 0, z);

    cars.push({ mesh: car, wheels });
}


createCar(-3, -80, 0xff3333);
createCar(3, -110, 0xffcc22);
createCar(0, -140, 0x1689e8);

createCar(-3, -170, 0x22cc88);
createCar(3, -200, 0xff8833);
createCar(0, -230, 0xaa55ff);
createCar(-3, -260, 0xffffff);

// Steuerung
const keys = {};

window.addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", e => {
    keys[e.key.toLowerCase()] = false;
});
// 📱 MOBILE STEUERUNG

const leftButton = document.getElementById("left-button");
const rightButton = document.getElementById("right-button");

if (leftButton && rightButton) {

    // Links gedrückt halten
    leftButton.addEventListener("pointerdown", e => {
        e.preventDefault();
        keys["arrowleft"] = true;
    });

    // Rechts gedrückt halten
    rightButton.addEventListener("pointerdown", e => {
        e.preventDefault();
        keys["arrowright"] = true;
    });

    // Loslassen
    window.addEventListener("pointerup", () => {
        keys["arrowleft"] = false;
        keys["arrowright"] = false;
    });

    window.addEventListener("pointercancel", () => {
        keys["arrowleft"] = false;
        keys["arrowright"] = false;
    });

    window.addEventListener("blur", () => {
        keys["arrowleft"] = false;
        keys["arrowright"] = false;
    });
}
let score = 0;

const isMobile =
    window.matchMedia("(pointer: coarse)").matches ||
    window.innerWidth <= 700;

const baseSpeed = isMobile ? 0.55 : 0.32;

let speed = baseSpeed;

let gameOver = false;
let gameStarted = false;


// 🎵 MOTO RUSH – ARCADE RACING SOUNDTRACK

let audioContext;
let musicTimer;
let musicEnabled = true;
let musicStep = 0;
let musicNoiseBuffer;

// 🔊 SOUND-EFFEKTE VORBEREITEN

function createMusicNoise() {
    if (musicNoiseBuffer) return;

    musicNoiseBuffer = audioContext.createBuffer(
        1,
        audioContext.sampleRate,
        audioContext.sampleRate
    );

    const data = musicNoiseBuffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
    }
}

// 🥁 KICK DRUM

function playKick() {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;

    osc.type = "sine";
    osc.frequency.setValueAtTime(130, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.13);

    gain.gain.setValueAtTime(0.55, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start(now);
    osc.stop(now + 0.17);
}

// 🥁 SNARE DRUM

function playSnare() {
    createMusicNoise();

    const source = audioContext.createBufferSource();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;

    source.buffer = musicNoiseBuffer;

    filter.type = "highpass";
    filter.frequency.value = 1200;

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);

    source.start(now);
    source.stop(now + 0.14);
}

// ✨ HI-HAT

function playHiHat() {
    createMusicNoise();

    const source = audioContext.createBufferSource();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;

    source.buffer = musicNoiseBuffer;

    filter.type = "highpass";
    filter.frequency.value = 7500;

    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);

    source.start(now);
    source.stop(now + 0.05);
}

// 🎸 BASS

function playBass(frequency) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    const now = audioContext.currentTime;

    osc.type = "triangle";
    osc.frequency.value = frequency;

    filter.type = "lowpass";
    filter.frequency.value = 450;

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);

    osc.start(now);
    osc.stop(now + 0.33);
}

// 🎹 MELODIE

function playLead(frequency) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    const now = audioContext.currentTime;

    osc.type = "sawtooth";
    osc.frequency.value = frequency;

    filter.type = "lowpass";
    filter.frequency.value = 2200;

    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);

    osc.start(now);
    osc.stop(now + 0.21);
}

// 🎵 MUSIK-RHYTHMUS

function playMusicBeat() {
    if (!musicEnabled || !audioContext) return;

    const step = musicStep % 16;

    // Schlagzeug
    if ([0, 8, 10].includes(step)) {
        playKick();
    }

    if ([4, 12].includes(step)) {
        playSnare();
    }

    if (step % 2 === 0) {
        playHiHat();
    }

    // Basslinie
    const bassNotes = [
        110, 110, 130.81, 130.81,
        87.31, 87.31, 98, 98
    ];

    if (step % 4 === 0) {
        playBass(bassNotes[Math.floor(step / 2)]);
    }

    // Abwechslungsreiche Melodie
    const melody = [
        659.25, null, 783.99, 880,
        null, 783.99, 659.25, 587.33,
        523.25, null, 659.25, 783.99,
        880, 783.99, 659.25, null
    ];

    if (melody[step]) {
        playLead(melody[step]);
    }

    // Zusätzliche musikalische Akzente
    if (step === 0 || step === 8) {
        playLead(523.25);
    }

    musicStep = (musicStep + 1) % 16;
}

// 🏁 MUSIK STARTEN

function startMusic() {
    if (!musicEnabled) return;

    if (!audioContext) {
        audioContext = new (
            window.AudioContext || window.webkitAudioContext
        )();
    }

    audioContext.resume();

    clearInterval(musicTimer);
    musicStep = 0;

    playMusicBeat();

    // Schnellerer Rhythmus
    musicTimer = setInterval(playMusicBeat, 125);
}

// 🔇 MUSIK STOPPEN

function stopMusic() {
    clearInterval(musicTimer);
    musicTimer = null;
}

// 🔊 SOUND-BUTTON

const soundButton = document.createElement("button");

soundButton.textContent = "🔊 SOUND AN";
soundButton.style.cssText = `
    position: fixed;
    left: 20px;
    bottom: 20px;
    z-index: 30;
    padding: 12px 18px;
    border: 2px solid #ffcc32;
    border-radius: 10px;
    background: #e83232;
    color: white;
    font-weight: bold;
    font-size: 15px;
    cursor: pointer;
`;

document.body.appendChild(soundButton);

soundButton.onclick = () => {
    musicEnabled = !musicEnabled;

    if (musicEnabled) {
        soundButton.textContent = "🔊 SOUND AN";

        if (gameStarted && !gameOver) {
            startMusic();
        }
    } else {
        soundButton.textContent = "🔇 SOUND AUS";
        stopMusic();
    }
};


let highscore = Number(localStorage.getItem("motoRushHighscore")) || 0;
// 🪙 COIN-SYSTEM
let coins = Number(localStorage.getItem("motoRushCoins")) || 0;
let coinsThisRun = 0;

const coinDisplay = document.getElementById("coin-display");

const mainMenu = document.getElementById("main-menu");
const shopScreen = document.getElementById("shop-screen");

function updateCoins() {
    coinDisplay.textContent = "🪙 COINS: " + coins;

    const menuCoins = document.getElementById("menu-coins");
    const shopCoins = document.getElementById("shop-coins");

    if (menuCoins) menuCoins.textContent = "🪙 COINS: " + coins;
    if (shopCoins) shopCoins.textContent = "🪙 COINS: " + coins;
}

updateCoins();

document.getElementById("highscore").textContent =
    "HIGHSCORE: " + highscore;

// HAUPTMENÜ UND SHOP

document.getElementById("start-button").onclick = () => {
    restartGame();
};

document.getElementById("shop-button").onclick = () => {
    mainMenu.style.display = "none";
    shopScreen.style.display = "flex";
    shopScreen.scrollTop = 0;
window.scrollTo(0, 0);
};

document.getElementById("back-button").onclick = () => {
    shopScreen.style.display = "none";
    mainMenu.style.display = "flex";
};
// SHOP-SEITEN WECHSELN

document.querySelectorAll(".shop-tab").forEach(button => {
    button.onclick = () => {
        const page = button.dataset.page;

        document.querySelectorAll(".shop-tab").forEach(tab => {
            tab.classList.remove("active");
        });

        document.querySelectorAll(".shop-page").forEach(screen => {
            screen.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById(page + "-page")
            .classList.add("active");
    };
});

 // 🏍️ SHOP-BUTTONS

function updateShop() {
    document.querySelectorAll(".bike-button").forEach(button => {
        const bikeName = button.dataset.bike;
        const price = bikePrices[bikeName];

        if (selectedBike === bikeName) {
            button.textContent = "AUSGEWÄHLT";
        } else if (unlockedBikes.includes(bikeName)) {
            button.textContent = "AUSWÄHLEN";
        } else {
            button.textContent = "KAUFEN";
        }
    });
}

document.querySelectorAll(".bike-button").forEach(button => {
    button.onclick = () => {
        const bikeName = button.dataset.bike;
        const price = bikePrices[bikeName];

        if (unlockedBikes.includes(bikeName)) {
            selectedBike = bikeName;
        } else {
            if (coins < price) {
                alert("Du hast nicht genug Coins!");
                return;
            }

            coins -= price;
            unlockedBikes.push(bikeName);
            selectedBike = bikeName;

            localStorage.setItem("motoRushCoins", coins);
            updateCoins();
        }

        saveBikeShop();
        updateBikeAppearance();
        updateShop();
    };
});


// 🤠 HUT-SHOP-BUTTONS

function updateHatShop() {
    document.querySelectorAll(".hat-button").forEach(button => {
        const hatName = button.dataset.hat;
        const price = hatPrices[hatName];

        if (selectedHat === hatName) {
            button.textContent = "AUSGEWÄHLT";
        } else if (unlockedHats.includes(hatName)) {
            button.textContent = "AUSWÄHLEN";
        } else {
            button.textContent = "KAUFEN";
        }
    });
}

document.querySelectorAll(".hat-button").forEach(button => {
    button.onclick = () => {
        const hatName = button.dataset.hat;
        const price = hatPrices[hatName];

        if (unlockedHats.includes(hatName)) {
            selectedHat = hatName;
        } else {
            if (coins < price) {
                alert("Du hast nicht genug Coins!");
                return;
            }

            coins -= price;
            unlockedHats.push(hatName);
            selectedHat = hatName;

            localStorage.setItem("motoRushCoins", coins);
            updateCoins();
        }

        saveHatShop();
        updateHatAppearance();
        updateHatShop();
    };
});

updateShop();
updateBikeAppearance();

console.log("HUT-SHOP TEST");

console.log("Hut-Buttons:", document.querySelectorAll(".hat-button").length);

console.log("Ausgewählter Hut:", selectedHat);

updateHatShop();
updateHatAppearance();
console.log("HUT-SHOP TEST");
console.log("Gefundene Hut-Buttons:", document.querySelectorAll(".hat-button").length);
console.log("Ausgewählter Hut:", selectedHat);
updateHatShop();
updateHatAppearance();

// 🌈 TRAIL-SHOP-SYSTEM
const gameOverScreen = document.createElement("div");

gameOverScreen.style.cssText = `
    display: none;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0,0,0,0.9);
    color: white;
    padding: 25px 35px;
    border-radius: 18px;
    text-align: center;
    z-index: 20;
    font-family: Arial;
    min-width: 280px;
`;

gameOverScreen.innerHTML = `
    <h1 style="color:#ffcc22; font-size:30px; position:static; transform:none;">
        GAME OVER
    </h1>

    <p id="finalScore" style="font-size:18px; margin-top:12px;"></p>

    <button id="restartButton" style="
        margin-top:18px;
        padding:11px 20px;
        background:#ffcc22;
        border:0;
        border-radius:8px;
        font-size:14px;
        font-weight:bold;
        cursor:pointer;
    ">NOCHMAL SPIELEN</button>

    <br>

    <button id="menuButton" style="
        margin-top:12px;
        padding:11px 20px;
        background:#ffffff;
        border:0;
        border-radius:8px;
        font-size:14px;
        font-weight:bold;
        cursor:pointer;
    ">ZURÜCK ZUM MENÜ</button>
`;
// 🌈 TRAIL-SHOP-BUTTONS

function updateTrailShop() {
    document.querySelectorAll(".trail-button").forEach(button => {
        const trailName = button.dataset.trail;
        const price = trailPrices[trailName];

        if (selectedTrail === trailName) {
            button.textContent = "AUSGEWÄHLT";
        } else if (unlockedTrails.includes(trailName)) {
            button.textContent = "AUSWÄHLEN";
        } else {
            button.textContent = "KAUFEN (" + price.toLocaleString("de-DE") + ")";
        }
    });
}

document.querySelectorAll(".trail-button").forEach(button => {
    button.onclick = () => {
        const trailName = button.dataset.trail;
        const price = trailPrices[trailName];

        if (unlockedTrails.includes(trailName)) {
            selectedTrail = trailName;
        } else {
            if (coins < price) {
                alert("Du hast nicht genug Coins!");
                return;
            }

            coins -= price;
            unlockedTrails.push(trailName);
            selectedTrail = trailName;

            localStorage.setItem("motoRushCoins", coins);
            updateCoins();
        }

        saveTrailShop();
        updateTrailShop();
    };
});

updateTrailShop();

document.body.appendChild(gameOverScreen);

function endGame() {
    gameOver = true;
    stopMusic();

    document.getElementById("finalScore").textContent =
        "Dein Score: " + Math.floor(score / 5);

    gameOverScreen.style.display = "block";
}

function restartGame() {
    score = 0;
    speed = baseSpeed;
    coinsThisRun = 0;
    gameOver = false;
    gameStarted = true;
    startMusic();
    bike.position.set(0, 0, 4);

 cars.forEach((car, index) => {
    car.mesh.position.z = -80 - index * 30;
});

    gameOverScreen.style.display = "none";
    mainMenu.style.display = "none";
shopScreen.style.display = "none";
document.getElementById("hud").style.display = "flex";
document.getElementById("controls").style.display = "block";
}

document.getElementById("restartButton").onclick = restartGame;
document.getElementById("menuButton").onclick = () => {
    gameOverScreen.style.display = "none";

    gameStarted = false;
    stopMusic();

    document.getElementById("hud").style.display = "none";
    document.getElementById("controls").style.display = "none";

    mainMenu.style.display = "flex";
    shopScreen.style.display = "none";

    updateCoins();
};


function animate() {
    requestAnimationFrame(animate);

    if (gameStarted && !gameOver) {

        if (keys["arrowleft"] || keys["a"]) {
            bike.position.x -= 0.12;
        }

        if (keys["arrowright"] || keys["d"]) {
            bike.position.x += 0.12;
        }

        bike.position.x = THREE.MathUtils.clamp(
            bike.position.x, -4.0, 4.0
        );

        const targetRotation =
            keys["a"] || keys["arrowleft"] ? 0.15 :
            keys["d"] || keys["arrowright"] ? -0.15 : 0;

        bike.rotation.z = THREE.MathUtils.lerp(
            bike.rotation.z,
            targetRotation,
            0.12
        );
                updateTrail();

lines.forEach(line => {
    line.position.z += speed;

    if (line.position.z > 12) {
        line.position.z -= 180;
    }
});

// Bäume bewegen
trees.forEach(tree => {
    tree.position.z += speed;

    if (tree.position.z > 12) {
        tree.position.z -= 210;
    }
});
// Leitplanken bewegen
guardrails.forEach(rail => {
    rail.position.z += speed;

    if (rail.position.z > 12) {
        rail.position.z -= 210;
    }
});
// Büsche bewegen
bushes.forEach(bush => {
    bush.position.z += speed;

    if (bush.position.z > 12) {
        bush.position.z -= 210;
    }
});
// Blumen und Felsen bewegen
decorations.forEach(item => {
    item.position.z += speed;

    if (item.position.z > 12) {
        item.position.z -= 210;
    }
});
// Berge bewegen
mountains.forEach(mountain => {
    mountain.position.z += speed * 0.35;

    if (mountain.position.z > 30) {
        mountain.position.z -= 250;
    }
});
// Wolken bewegen
clouds.forEach(cloud => {
    cloud.position.z += speed * 0.08;

    if (cloud.position.z > 25) {
        cloud.position.z -= 220;
    }
});
 
cars.forEach(car => {
    car.mesh.position.z += speed;

    // Kollision prüfen
    const distanceX = Math.abs(
        car.mesh.position.x - bike.position.x
    );

    const distanceZ = Math.abs(
        car.mesh.position.z - bike.position.z
    );

    if (distanceX < 1.65 && distanceZ < 1.8) {
        endGame();
    }

    // Auto kommt wieder von oben
    if (car.mesh.position.z > 15) {
        const lanes = [-3, 0, 3];

        // Nur Spuren wählen, auf denen genug Abstand besteht
        const safeLanes = lanes.filter(lane => {
            return cars.every(other => {
                if (other === car) return true;

                return !(
                    other.mesh.position.x === lane &&
                    other.mesh.position.z < -65 &&
                    other.mesh.position.z > -115
                );
            });
        });

        // Wenn keine Spur frei ist, warten wir mit dem Wiedererscheinen
        if (safeLanes.length > 0) {
            const randomLane =
                safeLanes[Math.floor(Math.random() * safeLanes.length)];

            car.mesh.position.x = randomLane;
            car.mesh.position.z = -150 - Math.random() * 40;
        } else {
            car.mesh.position.z = 16;
        }
    }
});


        if (!gameOver) {
            score++;

            const points = Math.floor(score / 5);
            // Alle 10 Score-Punkte gibt es 1 Coin
const earnedCoins = Math.floor(points / 10);

if (earnedCoins > coinsThisRun) {
    coins += earnedCoins - coinsThisRun;
    coinsThisRun = earnedCoins;

    localStorage.setItem("motoRushCoins", coins);
    updateCoins();
}

if (points >= 200) {
    speed = Math.min(
        isMobile ? 0.9 : 0.75,
        baseSpeed + (points - 200) * 0.0005
    );
}
document.getElementById("score").textContent =
    "SCORE: " + points;

if (points > highscore) {
    highscore = points;

    localStorage.setItem("motoRushHighscore", highscore);

    document.getElementById("highscore").textContent =
        "HIGHSCORE: " + highscore;
}
        }
    }

    renderer.render(scene, camera);
}


animate();

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
