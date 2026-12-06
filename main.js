
import * as THREE from "three";
import { FontLoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/geometries/TextGeometry.js";

// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020205);
scene.fog = new THREE.FogExp2(0x020205, 0.035);

const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);
camera.position.set(0, 2.1, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById("scene").appendChild(renderer.domElement);

// LIGHTS
scene.add(new THREE.AmbientLight(0xffffff, 1.2));

const mainLight = new THREE.PointLight(0xddeeff, 3, 20);
mainLight.position.set(3, 5, 5);
scene.add(mainLight);

const warmLight = new THREE.PointLight(0xffd28a, 2, 12);
warmLight.position.set(-4, 1, 3);
scene.add(warmLight);

// MAIN GROUP
const globeGroup = new THREE.Group();
scene.add(globeGroup);

// GLASS GLOBE
const glass = new THREE.Mesh(
    new THREE.SphereGeometry(2, 64, 64),
    new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.05,
        transmission: 0.92,
        thickness: 0.5,
        transparent: true,
        opacity: 0.25
    })
);
glass.position.y = 1.35;
globeGroup.add(glass);

// SNOW GROUND
const snowGround = new THREE.Mesh(
    new THREE.SphereGeometry(1.85, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.9
    })
);
snowGround.position.y = 1.2;
globeGroup.add(snowGround);

// TREE
const tree = new THREE.Group();

const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.16, 0.5, 16),
    new THREE.MeshStandardMaterial({ color: 0x704326 })
);
trunk.position.y = -0.15;
tree.add(trunk);

const treeMaterial = new THREE.MeshStandardMaterial({
    color: 0x123d32,
    roughness: 0.8
});

for (let i = 0; i < 3; i++) {
    const layer = new THREE.Mesh(
        new THREE.ConeGeometry(0.8 - i * 0.13, 1.15, 32),
        treeMaterial
    );
    layer.position.y = 0.35 + i * 0.58;
    tree.add(layer);
}

tree.position.set(0, 0.1, 0);
globeGroup.add(tree);

// TREE STAR
const star = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18),
    new THREE.MeshStandardMaterial({
        color: 0xffd36a,
        emissive: 0xffa500,
        emissiveIntensity: 1.5
    })
);
star.position.set(0, 2.25, 0);
tree.add(star);

// TREE ORNAMENTS
const ornamentColors = [0xc51d36, 0xd9a441, 0xe8e8e8];

for (let i = 0; i < 18; i++) {
    const angle = i * 2.4;
    const height = 0.25 + (i % 6) * 0.3;
    const radius = 0.65 - (height / 3) * 0.35;

    const ornament = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 16, 16),
        new THREE.MeshStandardMaterial({
            color: ornamentColors[i % ornamentColors.length],
            metalness: 0.6,
            roughness: 0.2
        })
    );

    ornament.position.set(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
    );

    tree.add(ornament);
}

// GLOBE BASE
const baseMaterial = new THREE.MeshStandardMaterial({
    color: 0x9b7845,
    metalness: 0.8,
    roughness: 0.25
});

const base1 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.5, 0.25, 64),
    baseMaterial
);
base1.position.y = -0.85;
globeGroup.add(base1);

const base2 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.65, 0.18, 64),
    baseMaterial
);
base2.position.y = -1.05;
globeGroup.add(base2);

// SNOW PARTICLES
const snowCount = 1200;
const snowPositions = new Float32Array(snowCount * 3);

for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (Math.random() - 0.5) * 12;
    snowPositions[i * 3 + 1] = Math.random() * 12 - 3;
    snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
}

const snowGeometry = new THREE.BufferGeometry();
snowGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(snowPositions, 3)
);

const snow = new THREE.Points(
    snowGeometry,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.035,
        transparent: true,
        opacity: 0.8
    })
);
scene.add(snow);

// BACKGROUND STARS
const starsGeometry = new THREE.BufferGeometry();
const starsPositions = [];

for (let i = 0; i < 250; i++) {
    starsPositions.push(
        (Math.random() - 0.5) * 25,
        Math.random() * 15 - 4,
        -5 - Math.random() * 10
    );
}

starsGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starsPositions, 3)
);

const stars = new THREE.Points(
    starsGeometry,
    new THREE.PointsMaterial({
        color: 0xffe5b0,
        size: 0.045
    })
);
scene.add(stars);

// FLOOR
const floor = new THREE.Mesh(
    new THREE.CircleGeometry(20, 64),
    new THREE.MeshStandardMaterial({
        color: 0x08080d,
        roughness: 1
    })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.4;
scene.add(floor);

// CHRISTMAS PRESENTS
const presents = new THREE.Group();
scene.add(presents);

function createGift(x, y, z, size, color) {
    const gift = new THREE.Group();

    const boxMaterial = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.25,
        roughness: 0.35
    });

    const goldMaterial = new THREE.MeshStandardMaterial({
        color: 0xffd36a,
        metalness: 0.8,
        roughness: 0.2
    });

    const box = new THREE.Mesh(
        new THREE.BoxGeometry(size, size * 0.8, size),
        boxMaterial
    );
    gift.add(box);

    const ribbonVertical = new THREE.Mesh(
        new THREE.BoxGeometry(size * 0.13, size * 0.82, size * 1.01),
        goldMaterial
    );
    gift.add(ribbonVertical);

    const ribbonHorizontal = new THREE.Mesh(
        new THREE.BoxGeometry(size * 1.01, size * 0.12, size * 1.01),
        goldMaterial
    );
    gift.add(ribbonHorizontal);

    const lid = new THREE.Mesh(
        new THREE.BoxGeometry(size * 1.12, size * 0.13, size * 1.12),
        boxMaterial
    );
    lid.position.y = size * 0.43;
    gift.add(lid);

    const bow1 = new THREE.Mesh(
        new THREE.TorusGeometry(size * 0.16, size * 0.035, 8, 20),
        goldMaterial
    );
    bow1.position.set(-size * 0.12, size * 0.55, 0);
    bow1.rotation.y = Math.PI / 2;
    gift.add(bow1);

    const bow2 = bow1.clone();
    bow2.position.x = size * 0.12;
    gift.add(bow2);

    gift.position.set(x, y, z);
    presents.add(gift);

    return gift;
}

const giftColors = [
    0x9d1731,
    0x174b3c,
    0xe2e0dc,
    0x7d2340
];

createGift(-2.3, -1.05, 0.5, 0.65, giftColors[0]);
createGift(2.3, -1.05, 0.3, 0.55, giftColors[1]);
createGift(-1.7, -1.05, -0.8, 0.45, giftColors[2]);
createGift(1.7, -1.05, -0.9, 0.7, giftColors[3]);

// 3D HAPPY BIRTHDAY
const birthdayGroup = new THREE.Group();
scene.add(birthdayGroup);
birthdayGroup.visible = false;

const fontLoader = new FontLoader();

fontLoader.load(
    "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/fonts/helvetiker_bold.typeface.json",
    function (font) {
        const textGeometry = new TextGeometry("HAPPY BIRTHDAY", {
            font: font,
            size: 0.38,
            height: 0.08,
            curveSegments: 12,
            bevelEnabled: true,
            bevelThickness: 0.015,
            bevelSize: 0.01,
            bevelSegments: 3
        });

        textGeometry.computeBoundingBox();

        const textWidth =
            textGeometry.boundingBox.max.x -
            textGeometry.boundingBox.min.x;

        const birthdayText = new THREE.Mesh(
            textGeometry,
            new THREE.MeshStandardMaterial({
                color: 0xe8d8b0,
                metalness: 0.75,
                roughness: 0.2,
                emissive: 0x554020,
                emissiveIntensity: 0.4
            })
        );

        birthdayText.position.x = -textWidth / 2;
        birthdayGroup.add(birthdayText);
    }
);

birthdayGroup.position.set(0, 3.5, 0.5);

const birthdayLight = new THREE.PointLight(0xffd58a, 2, 8);
birthdayLight.position.set(0, 3.8, 1);
scene.add(birthdayLight);

// ENTER BUTTON
const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {
    document.querySelector(".intro").classList.add("hidden");

    setTimeout(() => {
        document.querySelector(".intro").style.display = "none";
        birthdayGroup.visible = true;
    }, 1500);
});

// ANIMATION
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Globe movement
    globeGroup.rotation.y = Math.sin(time * 0.25) * 0.12;

    // Tree star glow
    star.rotation.y += 0.01;
    star.rotation.x = Math.sin(time) * 0.1;

    // Snow movement
    const positions = snow.geometry.attributes.position.array;

    for (let i = 0; i < snowCount; i++) {
        positions[i * 3 + 1] -= 0.012;

        if (positions[i * 3 + 1] < -3) {
            positions[i * 3 + 1] = 9;
        }
    }

    snow.geometry.attributes.position.needsUpdate = true;

    // Floating presents
    presents.children.forEach((gift, i) => {
        gift.position.y = -1.05 + Math.sin(time * 1.2 + i) * 0.06;
        gift.rotation.y += 0.002;
    });

    // Birthday text animation
    if (birthdayGroup.visible) {
        const scale = 0.9 + Math.sin(time * 2) * 0.05;
        birthdayGroup.scale.set(scale, scale, scale);
        birthdayGroup.position.y = 3.5 + Math.sin(time * 1.5) * 0.08;
    }

    renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
