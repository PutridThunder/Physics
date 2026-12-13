import * as THREE from 'three';

import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';


// renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// scene
const scene = new THREE.Scene();

// camera
const camera = new THREE.PerspectiveCamera(
    70,                                     // FOV
    window.innerWidth / window.innerHeight, // aspect ratio
    0.1,                                    // close clipping distance
    1000                                    // far clipping distance
)

const orbit = new OrbitControls(camera, renderer.domElement)

camera.position.set(0, 5, 10);
camera.lookAt(0, 0, 0);

// Vertical rotation limits
orbit.minPolarAngle = 0;
orbit.maxPolarAngle = Math.PI / 1.9;

// Zoom limits
orbit.minDistance = 3;
orbit.maxDistance = 250;

orbit.update();

// scene items

// grid

const planeGeometry = new THREE.PlaneGeometry(500,500,100,100)
const planeMaterial = new THREE.MeshBasicMaterial({color:'green', wireframe: true})
const GravityPlane = new THREE.Mesh(planeGeometry,planeMaterial)

// Sun
const SunGeometry = new THREE.SphereGeometry(5, 10,10);
const SunMaterial = new THREE.MeshBasicMaterial({color: 'yellow'});
const Sun = new THREE.Mesh(SunGeometry, SunMaterial);

// Mercury
const MercuryGeometry = new THREE.SphereGeometry(0.38, 10,10);
const MercuryMaterial = new THREE.MeshStandardMaterial({color: 'grey'});
const Mercury = new THREE.Mesh(MercuryGeometry, MercuryMaterial);

const MercuryOrigin = new THREE.Object3D();

// Venus
const VenusGeometry = new THREE.SphereGeometry(0.95, 10,10);
const VenusMaterial = new THREE.MeshStandardMaterial({color: 'orange'});
const Venus = new THREE.Mesh(VenusGeometry, VenusMaterial);

const VenusOrigin = new THREE.Object3D();

// Earth
const EarthGeometry = new THREE.SphereGeometry(1, 10,10);
const EarthMaterial = new THREE.MeshStandardMaterial({color: 'blue'});
const Earth = new THREE.Mesh(EarthGeometry, EarthMaterial);

const EarthOrigin = new THREE.Object3D();

// Mars
const MarsGeometry = new THREE.SphereGeometry(0.53, 10,10);
const MarsMaterial = new THREE.MeshStandardMaterial({color: 'red'});
const Mars = new THREE.Mesh(MarsGeometry, MarsMaterial);

const MarsOrigin = new THREE.Object3D();

// Jupiter
const JupiterGeometry = new THREE.SphereGeometry(11.21, 10,10);
const JupiterMaterial = new THREE.MeshStandardMaterial({color: 'brown'});
const Jupiter = new THREE.Mesh(JupiterGeometry, JupiterMaterial);

const JupiterOrigin = new THREE.Object3D();

// Saturn
const SaturnGeometry = new THREE.SphereGeometry(9.45, 10,10);
const SaturnMaterial = new THREE.MeshStandardMaterial({color: 'brown'});
const Saturn = new THREE.Mesh(SaturnGeometry, SaturnMaterial);

const SaturnOrigin = new THREE.Object3D();

// Uranus
const UranusGeometry = new THREE.SphereGeometry(4.01, 10,10);
const UranusMaterial = new THREE.MeshStandardMaterial({color: 'cyan'});
const Uranus = new THREE.Mesh(UranusGeometry, UranusMaterial);

const UranusOrigin = new THREE.Object3D();

// Neptune
const NeptuneGeometry = new THREE.SphereGeometry(3.88, 10,10);
const NeptuneMaterial = new THREE.MeshStandardMaterial({color: 'blue'});
const Neptune = new THREE.Mesh(NeptuneGeometry, NeptuneMaterial);

const NeptuneOrigin = new THREE.Object3D();


// lighting
const pointlight = new THREE.PointLight(0xFFFFFF, 10000, 300);

// add lights
scene.add(pointlight)

// add objects

// grid
scene.add(GravityPlane)

// sun and planets
scene.add(Sun);

scene.add(MercuryOrigin)
scene.add(VenusOrigin)
scene.add(EarthOrigin)
scene.add(MarsOrigin)
scene.add(JupiterOrigin)
scene.add(SaturnOrigin)
scene.add(UranusOrigin)
scene.add(NeptuneOrigin)

MercuryOrigin.add(Mercury)
VenusOrigin.add(Venus)
EarthOrigin.add(Earth)
MarsOrigin.add(Mars)
JupiterOrigin.add(Jupiter)
SaturnOrigin.add(Saturn)
UranusOrigin.add(Uranus)
NeptuneOrigin.add(Neptune)



// rotate and translate objects

// grid
GravityPlane.rotateX(-Math.PI / 2)

// sun translation
Sun.translateY(1);

// planets
Mercury.position.x = 15;
Venus.position.x = 20;
Earth.position.x = 30;
Mars.position.x = 40;
Jupiter.position.x = 80;
Saturn.position.x = 120;
Uranus.position.x = 150;
Neptune.position.x = 170;

// scene animations

// gravity sources
const gravitySources = [
    { body: Sun, strength: 60 },
    { body: Mercury, strength: 5 },
    { body: Venus, strength: 10 },
    { body: Earth, strength: 20 },
    { body: Mars, strength: 10 },
    { body: Jupiter, strength: 70 },
    { body: Saturn, strength: 70 },
    { body: Uranus, strength: 20 },
    { body: Neptune, strength: 20 }
];

// original gravity plane vertex positions
const vertices = planeGeometry.attributes.position;
const originalPositions = [];

for (let i = 0; i < vertices.count; i++) {
    originalPositions.push({
        x: vertices.getX(i),
        y: vertices.getY(i),
        z: vertices.getZ(i)
    });
}

function updateGravity(){
    for(let i = 0; i < vertices.count; i ++){
        const origional = originalPositions[i];

        let displacement = 0;

        for(const source of gravitySources){
            const planetaryBodyPosition = new THREE.Vector3();
            source.body.getWorldPosition(planetaryBodyPosition);
            
            const dx = origional.x - planetaryBodyPosition.x;
            const dy = origional.y + planetaryBodyPosition.z;
            const distanceSquared = (dx **2) + (dy **2);

            displacement -= source.strength / Math.sqrt(distanceSquared + 25)
        }

        vertices.setXYZ(i, origional.x, origional.y, origional.z + displacement);
    }
    vertices.needsUpdate = true;

    planeGeometry.computeVertexNormals();
}


function animate(){
    orbit.update();
    Sun.rotateY(0.004);

    MercuryOrigin.rotateY(0.04)
    VenusOrigin.rotateY(0.025)
    EarthOrigin.rotateY(0.02)
    MarsOrigin.rotateY(0.015)
    JupiterOrigin.rotateY(0.008)
    SaturnOrigin.rotateY(0.006)
    UranusOrigin.rotateY(0.004)
    NeptuneOrigin.rotateY(0.003)

    updateGravity();

    renderer.render(scene, camera);
}

// scene rendering

renderer.setAnimationLoop(animate);