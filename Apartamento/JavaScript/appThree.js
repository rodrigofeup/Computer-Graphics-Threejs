document.addEventListener('DOMContentLoaded', Start);

var cena = new THREE.Scene();
var camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 ); //esta câmara não interessa
var renderer = new THREE.WebGLRenderer({antialias: true, powerPreference: "high-performance"});
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.domElement.addEventListener('mousedown', onDocumentMouseDown);
renderer.domElement.addEventListener('mousemove', onDocumentMouseMove);
renderer.domElement.addEventListener('mouseup', onDocumentMouseUp);
document.body.appendChild(renderer.domElement);
var isDragging = false;
var previousMousePosition = {
    x: 0,
    y: 0
};

function onDocumentMouseDown(event) {
    isDragging = true;
}

function onDocumentMouseMove(event) {
    if (isDragging) {
        var deltaMove = {
            x: event.offsetX - previousMousePosition.x,
            y: event.offsetY - previousMousePosition.y
        };

        var deltaRotationQuaternion = new THREE.Quaternion()
            .setFromEuler(new THREE.Euler(
                0,
                toRadians(deltaMove.x * 1),
                0,
                'XYZ'
            ));

        cameramen.quaternion.multiplyQuaternions(deltaRotationQuaternion, cameramen.quaternion);
    }

    previousMousePosition = {
        x: event.offsetX,
        y: event.offsetY
    };
}

function onDocumentMouseUp(event) {
    isDragging = false;
}

function toRadians(angle) {
    return angle * (Math.PI / 180);
}

var camaraPerspetiva = new THREE.PerspectiveCamera(25, 4/3, 0.1, 100);
var textura = new THREE.TextureLoader().load( './Images/parede.jpg');
var textura2 = new THREE.TextureLoader().load( './Images/sofa.jpg');
var textura2b = new THREE.TextureLoader().load( './Images/sofa.jpg');
var textura2c = new THREE.TextureLoader().load( './Images/sofa.jpg');
var textura3 = new THREE.TextureLoader().load( './Images/moveltv.jpg');
var textura3b = new THREE.TextureLoader().load( './Images/moveltv2.jpg');
var textura4= new THREE.TextureLoader().load( './Images/tapete.png');
var textura5= new THREE.TextureLoader().load( './Images/funchal.png');
var textura5b= new THREE.TextureLoader().load( './Images/funchal2.jpg');
var textura6= new THREE.TextureLoader().load( './Images/paredetv.png');
var textura7 = new THREE.TextureLoader().load( './Images/telhado.jpg');
var textura8 = new THREE.TextureLoader().load( './Images/wc.jpg');
var textura9 = new THREE.TextureLoader().load( './Images/wcchao.jpg');
var textura10 = new THREE.TextureLoader().load( './Images/parquet.png');
var textura11 = new THREE.TextureLoader().load( './Images/wc2.png');
var textura11b = new THREE.TextureLoader().load( './Images/wc2b.png');
var textura12 = new THREE.TextureLoader().load( './Images/paredeportawc.png');
var textura13 = new THREE.TextureLoader().load( './Images/wc3.png');
var textura14 = new THREE.TextureLoader().load( './Images/paredesalawc.png');
var textura14b = new THREE.TextureLoader().load( './Images/paredesalawc2.png');
var textura15 = new THREE.TextureLoader().load( './Images/paredecozinha.png');
var textura16 = new THREE.TextureLoader().load( './Images/terra.jpg');
var textura17 = new THREE.TextureLoader().load( './Images/planta.png');
var textura18 = new THREE.TextureLoader().load( './Images/paredeentrada.png');
var textura19 = new THREE.TextureLoader().load( './Images/planta2.png');
var textura20 = new THREE.TextureLoader().load( './Images/porta.png');
var textura21 = new THREE.TextureLoader().load( './Images/porta2.png');
var textura22 = new THREE.TextureLoader().load( './Images/cama.png');
const maptexture = new THREE.TextureLoader().load('./Images/envmap.jpg');
maptexture.mapping = THREE.EquirectangularReflectionMapping;
textura2b.wrapS = THREE.RepeatWrapping;
textura2b.wrapT = THREE.RepeatWrapping;
textura2b.repeat.set( 3, 2 );
textura2c.wrapS = THREE.RepeatWrapping;
textura2c.wrapT = THREE.RepeatWrapping;
textura2c.repeat.set( 2, 1 );
textura3.wrapS = THREE.RepeatWrapping;
textura3.wrapT = THREE.RepeatWrapping;
textura3.repeat.set( 3, 1 );
textura8.wrapS = THREE.RepeatWrapping;
textura8.wrapT = THREE.RepeatWrapping;
textura8.repeat.set( 4, 4 );
textura22.wrapS = THREE.RepeatWrapping;
textura22.wrapT = THREE.RepeatWrapping;
textura22.repeat.set( 0.6, 1 );
cena.background = textura5;
var geometriaCubo = new THREE.BoxGeometry(1, 1, 1);
var geometry = new THREE.PlaneGeometry(15, 12);
var geometryb = new THREE.PlaneGeometry(16.2, 14.2);
var geometryc = new THREE.PlaneGeometry(45, 10);
var geometry2 = new THREE.PlaneGeometry(5, 5);
var geometry2b = new THREE.PlaneGeometry(7, 5);
var geometry2c = new THREE.PlaneGeometry(12, 5);
var geometry3 = new THREE.PlaneGeometry(15, 5);
var geometryWC = new THREE.PlaneGeometry(5, 5); //a geometria do wc é toda ela igual
var geometryWC2 = new THREE.PlaneGeometry(7, 5.5); //exceto a parede da vista de fora
var geometryWC3 = new THREE.PlaneGeometry(10, 8); //telhado visto do wc
var geometrymadeira = new THREE.SphereGeometry(30, 30, 30);
var material = new THREE.MeshStandardMaterial({
    color: 16777215,
    roughness: 1,
    metalness: 0.9,
    emissive: 0,
    envMapIntensity: 1,
    side: 2,
    depthFunc: 3,
    depthTest: true,
    depthWrite: false,
    colorWrite: true,
    stencilWrite: false,
    stencilWriteMask: 255,
    stencilFunc: 519,
    stencilRef: 0,
    stencilFuncMask: 255,
    stencilFail: 7680,
    stencilZFail: 7680,
    stencilZPass: 7680,
    map: textura18
});
var materialb = new THREE.MeshStandardMaterial({
  color: 0xa6a6a6,
  roughness: 1,
  metalness: 0.9,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680
});
var material2 = new THREE.MeshStandardMaterial({
  color: 16777215,
  roughness: 0.9,
  metalness: 0.8,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura10
});
var material3 = new THREE.MeshStandardMaterial({ //parede wc porta (vista da sala)
  color: 16777215,
  roughness: 1,
  metalness: 0.9,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura12,
  alphaTest: 0.5
});
var material3b = new THREE.MeshStandardMaterial({ //parede wc (vista da sala)
  color: 16777215,
  roughness: 1,
  metalness: 0.9,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura14
});
var material3c = new THREE.MeshStandardMaterial({ //parede sala cozinha
  color: 16777215,
  roughness: 1,
  metalness: 0.9,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: false,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura15,
  alphaTest: 0.5
});
var material4 = new THREE.MeshStandardMaterial({
  color: 16777215,
  roughness: 1,
  metalness: 0.9,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: false,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura6,
  alphaTest: 0.5
});
var materialmadeira = new THREE.MeshBasicMaterial({
  color: 16777215,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura5
});
var materialWC = new THREE.MeshLambertMaterial({ //chão wc
  color: 16777215,
  side: 1,
  map: textura9,
  envMap: maptexture
});
var materialWC2 = new THREE.MeshStandardMaterial({ //teto wc
  color: 0xffffff,
  roughness: 1,
  metalness: 0.9,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
});
var materialWC3 = new THREE.MeshStandardMaterial({ //paredes do wc iguais
  color: 0xffffff,
  roughness: 0.7,
  metalness: 0.95,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura8,
  envMap: textura8,
  envMapIntensity: 1
});
var materialWC4 = new THREE.MeshStandardMaterial({ //parede wc com a porta
  color: 16777215,
  roughness: 0.7,
  metalness: 0.95,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura13,
  alphaTest: 0.5
});
var materialWC5 = new THREE.MeshStandardMaterial({ //parede exterior vista do wc
  color: 0xffffff,
  roughness: 1,
  metalness: 0,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura,
});
var materialWC6 = new THREE.MeshStandardMaterial({ //parede exterior vista do wc
  color: 0xffffff,
  roughness: 1,
  metalness: 0,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura7
});
var materialWC7 = new THREE.MeshStandardMaterial({ //parede do WC com janela
  color: 0xffffff,
  roughness: 0.7,
  metalness: 0.85,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  transparent: true,
  alphaTest: 0.1,
  opacity:1,
  map: textura11
});
var materialWC7b = new THREE.MeshStandardMaterial({ //parede do WC com janela (vista de fora)
  color: 0xffffff,
  roughness: 1,
  metalness: 0,
  emissive: 0,
  envMapIntensity: 1,
  side: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  transparent: true,
  alphaTest: 0.1,
  opacity:1,
  map: textura11b
});



var geometriatv = new THREE.BoxGeometry(2.5,0.58,0.8);
var geometriatv2 = new THREE.BoxGeometry(0.08,0.26,0.08);
var geometriatv3 = new THREE.BoxGeometry(1.9,1.3,0.02);
var geometriatv4 = new THREE.CapsuleGeometry(0.2,-0.06,30);
var geometriacandeeiro = new THREE.SphereGeometry(0.4,30,30);
var geometriacandeeiro2 = new THREE.CylinderGeometry(0.01,0.03,1,50);
var geometriasofa = new THREE.BoxGeometry(2.8,0.6,1);
var geometriasofa2 = new THREE.CylinderGeometry(0.2,0.2,1);
var geometriasofa3 = new THREE.CylinderGeometry(0.2,0.2,1);
var geometriasofa4 = new THREE.CapsuleGeometry(1,1,4,30,30);
var geometriasofa5 = new THREE.CapsuleGeometry(1,1,4,30,30);
var geometriatapete = new THREE.CircleGeometry(1,32);
var geometriapernamesa = new THREE.CylinderGeometry(0.05,0.05, 1.5);
var geometriavidromesa = new THREE.BoxGeometry(4,0.02,1.67);
var geometriacadeira= new THREE.CapsuleGeometry(1,1,30,30); //assento
var geometriacadeira2 = new THREE.CapsuleGeometry(1,1,30,30); //dos braços
var geometriacadeira3 = new THREE.BoxGeometry(0.2,1,0.1); //segurar o encosto
var geometriacadeira4 = new THREE.CylinderGeometry(0.05,0.1,1.4,30); //pernas da cadeira
var geometriaporta = new THREE.BoxGeometry(1.7,4,0.1);
var geometriaporta2 = new THREE.BoxGeometry(4.3,0.25,0.18);
var geometriaporta3 = new THREE.BoxGeometry(1.68,0.3,0.18);
var geometriavideo = new THREE.PlaneGeometry(1, 1);
const points = [];
for ( let i = 0; i < 10; ++ i ) {

	points.push( new THREE.Vector2( Math.sin( i * 0.2 ) * 3 + 3, ( i - 5 ) * .8 ) );

}

const segments =  4;

function createBoxWithRoundedEdges( width, height, depth, radius0, smoothness ) {
  let shape = new THREE.Shape();
  let eps = 0.00001;
  let radius = radius0 - eps;
  shape.absarc( eps, eps, eps, -Math.PI / 2, -Math.PI, true );
  shape.absarc( eps, height -  radius * 2, eps, Math.PI, Math.PI / 2, true );
  shape.absarc( width - radius * 2, height -  radius * 2, eps, Math.PI / 2, 0, true );
  shape.absarc( width - radius * 2, eps, eps, 0, -Math.PI / 2, true );
  var geometriacama = new THREE.ExtrudeGeometry( shape, {
    amount: depth - radius0 * 2,
    bevelEnabled: true,
    bevelSegments: smoothness * 2,
    steps: 1,
    bevelSize: radius,
    bevelThickness: radius0,
    curveSegments: smoothness
  });
  
  geometriacama.center();
  
  return geometriacama;
}
var geometriacama2 = new THREE.BoxGeometry(0.05,0.8,1.3);
var geometriacama3 = new THREE.CapsuleGeometry(1,1,30,30);
var geometriacama4 = new THREE.BoxGeometry(1,1,1);
var geometriacama5 = new THREE.CylinderGeometry(1,1,1,30);
var geometriavaso = new THREE.LatheGeometry(points, segments);
var geometriavaso2 = new THREE.PlaneGeometry(1,1);

var materialtv = new THREE.MeshStandardMaterial({
    color: 7356969,
    roughness: 1,
    metalness: 0,
    emissive: 0,
    envMapIntensity: 1,
    depthFunc: 3,
    depthTest: true,
    depthWrite: true,
    colorWrite: true,
    stencilWrite: false,
    stencilWriteMask: 255,
    stencilFunc: 519,
    stencilRef: 0,
    stencilFuncMask: 255,
    stencilFail: 7680,
    stencilZFail: 7680,
    stencilZPass: 7680,
    map: textura3
});
var materialtv2 = new THREE.MeshStandardMaterial({
    color: 7356969,
    roughness: 1,
    metalness: 0,
    emissive: 0,
    envMapIntensity: 1,
    depthFunc: 3,
    depthTest: true,
    depthWrite: true,
    colorWrite: true,
    stencilWrite: false,
    stencilWriteMask: 255,
    stencilFunc: 519,
    stencilRef: 0,
    stencilFuncMask: 255,
    stencilFail: 7680,
    stencilZFail: 7680,
    stencilZPass: 7680,
    map: textura3b
});
var materialtv3 = new THREE.MeshStandardMaterial({
    color: 0,
    roughness: 1,
    metalness: 0,
    emissive: 0,
    envMapIntensity: 1,
    depthFunc: 3,
    depthTest: true,
    depthWrite: true,
    colorWrite: true,
    stencilWrite: false,
    stencilWriteMask: 255,
    stencilFunc: 519,
    stencilRef: 0,
    stencilFuncMask: 255,
    stencilFail: 7680,
    stencilZFail: 7680,
    stencilZPass: 7680
});
var materialcandeeiro = new THREE.MeshStandardMaterial({
    color: 16767633,
    roughness: 1,
    metalness: 0.5,
    emissive: 0,
    envMapIntensity: 1,
    depthFunc: 3,
    depthTest: true,
    depthWrite: true,
    colorWrite: true,
    stencilWrite: false,
    stencilWriteMask: 255,
    stencilFunc: 519,
    stencilRef: 0,
    stencilFuncMask: 255,
    stencilFail: 7680,
    stencilZFail: 7680,
    stencilZPass: 7680
});
var materialcandeeiro2 = new THREE.MeshStandardMaterial({
    color: 6123632,
    roughness: 1,
    metalness: 0,
    emissive: 0,
    envMapIntensity: 1,
    depthFunc: 3,
    depthTest: true,
    depthWrite: true,
    colorWrite: true,
    stencilWrite: false,
    stencilWriteMask: 255,
    stencilFunc: 519,
    stencilRef: 0,
    stencilFuncMask: 255,
    stencilFail: 7680,
    stencilZFail: 7680,
    stencilZPass: 7680
});
var materialsofa = new THREE.MeshStandardMaterial({
    color: 16777215,
    roughness: 1,
    metalness: 0,
    emissive: 0,
    envMapIntensity: 1,
    depthFunc: 3,
    depthTest: true,
    depthWrite: true,
    colorWrite: true,
    stencilWrite: false,
    stencilWriteMask: 255,
    stencilFunc: 519,
    stencilRef: 0,
    stencilFuncMask: 255,
    stencilFail: 7680,
    stencilZFail: 7680,
    stencilZPass: 7680,
    map: textura2
});
var materialsofa2 = new THREE.MeshStandardMaterial({
  color: 16777215,
  roughness: 1,
  metalness: 0,
  emissive: 0,
  envMapIntensity: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura2b
});
var materialsofa3 = new THREE.MeshStandardMaterial({
  color: 16777215,
  roughness: 1,
  metalness: 0,
  emissive: 0,
  envMapIntensity: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura2c
});
var materialtapete = new THREE.MeshStandardMaterial({
  color: 16777215,
  roughness: 1,
  metalness: 0.5,
  emissive: 0,
  envMapIntensity: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura4
});
var materialpernamesa = new THREE.MeshStandardMaterial({
  color: 0xb8b8b8,
  roughness: 0.4,
  metalness: 0.9,
  emissive: 0,
  envMapIntensity: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680
});
var materialvidromesa = new THREE.MeshLambertMaterial({
  color: 0xb8b8b8,
  transparent: true,
  opacity:0.5,
  envMap: maptexture,
  alphaTest: 0.5
});
var materialcadeira = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 1,
  metalness: 0.2,
  emissive: 0,
  envMapIntensity: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura2
});
var materialcadeira2 = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 1,
  metalness: 0.7,
  emissive: 0,
  envMapIntensity: 1,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680
});
var materialvaso = new THREE.MeshStandardMaterial({
  color: 0xa6a6a6,
  roughness: 1,
  metalness: 0.7,
  emissive: 0,
  envMapIntensity: 1,
  side: THREE.FrontSide,
  depthFunc: 3,
  depthTest: true,
  depthWrite: false,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680
});
var materialvaso2 = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 1,
  metalness: 0.7,
  emissive: 0,
  envMapIntensity: 1,
  side: THREE.FrontSide,
  depthFunc: 3,
  depthTest: true,
  depthWrite: false,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura16
});
var materialvaso3 = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 1,
  metalness: 0.7,
  emissive: 0,
  envMapIntensity: 1,
  side: THREE.FrontSide,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura17,
  alphaTest: 0.5
});
var materialvaso4 = new THREE.MeshStandardMaterial({
  color: 0xa6a6a6,
  roughness: 1,
  metalness: 0.7,
  emissive: 0,
  envMapIntensity: 1,
  side: THREE.FrontSide,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura19,
  alphaTest: 0.5
});
var materialporta = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 1,
  metalness: 0.7,
  emissive: 0,
  envMapIntensity: 1,
  side: THREE.FrontSide,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura20,
  alphaTest: 0.5
});
var materialporta2 = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 1,
  metalness: 0.7,
  emissive: 0,
  envMapIntensity: 1,
  side: THREE.FrontSide,
  depthFunc: 3,
  depthTest: true,
  depthWrite: true,
  colorWrite: true,
  stencilWrite: false,
  stencilWriteMask: 255,
  stencilFunc: 519,
  stencilRef: 0,
  stencilFuncMask: 255,
  stencilFail: 7680,
  stencilZFail: 7680,
  stencilZPass: 7680,
  map: textura21
});
var materialvideo = new THREE.MeshStandardMaterial({ color: 0x000000 });
var materialcama = new THREE.MeshStandardMaterial( {
  color: 0xa6a6a6,
  metalness: 0.5,
  roughness: 1,
  map: textura22
} );
var materialcama2 = new THREE.MeshStandardMaterial( {
  color: 0x858585,
  metalness: 0.5,
  roughness: 1
} );
var materialcama3 = new THREE.MeshStandardMaterial( {
  color: 0xffffff,
  metalness: 0.8,
  roughness: 1
} );

const duration = 10;
const clock = new THREE.Clock();

// Função para atualizar continuamente a cor do candeeiro da mesinha de cabeceira, juntamente com a cor da luz do mesmo
function updateMaterialColor() {
  const elapsedTime = clock.getElapsedTime();

  const t = (elapsedTime % duration) / duration;

  const hue = t;

  const color = new THREE.Color().setHSL(hue, 1, 0.5);

  materialcama3.emissive.copy(color);
  materialcama3.color.copy(color);
  light4.color.copy(color);
}

const cameramen = new THREE.PerspectiveCamera(
  65, // fov
  1.743810548977395, // aspect
  0.1, // near
  2000 // far
);
cameramen.position.set(6.65, 3.888, 5.4);
cameramen.up.set(0, 1, 0);
cameramen.lookAt(0, 0, 0);
const cameramen2 = new THREE.OrthographicCamera(
    200/10, // left
    -200/10, // right
    -100/10, // top
    100/10, // bottom
    0.1, // near
    1000 // far
);
cameramen2.position.set(0, 10, 0);
cameramen2.lookAt(new THREE.Vector3(0, 0, 0));

var light = new THREE.PointLight( 0xffda91, 1, 50); //PointLight do candeeiro de teto da sala
light.position.set( 0, 4, 0 );
light.castShadow=true;
light.shadow.mapSize.width = 512;
light.shadow.mapSize.height = 512;
light.shadow.camera.near = 0.5;
light.shadow.camera.far = 500;
light.shadow.radius= 5;

var light2 = new THREE.PointLight( 0xffda91, 0.5, 50);  //um pequeno ponto de luz que só serve para tornar as sombras menos escuras...
light2.position.set( 0, 4, 0 );

var light3 = new THREE.PointLight( 0xfcfaf6, 0.9, 50);  //luz wc
light3.position.set( -10, 4.9, 3 );
light3.castShadow=true;
light3.shadow.radius= 5;

var light4 = new THREE.PointLight( 0xffda91, 2, 3); //PointLight do candeeiro da mesinha de cabeceira
light4.position.set( -7.18, 1.2, -0.7 );
light4.castShadow=true;
light4.shadow.mapSize.width = 256;
light4.shadow.mapSize.height = 256;
light4.shadow.camera.near = 0.5;
light4.shadow.camera.far = 500;
light4.shadow.radius= 10;

var ambientlight = new THREE.AmbientLight( 0xfdfbd3, 0.35 );  //luz ambiente, que não é uniforme em todos os objetos por causa das propriedades de metal destes

var directionalLight = new THREE.DirectionalLight( 0xfdfbd3, 3 ); //A luz do Sol
directionalLight.position.set(11,6,-10);
directionalLight.castShadow=true;
directionalLight.shadow.bias= 0.00009;
const d = 15;
directionalLight.shadow.camera.left = - d;
directionalLight.shadow.camera.right = d;
directionalLight.shadow.camera.top = d;
directionalLight.shadow.camera.bottom = - d;
directionalLight.shadow.mapSize.width = 1024;
directionalLight.shadow.mapSize.height = 1024;

var spotLight = new THREE.SpotLight( 0xffda91, 1, 0, 0.7, 1, 1); //um foco de luz a partir da cozinha
spotLight.position.set(6.7,4.5,3);
spotLight.castShadow=true;

function simulateSunMovement(light, duration) { //O movimento aparente da luz solar, seguindo uma curva de Bézier, que simula exatamente o movimento do Sol ao longo do dia,
  var startAzimuth = 110 * (Math.PI / 180);                                                                                        //a partir do Funchal, no dia 8 de Abril.
  var mediumAzimuth = 290 * (Math.PI / 180);    //Foi alterado o azimute do nascer, culminar e por-do-sol, para não alterar toda a rotação do apartamento, câmara e cena no geral.
  var endAzimuth = 470 * (Math.PI / 180);       //De qualquer forma, os pontos cardeais não são alinhados com as paredes do apartamento, para tornar o movimento da luz solar,
  var startHeight = -Math.tan(56 * (Math.PI / 180)) * d;                                                                                 //ao longo do dia, mais interessante.
  var mediumHeight = Math.tan(64.6 * (Math.PI / 180)) * d;
  var endHeight = -Math.tan(56 * (Math.PI / 180)) * d;
  var startTime = Date.now();

  function animate() {
    var elapsedTime = Date.now() + 10000 - startTime;
    var t = elapsedTime / (duration * 5000);
    var azimuth, height, intensity;

    if (t < 0.5) {
      var curveT = 2 * t; // Parâmetro para a curva de altura entre os pontos de início e médio
      azimuth = startAzimuth + (mediumAzimuth - startAzimuth) * (t / 0.5);
      height = startHeight + (mediumHeight - startHeight) * (curveT * curveT * (3 - 2 * curveT)); // Curva de altura para suavizar o movimento
      intensity = 2 * (t / 0.5);
      materialmadeira.map=textura5;
      meshApartamento7.rotation.set(-0.1,1.7,0);

    } else {
      var curveT = 2 * (t - 0.5); // Parâmetro para a curva de altura entre os pontos médio e final
      azimuth = mediumAzimuth + (endAzimuth - mediumAzimuth) * ((t - 0.5) / 0.5);
      height = mediumHeight + (endHeight - mediumHeight) * (curveT * curveT * (3 - 2 * curveT)); // Curva de altura para suavizar o movimento
      intensity = 2 / (t / 0.5);
      materialmadeira.map=textura5;
      meshApartamento7.rotation.set(-0.1,1.7,0);

    }
    if (t < 0.25) {
      var curveT = 2 * t; // Parâmetro para a curva de altura entre os pontos de início e médio
      azimuth = startAzimuth + (mediumAzimuth - startAzimuth) * (t / 0.5);
      height = startHeight + (mediumHeight - startHeight) * (curveT * curveT * (3 - 2 * curveT)); // Curva de altura para suavizar o movimento
    } if (t < 0.228) {
      intensity=0;
      materialmadeira.map=textura5b;
      meshApartamento7.rotation.set(0,3,0);
    }
    if (t > 0.778) {
      intensity=0;
      materialmadeira.map=textura5b;
      meshApartamento7.rotation.set(0,3,0);
    }


    light.position.x = Math.cos(azimuth) * d;
    light.intensity = intensity;
    light.position.y = height;
    light.position.z = Math.sin(azimuth) * d;

    if (elapsedTime < duration * 5000) {
      requestAnimationFrame(animate);
    }
  }

  animate();
}
function changeDirectionalLightColorGradually(directionalLight) { //as cores da luz solar, ao longo do dia
  const initialColor = 0xffb026;
  const middleColor = 0xfdfbd3;
  const finalColor = 0xff4d00;
  const duration = 32000;

  let currentColor = new THREE.Color(initialColor);
  let startTime = performance.now();
  let currentTime = 0;

  const animateGradually = () => {
    currentTime = performance.now() - startTime;

    if (currentTime <= 7000) {
      const t = currentTime / 7000;
      currentColor.lerpColors(new THREE.Color(initialColor), new THREE.Color(middleColor), t);
    } else if (currentTime <= 26000) {
      currentColor.set(middleColor);
    } else if (currentTime <= duration) {
      const t2 = (currentTime - 26000) / 5000;
      currentColor.lerpColors(new THREE.Color(middleColor), new THREE.Color(finalColor), t2);
    }

    directionalLight.color.copy(currentColor);

    if (currentTime < duration) {
      requestAnimationFrame(animateGradually);
    }
  };

  animateGradually();
}


var meshApartamento = new THREE.Mesh(geometry, materialb); //teto da sala
var meshApartamentob = new THREE.Mesh(geometryb, material); //sombras do teto da sala por causa do sol (para impedir shadow acne -> manter material.side=1; sem alterar shadow bias)
var meshApartamentoc = new THREE.Mesh(geometryc, material); //sombras da parede da sala que tem a porta de entrada do apartamento, mais uma vez, por causa do sol (poente)
var meshApartamento2 = new THREE.Mesh(geometry, material2); //chão da sala
var meshApartamento3 = new THREE.Mesh(geometry2, material3); //parede que tem a porta do wc, vista da sala
var meshApartamento3b = new THREE.Mesh(geometry2b, material3b); //parede da sala atrás da cama
var meshApartamento4 = new THREE.Mesh(geometry2c, material3c); //parede da sala de jantar/cozinha, com janela
var meshApartamento5 = new THREE.Mesh(geometry3, material); //parede da sala que tem a porta de entrada do apartamento
var meshApartamento6 = new THREE.Mesh(geometry3, material4);  //parede da sala atrás da televisão, com duas janelas
var meshApartamentoWC = new THREE.Mesh(geometryWC, materialWC);    //chão
var meshApartamentoWC2 = new THREE.Mesh(geometryWC, materialWC2); //teto
var meshApartamentoWC3 = new THREE.Mesh(geometryWC, materialWC3); //1 de 2 paredes iguais... materialWC3; parede da sanita
var meshApartamentoWC3b = new THREE.Mesh(geometryWC, material); //parede invisível para sombras, atrás da sanita, por causa do sol nascente
var meshApartamentoWC4 = new THREE.Mesh(geometryWC, materialWC7); //parede da janela
var meshApartamentoWC4b = new THREE.Mesh(geometryWC, materialWC7b); //parede da janela de fora
var meshApartamentoWC5 = new THREE.Mesh(geometryWC, materialWC3); // 2 de 2 paredes iguais... materialWC3; parede do WC contrária à janela
var meshApartamentoWC6 = new THREE.Mesh(geometryWC, materialWC4); //parede diferente com a porta do wc
var meshApartamentoWC7 = new THREE.Mesh(geometryWC2, materialWC5); //parede exterior, de cimento, é a parede da sala vista da janela do wc
var meshApartamentoWC7b = new THREE.Mesh(geometryWC2, material); //parede atrás da cama, invisível, com a finalidade de criar sombras por causa do sol...
var meshApartamentoWC8 = new THREE.Mesh(geometryWC3, materialWC6); //telhado exterior (meramente decorativo)
var meshApartamento7 = new THREE.Mesh(geometrymadeira, materialmadeira); //skybox numa esfera
var meshTv = new THREE.Mesh(geometriatv, materialtv);
var meshTv2 = new THREE.Mesh(geometriatv2, materialtv2);
var meshTv3 = new THREE.Mesh(geometriatv2, materialtv2);
var meshTv4 = new THREE.Mesh(geometriatv2, materialtv2);
var meshTv5 = new THREE.Mesh(geometriatv2, materialtv2);
var meshTv6 = new THREE.Mesh(geometriatv3, materialtv3);
var meshTv7 = new THREE.Mesh(geometriatv4, materialtv3);
var meshcandeeiro = new THREE.Mesh(geometriacandeeiro, materialcandeeiro);
var meshcandeeiro2 = new THREE.Mesh(geometriacandeeiro2, materialcandeeiro2);
var meshsofa = new THREE.Mesh(geometriasofa, materialsofa3);
var meshsofa2 = new THREE.Mesh(geometriasofa2, materialsofa);
var meshsofa3 = new THREE.Mesh(geometriasofa3, materialsofa);
var meshsofa4 = new THREE.Mesh(geometriasofa4, materialsofa2);
var meshsofa5 = new THREE.Mesh(geometriasofa5, materialsofa);
var meshsofa6 = new THREE.Mesh(geometriasofa5, materialsofa);
var meshsofa7 = new THREE.Mesh(geometriasofa5, materialsofa);
var meshtapete = new THREE.Mesh(geometriatapete, materialtapete);
var meshpernamesa = new THREE.Mesh(geometriapernamesa, materialpernamesa);
var meshpernamesa2 = new THREE.Mesh(geometriapernamesa, materialpernamesa);
var meshpernamesa3 = new THREE.Mesh(geometriapernamesa, materialpernamesa);
var meshpernamesa4 = new THREE.Mesh(geometriapernamesa, materialpernamesa);
var meshvidromesa = new THREE.Mesh(geometriavidromesa, materialvidromesa);

var meshcadeira = new THREE.Mesh(geometriacadeira, materialcadeira); //assento cadeira
var meshcadeirab = new THREE.Mesh(geometriacadeira, materialcadeira); //encosto cadeira
var meshcadeira2 = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços cadeira
var meshcadeira2b = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços 2
var meshcadeira3 = new THREE.Mesh(geometriacadeira3, materialcadeira2); //segurar
var meshcadeira4 = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas
var meshcadeira4b = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 2
var meshcadeira4c = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 3
var meshcadeira4d = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 4

var meshbcadeira = new THREE.Mesh(geometriacadeira, materialcadeira); //assento cadeira
var meshbcadeirab = new THREE.Mesh(geometriacadeira, materialcadeira); //encosto cadeira
var meshbcadeira2 = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços cadeira
var meshbcadeira2b = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços 2
var meshbcadeira3 = new THREE.Mesh(geometriacadeira3, materialcadeira2); //segurar
var meshbcadeira4 = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas
var meshbcadeira4b = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 2
var meshbcadeira4c = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 3
var meshbcadeira4d = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 4

var meshccadeira = new THREE.Mesh(geometriacadeira, materialcadeira); //assento cadeira
var meshccadeirab = new THREE.Mesh(geometriacadeira, materialcadeira); //encosto cadeira
var meshccadeira2 = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços cadeira
var meshccadeira2b = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços 2
var meshccadeira3 = new THREE.Mesh(geometriacadeira3, materialcadeira2); //segurar
var meshccadeira4 = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas
var meshccadeira4b = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 2
var meshccadeira4c = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 3
var meshccadeira4d = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 4

var meshdcadeira = new THREE.Mesh(geometriacadeira, materialcadeira); //assento cadeira
var meshdcadeirab = new THREE.Mesh(geometriacadeira, materialcadeira); //encosto cadeira
var meshdcadeira2 = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços cadeira
var meshdcadeira2b = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços 2
var meshdcadeira3 = new THREE.Mesh(geometriacadeira3, materialcadeira2); //segurar
var meshdcadeira4 = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas
var meshdcadeira4b = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 2
var meshdcadeira4c = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 3
var meshdcadeira4d = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 4

var meshecadeira = new THREE.Mesh(geometriacadeira, materialcadeira); //assento cadeira
var meshecadeirab = new THREE.Mesh(geometriacadeira, materialcadeira); //encosto cadeira
var meshecadeira2 = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços cadeira
var meshecadeira2b = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços 2
var meshecadeira3 = new THREE.Mesh(geometriacadeira3, materialcadeira2); //segurar
var meshecadeira4 = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas
var meshecadeira4b = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 2
var meshecadeira4c = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 3
var meshecadeira4d = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 4

var meshfcadeira = new THREE.Mesh(geometriacadeira, materialcadeira); //assento cadeira
var meshfcadeirab = new THREE.Mesh(geometriacadeira, materialcadeira); //encosto cadeira
var meshfcadeira2 = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços cadeira
var meshfcadeira2b = new THREE.Mesh(geometriacadeira2, materialcadeira); //braços 2
var meshfcadeira3 = new THREE.Mesh(geometriacadeira3, materialcadeira2); //segurar
var meshfcadeira4 = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas
var meshfcadeira4b = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 2
var meshfcadeira4c = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 3
var meshfcadeira4d = new THREE.Mesh(geometriacadeira4, materialcadeira2);  //pernas 4

var meshvaso = new THREE.Mesh(geometriavaso, materialvaso);
var meshvaso2 = new THREE.Mesh(geometriavaso2, materialvaso2);
var meshvaso3 = new THREE.Mesh(geometriavaso2, materialvaso3);
var meshbvaso = new THREE.Mesh(geometriavaso, materialvaso);
var meshbvaso2 = new THREE.Mesh(geometriavaso2, materialvaso2);
var meshbvaso3 = new THREE.Mesh(geometriavaso2, materialvaso4);
var meshporta = new THREE.Mesh(geometriaporta, materialporta);
var meshporta2 = new THREE.Mesh(geometriaporta2, materialporta2);
var meshporta2b = new THREE.Mesh(geometriaporta2, materialporta2);
var meshporta3 = new THREE.Mesh(geometriaporta3, materialporta2);
var meshvideo = new THREE.Mesh(geometriavideo, materialvideo);
var meshcama = new THREE.Mesh( createBoxWithRoundedEdges( 1.8, 0.45, 1, 1/9, 30 ), materialcama );
var meshcama2 = new THREE.Mesh(geometriacama2, materialtv);
var meshcama3 = new THREE.Mesh(geometriacama3, materialcama2);
var meshcama4 = new THREE.Mesh(geometriacama3, materialcama2);
var meshcama5 = new THREE.Mesh(geometriacama4, materialtv);
var meshcama6 = new THREE.Mesh(geometriacama4, materialtv);
var meshcama7 = new THREE.Mesh(geometriacama5, materialcama3);

meshApartamento.position.set(0,5,0);
meshApartamento.rotation.set(-Math.PI/2,0,0);
meshApartamentob.position.set(0.1,5.1,-0.1);
meshApartamentob.rotation.set(-Math.PI/2,0,0);
meshApartamentoc.position.set(10,2,6);
meshApartamentoc.rotation.set(0,Math.PI+0.03,0);
meshApartamento2.position.set(0,0.0,0);
meshApartamento2.rotation.set(Math.PI/2,0,0);
meshApartamento3.position.set(-7.5,2.5,3.5);
meshApartamento3.rotation.set(0,-Math.PI/2,0);
meshApartamento3b.position.set(-7.5,2.5,-2.5);
meshApartamento3b.rotation.set(0,-Math.PI/2,0);
meshApartamento4.position.set(7.5,2.5,0);
meshApartamento4.rotation.set(0,Math.PI/2,0);
meshApartamento5.position.set(0,2.5,6);
meshApartamento5.rotation.set(0,0,0);
meshApartamento6.position.set(0,2.5,-6);
meshApartamento6.rotation.set(0,Math.PI,0);
meshApartamento7.position.set(0,0,-11.5);
meshApartamento7.rotation.set(-0.1,1.7,0);

meshApartamentoWC.position.set(-10,0,3.5);
meshApartamentoWC.rotation.set(Math.PI/2,0,0);
meshApartamentoWC2.position.set(-10,5,3.5);
meshApartamentoWC2.rotation.set(-Math.PI/2,0,0);
meshApartamentoWC3.position.set(-12.5,2.5,3.5);
meshApartamentoWC3.rotation.set(0,-Math.PI/2,0);
meshApartamentoWC3b.scale.set(1,2,1);
meshApartamentoWC3b.position.set(-12.55,2.5,3.3);
meshApartamentoWC3b.rotation.set(0,Math.PI/2,0);
meshApartamentoWC4.position.set(-10.05,2.5,1);
meshApartamentoWC4.rotation.set(0,Math.PI,0);
meshApartamentoWC4b.position.set(-10,2.5,0.95);
meshApartamentoWC4b.rotation.set(0,0,0);
meshApartamentoWC5.position.set(-10,2.5,6);
meshApartamentoWC5.rotation.set(0,0,0);
meshApartamentoWC6.position.set(-7.57,2.5,3.5);
meshApartamentoWC6.rotation.set(0,Math.PI/2,0);
meshApartamentoWC7.position.set(-7.7,2.34,-2.5); //-7.7 por causa de sombras
meshApartamentoWC7.rotation.set(0,Math.PI/2,0);
meshApartamentoWC7b.scale.set(1.03,2); 
meshApartamentoWC7b.position.set(-7.6,2.34,-2.5);
meshApartamentoWC7b.rotation.set(0,-Math.PI/2,0);
meshApartamentoWC8.position.set(-12.5,0.28,-2.91);
meshApartamentoWC8.rotation.set(1.35,0,0);

meshTv.position.set(-0.36,0.412,-5.546197587825267);
meshTv2.position.set(-1.20,-0.3,0.359);
meshTv3.position.set(1.20,-0.3,0.359);
meshTv4.position.set(-1.20,-0.3,-0.359);
meshTv5.position.set(1.20,-0.3,-0.359);
meshTv6.position.set(0,1.12,0);
meshTv7.position.set(0,0.35,0);
meshcandeeiro.position.set(0,4,0);
meshcandeeiro2.position.set(0,0.5,0);
meshsofa.position.set(-0.36,0.3,-1);
meshsofa2.position.set(1.3,0.4,-0.05);
meshsofa2.rotation.set(1,1.55,0.58);
meshsofa3.position.set(-1.3,0.4,-0.05);
meshsofa3.rotation.set(1,1.55,0.58);
meshsofa4.position.set(0,0.532,0.5);
meshsofa4.scale.set(1.6,0.50,-0.26);
meshsofa5.position.set(0.8,0.35,-0.1);
meshsofa5.scale.set(0.4,-0.08,-0.38);
meshsofa6.position.set(0,0.35,-0.1);
meshsofa6.scale.set(0.4,-0.08,-0.38);
meshsofa7.position.set(-0.8,0.35,-0.1);
meshsofa7.scale.set(0.4,-0.08,-0.38);
meshtapete.position.set(-0.36,0.02,-3.45);
meshtapete.scale.set(1.74,1.74,1);
meshtapete.rotation.set(-Math.PI/2,0,0);
meshpernamesa.add(meshpernamesa2, meshpernamesa3, meshpernamesa4, meshvidromesa);
meshpernamesa.position.set(5,0.75,-1);
meshpernamesa2.position.set(0,0,1);
meshpernamesa3.position.set(3,0,0);
meshpernamesa4.position.set(3,0,1);
meshvidromesa.position.set(1.5,0.75,0.5);
meshpernamesa.rotation.set(0,Math.PI/2,0);
meshvaso.scale.set(0.1,0.1,0.1);
meshvaso.rotation.set(0,0.8,0);
meshvaso.position.set(1.8,0.4,-5.3);
meshvaso2.scale.set(8.38,8.38,8.38);
meshvaso2.rotation.set(-1.56,0,-0.785);
meshvaso2.position.set(0,3.2,0);
meshvaso3.scale.set(12,25,12);
meshvaso3.position.set(0,10,0);
meshvaso.add(meshvaso2, meshvaso3);
meshbvaso.scale.set(0.1,0.1,0.1);
meshbvaso.rotation.set(0,0.8,0);
meshbvaso.position.set(6.9,0.4,0.9);
meshbvaso2.scale.set(8.38,8.38,8.38);
meshbvaso2.rotation.set(-1.56,0,-0.785);
meshbvaso2.position.set(0,3.2,0);
meshbvaso3.scale.set(12,25,12);
meshbvaso3.position.set(0,12,0);
meshbvaso.add(meshbvaso2, meshbvaso3);
meshporta.rotation.set(0,Math.PI/2,0);
meshporta.position.set(-7.62,2,4.725);
meshporta2.rotation.set(Math.PI/2,Math.PI/2,0);
meshporta2.position.set(-7.54,2.15,5.7);
meshporta2b.rotation.set(Math.PI/2,Math.PI/2,0);
meshporta2b.position.set(-7.54,2.15,3.785);
meshporta3.rotation.set(0,Math.PI/2,0);
meshporta3.position.set(-7.54,4.15,4.75);
meshvideo.scale.set(1.88,1.28);
meshvideo.position.set(-0.36,1.53,-5.536);
meshcama.scale.setScalar( 2.15 );
meshcama.position.set(-5.5,0.5,-2.52);
meshcama.rotation.set(0,Math.PI,0);
meshcama2.position.set(0.878,0.15,0);
meshcama3.scale.set(0.05,0.1,0.2);
meshcama3.position.set(0.678,0.25,-0.25);
meshcama3.rotation.set(0,0,Math.PI/2);
meshcama4.scale.set(0.05,0.1,0.2);
meshcama4.position.set(0.678,0.25,0.25);
meshcama4.rotation.set(0,0,Math.PI/2);
meshcama5.scale.set(0.3,0.4,0.3);
meshcama5.position.set(0.77,-0.05,-0.85);
meshcama6.scale.set(0.3,0.4,0.3);
meshcama6.position.set(0.77,-0.05,0.85);
meshcama7.scale.set(0.03,0.2,0.03);
meshcama7.position.set(0.77,0.25,-0.85);





meshcadeira.scale.set(0.4,0.05,0.4); //assento
meshcadeira.position.set(5.5,1,-0.5);
meshcadeirab.position.set(0,12,1);
meshcadeirab.scale.set(1,0.10,10);
meshcadeirab.rotation.set(Math.PI/2,0,0); //encosto
meshcadeira2.scale.set(0.2,0.4,0.8); //braços
meshcadeira2.position.set(0.95,9,0.15);
meshcadeira2b.scale.set(0.2,0.4,0.8); //braços 2
meshcadeira2b.position.set(-0.95,9,0.15);
meshcadeira3.scale.set(1,3,0.7);
meshcadeira3.position.set(0,1,1);
meshcadeira4.scale.set(1.1,13,1.1);
meshcadeira4.position.set(-0.5,-10,-0.5);
meshcadeira4.rotation.set(0.01,0,-0.01);
meshcadeira4b.scale.set(1.1,13,1.1);
meshcadeira4b.position.set(0.5,-10,-0.5);
meshcadeira4b.rotation.set(0.01,0,0.01);
meshcadeira4c.scale.set(1.1,13,1.1);
meshcadeira4c.position.set(-0.5,-10,0.5);
meshcadeira4c.rotation.set(-0.01,0,-0.01);
meshcadeira4d.scale.set(1.1,13,1.1);
meshcadeira4d.position.set(0.5,-10,0.5);
meshcadeira4d.rotation.set(-0.01,0,0.01);

meshbcadeira.scale.set(0.4,0.05,0.4); //assento
meshbcadeira.position.set(5.5,1,-4.5);
meshbcadeira.rotation.set(Math.PI,0,Math.PI);
meshbcadeirab.position.set(0,12,1);
meshbcadeirab.scale.set(1,0.10,10);
meshbcadeirab.rotation.set(Math.PI/2,0,0); //encosto
meshbcadeira2.scale.set(0.2,0.4,0.8); //braços
meshbcadeira2.position.set(0.95,9,0.15);
meshbcadeira2b.scale.set(0.2,0.4,0.8); //braços 2
meshbcadeira2b.position.set(-0.95,9,0.15);
meshbcadeira3.scale.set(1,3,0.7);
meshbcadeira3.position.set(0,1,1);
meshbcadeira4.scale.set(1.1,13,1.1);
meshbcadeira4.position.set(-0.5,-10,-0.5);
meshbcadeira4.rotation.set(0.01,0,-0.01);
meshbcadeira4b.scale.set(1.1,13,1.1);
meshbcadeira4b.position.set(0.5,-10,-0.5);
meshbcadeira4b.rotation.set(0.01,0,0.01);
meshbcadeira4c.scale.set(1.1,13,1.1);
meshbcadeira4c.position.set(-0.5,-10,0.5);
meshbcadeira4c.rotation.set(-0.01,0,-0.01);
meshbcadeira4d.scale.set(1.1,13,1.1);
meshbcadeira4d.position.set(0.5,-10,0.5);
meshbcadeira4d.rotation.set(-0.01,0,0.01);

meshccadeira.scale.set(0.4,0.05,0.4); //assento
meshccadeira.position.set(6.3,1,-3.5);
meshccadeira.rotation.set(0,Math.PI/2,0);
meshccadeirab.position.set(0,12,1);
meshccadeirab.scale.set(1,0.10,10);
meshccadeirab.rotation.set(Math.PI/2,0,0); //encosto
meshccadeira2.scale.set(0.2,0.4,0.8); //braços
meshccadeira2.position.set(0.95,9,0.15);
meshccadeira2b.scale.set(0.2,0.4,0.8); //braços 2
meshccadeira2b.position.set(-0.95,9,0.15);
meshccadeira3.scale.set(1,3,0.7);
meshccadeira3.position.set(0,1,1);
meshccadeira4.scale.set(1.1,13,1.1);
meshccadeira4.position.set(-0.5,-10,-0.5);
meshccadeira4.rotation.set(0.01,0,-0.01);
meshccadeira4b.scale.set(1.1,13,1.1);
meshccadeira4b.position.set(0.5,-10,-0.5);
meshccadeira4b.rotation.set(0.01,0,0.01);
meshccadeira4c.scale.set(1.1,13,1.1);
meshccadeira4c.position.set(-0.5,-10,0.5);
meshccadeira4c.rotation.set(-0.01,0,-0.01);
meshccadeira4d.scale.set(1.1,13,1.1);
meshccadeira4d.position.set(0.5,-10,0.5);
meshccadeira4d.rotation.set(-0.01,0,0.01);

meshdcadeira.scale.set(0.4,0.05,0.4); //assento
meshdcadeira.position.set(6.3,1,-1.5);
meshdcadeira.rotation.set(0,Math.PI/2,0);
meshdcadeirab.position.set(0,12,1);
meshdcadeirab.scale.set(1,0.10,10);
meshdcadeirab.rotation.set(Math.PI/2,0,0); //encosto
meshdcadeira2.scale.set(0.2,0.4,0.8); //braços
meshdcadeira2.position.set(0.95,9,0.15);
meshdcadeira2b.scale.set(0.2,0.4,0.8); //braços 2
meshdcadeira2b.position.set(-0.95,9,0.15);
meshdcadeira3.scale.set(1,3,0.7);
meshdcadeira3.position.set(0,1,1);
meshdcadeira4.scale.set(1.1,13,1.1);
meshdcadeira4.position.set(-0.5,-10,-0.5);
meshdcadeira4.rotation.set(0.01,0,-0.01);
meshdcadeira4b.scale.set(1.1,13,1.1);
meshdcadeira4b.position.set(0.5,-10,-0.5);
meshdcadeira4b.rotation.set(0.01,0,0.01);
meshdcadeira4c.scale.set(1.1,13,1.1);
meshdcadeira4c.position.set(-0.5,-10,0.5);
meshdcadeira4c.rotation.set(-0.01,0,-0.01);
meshdcadeira4d.scale.set(1.1,13,1.1);
meshdcadeira4d.position.set(0.5,-10,0.5);
meshdcadeira4d.rotation.set(-0.01,0,0.01);

meshecadeira.scale.set(0.4,0.05,0.4); //assento
meshecadeira.position.set(4.7,1,-1.5);
meshecadeira.rotation.set(0,-Math.PI/2,0);
meshecadeirab.position.set(0,12,1);
meshecadeirab.scale.set(1,0.10,10);
meshecadeirab.rotation.set(Math.PI/2,0,0); //encosto
meshecadeira2.scale.set(0.2,0.4,0.8); //braços
meshecadeira2.position.set(0.95,9,0.15);
meshecadeira2b.scale.set(0.2,0.4,0.8); //braços 2
meshecadeira2b.position.set(-0.95,9,0.15);
meshecadeira3.scale.set(1,3,0.7);
meshecadeira3.position.set(0,1,1);
meshecadeira4.scale.set(1.1,13,1.1);
meshecadeira4.position.set(-0.5,-10,-0.5);
meshecadeira4.rotation.set(0.01,0,-0.01);
meshecadeira4b.scale.set(1.1,13,1.1);
meshecadeira4b.position.set(0.5,-10,-0.5);
meshecadeira4b.rotation.set(0.01,0,0.01);
meshecadeira4c.scale.set(1.1,13,1.1);
meshecadeira4c.position.set(-0.5,-10,0.5);
meshecadeira4c.rotation.set(-0.01,0,-0.01);
meshecadeira4d.scale.set(1.1,13,1.1);
meshecadeira4d.position.set(0.5,-10,0.5);
meshecadeira4d.rotation.set(-0.01,0,0.01);

meshfcadeira.scale.set(0.4,0.05,0.4); //assento
meshfcadeira.position.set(4.7,1,-3.5);
meshfcadeira.rotation.set(0,-Math.PI/2,0);
meshfcadeirab.position.set(0,12,1);
meshfcadeirab.scale.set(1,0.10,10);
meshfcadeirab.rotation.set(Math.PI/2,0,0); //encosto
meshfcadeira2.scale.set(0.2,0.4,0.8); //braços
meshfcadeira2.position.set(0.95,9,0.15);
meshfcadeira2b.scale.set(0.2,0.4,0.8); //braços 2
meshfcadeira2b.position.set(-0.95,9,0.15);
meshfcadeira3.scale.set(1,3,0.7);
meshfcadeira3.position.set(0,1,1);
meshfcadeira4.scale.set(1.1,13,1.1);
meshfcadeira4.position.set(-0.5,-10,-0.5);
meshfcadeira4.rotation.set(0.01,0,-0.01);
meshfcadeira4b.scale.set(1.1,13,1.1);
meshfcadeira4b.position.set(0.5,-10,-0.5);
meshfcadeira4b.rotation.set(0.01,0,0.01);
meshfcadeira4c.scale.set(1.1,13,1.1);
meshfcadeira4c.position.set(-0.5,-10,0.5);
meshfcadeira4c.rotation.set(-0.01,0,-0.01);
meshfcadeira4d.scale.set(1.1,13,1.1);
meshfcadeira4d.position.set(0.5,-10,0.5);
meshfcadeira4d.rotation.set(-0.01,0,0.01);

meshcadeira.add(meshcadeirab, meshcadeira2, meshcadeira2b, meshcadeira3, meshcadeira4, meshcadeira4b, meshcadeira4c, meshcadeira4d);
meshbcadeira.add(meshbcadeirab, meshbcadeira2, meshbcadeira2b, meshbcadeira3, meshbcadeira4, meshbcadeira4b, meshbcadeira4c, meshbcadeira4d);
meshccadeira.add(meshccadeirab, meshccadeira2, meshccadeira2b, meshccadeira3, meshccadeira4, meshccadeira4b, meshccadeira4c, meshccadeira4d);
meshdcadeira.add(meshdcadeirab, meshdcadeira2, meshdcadeira2b, meshdcadeira3, meshdcadeira4, meshdcadeira4b, meshdcadeira4c, meshdcadeira4d);
meshecadeira.add(meshecadeirab, meshecadeira2, meshecadeira2b, meshecadeira3, meshecadeira4, meshecadeira4b, meshecadeira4c, meshecadeira4d);
meshfcadeira.add(meshfcadeirab, meshfcadeira2, meshfcadeira2b, meshfcadeira3, meshfcadeira4, meshfcadeira4b, meshfcadeira4c, meshfcadeira4d);
meshcadeira.castShadow=true;
meshcadeira.receiveShadow=true;
meshcadeirab.castShadow=true;
meshcadeirab.receiveShadow=true;
meshcadeira2.castShadow=true;
meshcadeira2.receiveShadow=true;
meshcadeira2b.castShadow=true;
meshcadeira2b.receiveShadow=true;
meshcadeira3.castShadow=true;
meshcadeira3.receiveShadow=true;
meshcadeira4.castShadow=true;
meshcadeira4.receiveShadow=true;
meshcadeira4b.castShadow=true;
meshcadeira4b.receiveShadow=true;
meshcadeira4c.castShadow=true;
meshcadeira4c.receiveShadow=true;
meshcadeira4d.castShadow=true;
meshcadeira4d.receiveShadow=true;

meshbcadeira.castShadow=true;
meshbcadeira.receiveShadow=true;
meshbcadeirab.castShadow=true;
meshbcadeirab.receiveShadow=true;
meshbcadeira2.castShadow=true;
meshbcadeira2.receiveShadow=true;
meshbcadeira2b.castShadow=true;
meshbcadeira2b.receiveShadow=true;
meshbcadeira3.castShadow=true;
meshbcadeira3.receiveShadow=true;
meshbcadeira4.castShadow=true;
meshbcadeira4.receiveShadow=true;
meshbcadeira4b.castShadow=true;
meshbcadeira4b.receiveShadow=true;
meshbcadeira4c.castShadow=true;
meshbcadeira4c.receiveShadow=true;
meshbcadeira4d.castShadow=true;
meshbcadeira4d.receiveShadow=true;

meshccadeira.castShadow=true;
meshccadeira.receiveShadow=true;
meshccadeirab.castShadow=true;
meshccadeirab.receiveShadow=true;
meshccadeira2.castShadow=true;
meshccadeira2.receiveShadow=true;
meshccadeira2b.castShadow=true;
meshccadeira2b.receiveShadow=true;
meshccadeira3.castShadow=true;
meshccadeira3.receiveShadow=true;
meshccadeira4.castShadow=true;
meshccadeira4.receiveShadow=true;
meshccadeira4b.castShadow=true;
meshccadeira4b.receiveShadow=true;
meshccadeira4c.castShadow=true;
meshccadeira4c.receiveShadow=true;
meshccadeira4d.castShadow=true;
meshccadeira4d.receiveShadow=true;

meshdcadeira.castShadow=true;
meshdcadeira.receiveShadow=true;
meshdcadeirab.castShadow=true;
meshdcadeirab.receiveShadow=true;
meshdcadeira2.castShadow=true;
meshdcadeira2.receiveShadow=true;
meshdcadeira2b.castShadow=true;
meshdcadeira2b.receiveShadow=true;
meshdcadeira3.castShadow=true;
meshdcadeira3.receiveShadow=true;
meshdcadeira4.castShadow=true;
meshdcadeira4.receiveShadow=true;
meshdcadeira4b.castShadow=true;
meshdcadeira4b.receiveShadow=true;
meshdcadeira4c.castShadow=true;
meshdcadeira4c.receiveShadow=true;
meshdcadeira4d.castShadow=true;
meshdcadeira4d.receiveShadow=true;

meshecadeira.castShadow=true;
meshecadeira.receiveShadow=true;
meshecadeirab.castShadow=true;
meshecadeirab.receiveShadow=true;
meshecadeira2.castShadow=true;
meshecadeira2.receiveShadow=true;
meshecadeira2b.castShadow=true;
meshecadeira2b.receiveShadow=true;
meshecadeira3.castShadow=true;
meshecadeira3.receiveShadow=true;
meshecadeira4.castShadow=true;
meshecadeira4.receiveShadow=true;
meshecadeira4b.castShadow=true;
meshecadeira4b.receiveShadow=true;
meshecadeira4c.castShadow=true;
meshecadeira4c.receiveShadow=true;
meshecadeira4d.castShadow=true;
meshecadeira4d.receiveShadow=true;

meshfcadeira.castShadow=true;
meshfcadeira.receiveShadow=true;
meshfcadeirab.castShadow=true;
meshfcadeirab.receiveShadow=true;
meshfcadeira2.castShadow=true;
meshfcadeira2.receiveShadow=true;
meshfcadeira2b.castShadow=true;
meshfcadeira2b.receiveShadow=true;
meshfcadeira3.castShadow=true;
meshfcadeira3.receiveShadow=true;
meshfcadeira4.castShadow=true;
meshfcadeira4.receiveShadow=true;
meshfcadeira4b.castShadow=true;
meshfcadeira4b.receiveShadow=true;
meshfcadeira4c.castShadow=true;
meshfcadeira4c.receiveShadow=true;
meshfcadeira4d.castShadow=true;
meshfcadeira4d.receiveShadow=true;

meshTv.add(meshTv2, meshTv3, meshTv4, meshTv5, meshTv6, meshTv7);
meshsofa.add(meshsofa2, meshsofa3, meshsofa4, meshsofa5, meshsofa6, meshsofa7);
meshcama.add(meshcama2, meshcama3, meshcama4, meshcama5, meshcama6, meshcama7);
meshTv.castShadow=true;
meshTv2.castShadow=true;
meshTv3.castShadow=true;
meshTv4.castShadow=true;
meshTv5.castShadow=true;
meshTv6.castShadow=true;
meshTv7.castShadow=true;
meshTv.receiveShadow=true;
meshTv2.receiveShadow=true;
meshTv3.receiveShadow=true;
meshTv4.receiveShadow=true;
meshTv5.receiveShadow=true;
meshTv6.receiveShadow=true;
meshTv7.receiveShadow=true;
meshsofa.castShadow=true;
meshsofa.receiveShadow=true;
meshsofa2.castShadow=true;
meshsofa2.receiveShadow=true;
meshsofa3.castShadow=true;
meshsofa3.receiveShadow=true;
meshsofa4.castShadow=true;
meshsofa4.receiveShadow=true;
meshsofa5.castShadow=true;
meshsofa5.receiveShadow=true;
meshsofa6.castShadow=true;
meshsofa6.receiveShadow=true;
meshsofa7.castShadow=true;
meshsofa7.receiveShadow=true;
meshpernamesa.castShadow=true;
meshpernamesa.receiveShadow=true;
meshpernamesa2.castShadow=true;
meshpernamesa2.receiveShadow=true;
meshpernamesa3.castShadow=true;
meshpernamesa3.receiveShadow=true;
meshpernamesa4.castShadow=true;
meshpernamesa4.receiveShadow=true;
meshvaso.castShadow=true;
meshvaso.receiveShadow=true;
meshvaso2.castShadow=true;
meshvaso2.receiveShadow=true;
meshvaso3.castShadow=true;
meshvaso3.receiveShadow=true;
meshbvaso.castShadow=true;
meshbvaso.receiveShadow=true;
meshbvaso2.castShadow=true;
meshbvaso2.receiveShadow=true;
meshbvaso3.castShadow=true;
meshporta.castShadow=true;
meshporta.receiveShadow=true;
meshporta2.castShadow=true;
meshporta2.receiveShadow=true;
meshporta2b.castShadow=true;
meshporta2b.receiveShadow=true;
meshporta3.castShadow=true;
meshporta3.receiveShadow=true;
meshcama.castShadow=true;
meshcama.receiveShadow=true;
meshcama2.castShadow=true;
meshcama2.receiveShadow=true;
meshcama3.castShadow=true;
meshcama3.receiveShadow=true;
meshcama4.castShadow=true;
meshcama4.receiveShadow=true;
meshcama5.castShadow=true;
meshcama5.receiveShadow=true;
meshcama6.castShadow=true;
meshcama6.receiveShadow=true;
meshtapete.receiveShadow=true;
meshcandeeiro.receiveShadow=true;
meshcandeeiro2.receiveShadow=true;
meshApartamento.receiveShadow=true;
meshApartamento2.receiveShadow=true;
meshApartamento3.castShadow=true;
meshApartamento3.receiveShadow=true;
meshApartamento3b.receiveShadow=true;
meshApartamento4.receiveShadow=true;
meshApartamento5.receiveShadow=true;
meshApartamento.castShadow=true;
meshApartamentob.castShadow=true;
meshApartamentoc.castShadow=true;
meshApartamento4.castShadow=true;
meshApartamento6.castShadow=true;
meshApartamento6.receiveShadow=true;
meshApartamentoWC.receiveShadow=true;
meshApartamentoWC2.castShadow=true;
meshApartamentoWC2.receiveShadow=true;
meshApartamentoWC3.receiveShadow=true;
meshApartamentoWC3b.castShadow=true;
meshApartamentoWC4.castShadow=true;
meshApartamentoWC4.receiveShadow=true;
meshApartamentoWC4b.castShadow=true;
meshApartamentoWC4b.receiveShadow=true;
meshApartamentoWC5.receiveShadow=true;
meshApartamentoWC6.castShadow=true;
meshApartamentoWC6.receiveShadow=true;
meshApartamentoWC7.castShadow=true;
meshApartamentoWC7b.castShadow=true;
meshApartamentoWC8.receiveShadow=true;
meshcandeeiro.add(meshcandeeiro2);
meshApartamento4.renderOrder=2;
meshApartamento5.renderOrder=2;
meshApartamento6.renderOrder=2;
meshApartamento7.renderOrder=1;
meshApartamentoWC8.renderOrder=1;
meshvaso.renderOrder=3;
meshvaso2.renderOrder=3;
meshvaso3.renderOrder=4;
meshbvaso.renderOrder=3;
meshbvaso2.renderOrder=3;
meshbvaso3.renderOrder=4;

// Cozinha por Vitor:
function createCozinha()
{
    var texturaMovel1 = new THREE.TextureLoader().load ('./Images/movel1.png');
    var texturaMovel2 = new THREE.TextureLoader().load ('./Images/movel2.jpg');
    var texturaFogao1 = new THREE.TextureLoader().load ('./Images/fogao1.png');
    var texturaFogao2 = new THREE.TextureLoader().load ('./Images/fogao2.jpg');
    var texturaTopoFogao2 = new THREE.TextureLoader().load ('./Images/topobalcao.png');
    var texturaTopoFogao = new THREE.TextureLoader().load ('./Images/balcao.png');



    const coz = new THREE.Group();


    const balcao1 = new THREE.Group();

        // Movel superior Fogão
        var geometria= new THREE.BoxGeometry( 21, 5, 5);
        //var material= new THREE.MeshStandardMaterial({ map : texturaMovel1 });
        var material= new THREE.MeshStandardMaterial({ map : texturaMovel2, metalness:0.7 })
        var cozinha = new THREE.Mesh( geometria, material);
        cozinha.position.set(25,25,-36);
        balcao1.add(cozinha);
        //cozinha.rotateZ(12.0);




         // Movel superior Fogão
         var geometria3= new THREE.PlaneGeometry( 21, 5);
         var material3= new THREE.MeshStandardMaterial({ map : texturaMovel1, metalness:0.7 });
         //var material= new THREE.MeshPhongMaterial({ color: 'white' })
         var cozinha3 = new THREE.Mesh( geometria3, material3);
         cozinha3.position.set(25,25,-33.4);
         balcao1.add(cozinha3);
         //cozinha.rotateZ(12.0);

        //balcão fogão
        var geometria1= new THREE.BoxGeometry( 20, 7.9, 6);
        //var material1= new THREE.MeshStandardMaterial({ map : texturaFogao1 });
        var material1= new THREE.MeshPhongMaterial({ color: 'black'})
        var cozinha1 = new THREE.Mesh( geometria1, material1);
        cozinha1.position.set(25,5,-35);
        balcao1.add(cozinha1);

        //frente balcão fogao
        var geometria2= new THREE.PlaneGeometry( 21, 10);
        var material2= new THREE.MeshStandardMaterial({ map : texturaFogao1, metalness:0.7});
        //var material= new THREE.MeshPhongMaterial({ color: '' })
        var cozinha2 = new THREE.Mesh( geometria2, material2);
        cozinha2.position.set(25,5,-31.9);
        balcao1.add(cozinha2);

        //topo balcão fogao
        var geometria5= new THREE.PlaneGeometry( 21, 6.2);
        var material5= new THREE.MeshLambertMaterial({ map : texturaTopoFogao, alphaTest: 0.9, envMap: maptexture, reflectivity: 0.5});
        //var material= new THREE.MeshPhongMaterial({ color: '' })
        var cozinha5 = new THREE.Mesh( geometria5, material5);
        cozinha5.position.set(25,10,-35);
        cozinha5.rotation.x = Math.PI * - 0.5;
        balcao1.add(cozinha5);

        //lateral balcão fogao
        var geometria11= new THREE.PlaneGeometry( 21, 10);
        var material11= new THREE.MeshStandardMaterial({ map : texturaFogao2, metalness:0.7});
        //var material= new THREE.MeshPhongMaterial({ color: '' })
        var cozinha11 = new THREE.Mesh( geometria11, material11);
        cozinha11.position.set(35.5,5,-22);
        cozinha11.rotation.y=Math.PI * - 0.5;
        balcao1.add(cozinha11);

        //topo balcão fogao
        var geometria12= new THREE.PlaneGeometry( 26.5, 6.2);
        var material12= new THREE.MeshLambertMaterial({ map : texturaTopoFogao2, metalness:0.7, envMap: maptexture, reflectivity: 0.5});
        //var material= new THREE.MeshPhongMaterial({ color: '' })
        var cozinha12 = new THREE.Mesh( geometria12, material12);
        cozinha12.position.set(38.5,10,-24.8);
        cozinha12.rotation.x = Math.PI * - 0.5;
        cozinha12.rotation.z = Math.PI * - 0.5;
        balcao1.add(cozinha12);


        //lateral balcão fogao
        var geometria13= new THREE.PlaneGeometry( 6.2, 10);
        //var material13= new THREE.MeshStandardMaterial({ map : texturaTopoFogao2});
        var material13= new THREE.MeshStandardMaterial({ map : texturaMovel2, metalness:0.7 })
        var cozinha13 = new THREE.Mesh( geometria13, material13);
        cozinha13.position.set(38.5,5,-11.5);
        balcao1.add(cozinha13);

            //lateral balcão fogao
            var geometria14= new THREE.PlaneGeometry( 6.2, 10);
            //var material13= new THREE.MeshStandardMaterial({ map : texturaTopoFogao2});
            var material14= new THREE.MeshStandardMaterial({ map : texturaMovel2, metalness:0.7 })
            var cozinha14 = new THREE.Mesh( geometria14, material14);
            cozinha14.position.set(14.8,5.,-35);
            cozinha14.rotation.y = Math.PI * - 0.5;
           
            balcao1.add(cozinha14);


        //banca da louça
        // Create a plane geometry for the water pool
        var geometria6  = new THREE.BoxGeometry(6.5, 5.5, 1);
        var material6 = new THREE.MeshPhongMaterial({ color: 0x0088ff, transparent: true, opacity: 0.6});
        // Create a mesh and add it to the scene
        var cozinha6 = new THREE.Mesh(geometria6, material6);
        cozinha6.rotation.x = Math.PI * - 0.5;
        cozinha6.position.set(31.5,9.4,-35);
        balcao1.add(cozinha6);
    
//grupo frigorifico

        const frigo = new THREE.Group();

           
        // Frigo
            var geometria17 = new THREE.BoxGeometry(5, 16, 5);
            
            var material17 = new THREE.MeshLambertMaterial({ color:  '#696b6f', envMap: maptexture  });
            var cozinha17= new THREE.Mesh(geometria17, material17);
            cozinha17.position.set(12,8,-36);
            cozinha17.radius=2;
            frigo.add(cozinha17);
        //porta
            var geometria18 = new THREE.BoxGeometry(5, 16, 0.2);
            //var geometria18=  BoxEdges(5, 16, 1,0.2,3)
            var material18= new THREE.MeshLambertMaterial({ color: "red", envMap: maptexture });
            //var material18= new THREE.MeshStandardMaterial({ map : texturaFrigo});
            var cozinha18= new THREE.Mesh(geometria18, material18);
            cozinha18.position.set(12,8,-33.4);
        
            frigo.add(cozinha18);
           

            // pega
            var geometria19 = new THREE.CylinderGeometry(0.16, 0.16, 8, 32);
            var material19 = new THREE.MeshLambertMaterial({ color: '#aaaeb5', envMap: maptexture  });
            var cozinha19 = new THREE.Mesh(geometria19, material19);
            cozinha19.position.set(10.5,8.5,-32.6);
            frigo.add(cozinha19);
            
            // pega
            var geometria20 = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 32);
            var material20 = new THREE.MeshLambertMaterial({ color: '#aaaeb5', envMap: maptexture  });
            var cozinha20 = new THREE.Mesh(geometria20, material20);
            cozinha20.position.set(10.5,10.5,-33);
            cozinha20.rotation.x = Math.PI * - 0.5;
            frigo.add(cozinha20);
            // pega
            var geometria20 = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 32);
            var material20 = new THREE.MeshLambertMaterial({ color: '#aaaeb5', envMap: maptexture  });
            var cozinha20 = new THREE.Mesh(geometria20, material20);
            cozinha20.position.set(10.5,6.5,-33);
            cozinha20.rotation.x = Math.PI * - 0.5;
            frigo.add(cozinha20);



        frigo.scale.set(1.2,1.25,1);
        frigo.position.set(2,0,-22.9);
        frigo.rotation.set(0,-Math.PI/2,0);
        coz.add(frigo);


        



    //torneira

        const torneira = new THREE.Group();
    
            var geometria8= new THREE.BoxGeometry( 0.5, 3.5, 0.5);
            var material8= new THREE.MeshLambertMaterial({ color: '#aaaeb5', envMap: maptexture, reflectivity: 0.6})
            var cozinha8 = new THREE.Mesh( geometria8, material8);
            cozinha8.position.set(32,10.5,-37.8);
            torneira.add(cozinha8);

            var geometria9= new THREE.BoxGeometry( 0.5, 0.5, 2);
            var material9= new THREE.MeshLambertMaterial({ color: '#aaaeb5', envMap: maptexture, reflectivity: 0.6})
            var cozinha9 = new THREE.Mesh( geometria9, material9);
            cozinha9.position.set(32,11.5,-36.8);
            torneira.add(cozinha9);

            //agua torneira
            var geometria10  = new THREE.CylinderGeometry( 0.16, 0.16,2,12,12);
            var material10 = new THREE.MeshPhongMaterial({ color: 0x0088ff, transparent: true, opacity: 0.4, metalness:0.7});
            // Create a mesh and add it to the scene
            var cozinha10 = new THREE.Mesh(geometria10, material10);
            //cozinha10.rotation.x = Math.PI * - 0.5;
            cozinha10.position.set(32,10.5,-36.2);
            torneira.add(cozinha10);



        balcao1.add(torneira);
    balcao1.position.set(0,0,0);
    coz.add(balcao1);

    
 
    cozinha.castShadow=true;
    cozinha.receiveShadow=true;
    cozinha1.castShadow=true;
    cozinha1.receiveShadow=true;
    cozinha2.castShadow=true;
    cozinha2.receiveShadow=true;
    cozinha3.castShadow=true;
    cozinha3.receiveShadow=true;
    cozinha5.castShadow=true;
    cozinha5.receiveShadow=true;
    cozinha6.castShadow=true;
    cozinha6.receiveShadow=true;
    cozinha8.castShadow=true;
    cozinha8.receiveShadow=true;
    cozinha9.castShadow=true;
    cozinha9.receiveShadow=true;
    cozinha10.castShadow=true;
    cozinha10.receiveShadow=true;
    cozinha11.castShadow=true;
    cozinha11.receiveShadow=true;
    cozinha12.castShadow=true;
    cozinha12.receiveShadow=true;
    cozinha13.castShadow=true;
    cozinha13.receiveShadow=true;
    cozinha14.castShadow=true;
    cozinha14.receiveShadow=true;
    cozinha17.castShadow=true;
    cozinha17.receiveShadow=true;
    cozinha18.receiveShadow=true;
    cozinha19.castShadow=true;
    cozinha19.receiveShadow=true;
    cozinha20.castShadow=true;
    cozinha20.receiveShadow=true;
    return coz

}

function addObjectCozinha() {
    const cozinha = createCozinha();
    cozinha.scale.set(0.17,0.17,0.17);
    cozinha.position.set(0.95,0,-0.98);
    cozinha.rotation.set(0,-Math.PI/2,0);
    cena.add(cozinha);



}

// create an AudioListener and add it to the camera
const listener = new THREE.AudioListener();
cameramen.add( listener );

// create a global audio source
var sound = new THREE.Audio( listener );

// load a sound and set it as the Audio object's buffer
const audioLoader = new THREE.AudioLoader();

const raycaster = new THREE.Raycaster(); // define o objeto raycaster

let isOpen = false;
document.addEventListener('click', function(event) {
  // calcula a posição do mouse em coordenadas normalizadas
  const mouse = new THREE.Vector2(
    (event.clientX / window.innerWidth) * 2 - 1,
    -(event.clientY / window.innerHeight) * 2 + 1
  );

  // define a origem do raio como a posição da câmera
  const origin = cameramen.position.clone();

  // define a direção do raio com base na posição do mouse
  raycaster.setFromCamera(mouse, cameramen);

  // verifica se o raio intersecta o objeto meshcadeira
  const intersects = raycaster.intersectObject(meshcadeira);
  if (intersects.length > 0 && meshcadeira.position.z==-0.5) {
    const startPosition = meshcadeira.position.z;
    const targetPosition = startPosition + 1; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshcadeira.position.z = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }
  if (intersects.length > 0 && meshcadeira.position.z==0.5) {
    const startPosition = meshcadeira.position.z;
    const targetPosition = startPosition - 1; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshcadeira.position.z = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }



  const intersects2 = raycaster.intersectObject(meshbcadeira);
  if (intersects2.length > 0 && meshbcadeira.position.z==-5.5) {
    const startPosition = meshbcadeira.position.z;
    const targetPosition = startPosition + 1; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshbcadeira.position.z = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }
  if (intersects2.length > 0 && meshbcadeira.position.z==-4.5) {
    const startPosition = meshbcadeira.position.z;
    const targetPosition = startPosition - 1; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshbcadeira.position.z = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }

  const intersects3 = raycaster.intersectObject(meshccadeira);
  if (intersects3.length > 0 && meshccadeira.position.x==6.3) {
    const startPosition = meshccadeira.position.x;
    const targetPosition = startPosition + 0.7; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshccadeira.position.x = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }
  if (intersects3.length > 0 && meshccadeira.position.x==7) {
    const startPosition = meshccadeira.position.x;
    const targetPosition = startPosition - 0.7; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshccadeira.position.x = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }

  const intersects4 = raycaster.intersectObject(meshdcadeira);
  if (intersects4.length > 0 && meshdcadeira.position.x==6.3) {
    const startPosition = meshdcadeira.position.x;
    const targetPosition = startPosition + 0.7; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshdcadeira.position.x = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }
  if (intersects4.length > 0 && meshdcadeira.position.x==7) {
    const startPosition = meshdcadeira.position.x;
    const targetPosition = startPosition - 0.7; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshdcadeira.position.x = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }

  const intersects5 = raycaster.intersectObject(meshecadeira);
  if (intersects5.length > 0 && meshecadeira.position.x==4) {
    const startPosition = meshecadeira.position.x;
    const targetPosition = startPosition + 0.7; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshecadeira.position.x = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }
  if (intersects5.length > 0 && meshecadeira.position.x==4.7) {
    const startPosition = meshecadeira.position.x;
    const targetPosition = startPosition - 0.7; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshecadeira.position.x = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }

  const intersects6 = raycaster.intersectObject(meshfcadeira);
  if (intersects6.length > 0 && meshfcadeira.position.x==4) {
    const startPosition = meshfcadeira.position.x;
    const targetPosition = startPosition + 0.7; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshfcadeira.position.x = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }
  if (intersects6.length > 0 && meshfcadeira.position.x==4.7) {
    const startPosition = meshfcadeira.position.x;
    const targetPosition = startPosition - 0.7; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshfcadeira.position.x = startPosition + distance * progress; // atualiza a posição da cadeira
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }

  const intersects7 = raycaster.intersectObject(meshporta);
  if (intersects7.length > 0 && meshporta.position.z<=3.225) {
    const startPosition = meshporta.position.z;
    const targetPosition = startPosition + 1.5; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshporta.position.z = startPosition + distance * progress; // atualiza a posição da porta
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }
  if (intersects7.length > 0 && meshporta.position.z==4.725) {
    const startPosition = meshporta.position.z;
    const targetPosition = startPosition - 1.5; // posição final é 1 unidade acima da posição atual
    const duration = 2000; // duração da animação em milissegundos
    const interval = 10; // intervalo entre cada atualização de posição em milissegundos
    const steps = duration / interval; // número de atualizações necessárias para completar a animação
    const distance = targetPosition - startPosition; // distância total que a posição deve percorrer

    let currentStep = 0;
    const animateInterval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps; // progresso atual da animação (entre 0 e 1)
      meshporta.position.z = startPosition + distance * progress; // atualiza a posição da porta
      if (currentStep >= steps) {
        clearInterval(animateInterval); // para o intervalo quando a animação estiver completa
      }
    }, interval);
  }
  
  const intersects8 = raycaster.intersectObject(meshvideo);
    if (intersects8.length > 0) {
        video.currentTime = 0;
        materialvideo.color.set(0xffffff);
        video.play();

        audioLoader.load( './Images/savannah.mp3', function( buffer ) {
          sound.setBuffer( buffer );
          sound.setLoop( true );
          sound.setVolume( 0.5 );
          sound.play();
        });
    }
});

// Cria um vídeo e define a fonte para um arquivo de vídeo
var video = document.createElement('video');
video.src = './Images/cheetah.mp4';
video.load();

// Cria uma textura usando o vídeo e configura-a como a textura do plano
var texturavideo = new THREE.VideoTexture(video);
materialvideo.map = texturavideo;


  let ligado = true;
  let ligado2 = true;
  let ligado3 = false;
  let ligado4 = true;
  let ligado5 = true;
  
  const limits = {
    limitXMin: -12.3,
    limitXMax: 7.3,
    limitZMin: -5.4,
    limitZMax: 5.4,
    limitYMin: 0.3,
    limitYMax: 4.7
  };
  var totalTime = 30; // Duração total do movimento em segundos
  var elapsedTime = 0; // Tempo decorrido desde o início do movimento
  var animationRunning = false;
  
  document.addEventListener('keydown', function(event) {
    const { code } = event;
  
    if (code === 'Digit1') {
      ligado = !ligado;
      ligado ? cena.add(ambientlight) : cena.remove(ambientlight);
    } else if (code === 'Digit2') {
      ligado2 = !ligado2;
      if (ligado2) {
        materialcandeeiro.emissive.set(16767633);
        materialcandeeiro2.emissive.set(6123632);
        cena.add(light, light2, light3, light4);
      } else {
        materialcandeeiro.emissive.set(0);
        materialcandeeiro2.emissive.set(0);
        materialcama3.emissive.set(0x0);
        materialcama3.color.set(0x858585);
        cena.remove(light, light2, light3, light4);
      }
    } else if (code === 'Digit3') {
      ligado3 = !ligado3;
      ligado3 ? cena.add(spotLight, light2) : cena.remove(spotLight, light2);
    } else if (code === 'Digit4') {
      ligado4 = !ligado4;
      ligado4 ? cena.add(directionalLight) : cena.remove(directionalLight);
      materialmadeira.map = ligado4 ? textura5 : textura5b;
      material3b.map = ligado4 ? textura14 : textura14b;
      ligado4 ? meshApartamento7.rotation.set(-0.1,1.7,0) : meshApartamento7.rotation.set(0,3,0);
    } else if (code === 'Digit5' || code === 'Digit6') {
      ligado5 = code === 'Digit5';
    } else if (code === 'Digit7') {
      simulateSunMovement(directionalLight, 10);
      changeDirectionalLightColorGradually(directionalLight);
    } else if (code === 'Digit8'){

cameramen.position.set(0,3,4);
cameramen.lookAt(0,3,0);
elapsedTime=0;
var startTime = performance.now();

function animate2() {
  requestAnimationFrame(animate2);

  if (animationRunning) {
    var currentTime = performance.now();
    elapsedTime = (currentTime - startTime) / 1000;


    var t = elapsedTime / totalTime;

    if (t <= 1) {
      cameramen.position.z -= 0.005 * t;
    }

    if (t <= 0.5) {
      cameramen.rotation.y = -4 * t;
    } else if (t <= 1) {
      cameramen.rotation.y = -4 * (1 - t);
    } else if (t > 1 && t <= 1.52) {
      cameramen.rotation.y = -4 * (1 - t);
    } else if (t > 1.52 && t <= 1.8) {
      cameramen.position.z += 0.0062 * t;
      cameramen.position.x -= 0.0062 * t;
    } else if (t > 1.8 && t <= 2.4) {
      cameramen.rotation.y = 5.6 * (1 - t);
      cameramen.position.x -= 0.0007 * t;
    } else if (t > 2.4 && t <= 2.6) {
      cameramen.position.z -= 0.0042 * t;
      cameramen.position.x += 0.0052 * t;
    }
  }

}
if (!animationRunning) {
  animationRunning=true;
  elapsedTime=0;
  animate2();
}
    }
  });
  
  document.addEventListener('keydown', function(event) {
    const { code } = event;
    var cameraSpeed = 0.2;
    const direction = new THREE.Vector3();
    cameramen.getWorldDirection(direction);
    direction.y = 0;
    direction.normalize();
  
    if (code === 'KeyS') {
      cameramen.position.addScaledVector(direction, -cameraSpeed);
      cameramen.position.z = Math.max(cameramen.position.z, limits.limitZMin);
    } else if (code === 'KeyW') {
      cameramen.position.addScaledVector(direction, cameraSpeed);
      cameramen.position.z = Math.min(cameramen.position.z, limits.limitZMax);
    } else if (code === 'KeyD') {
      var right = new THREE.Vector3(1, 0, 0);
      right.applyQuaternion(cameramen.quaternion);
      cameramen.position.addScaledVector(right, cameraSpeed);
      cameramen.position.x = Math.max(cameramen.position.x, limits.limitXMin);
    } else if (code === 'KeyA') {
      var left = new THREE.Vector3(-1, 0, 0);
      left.applyQuaternion(cameramen.quaternion);
      cameramen.position.addScaledVector(left, cameraSpeed);
      cameramen.position.x = Math.min(cameramen.position.x, limits.limitXMax);
    } else if (code === 'KeyX') {
      cameramen.position.y = Math.min(cameramen.position.y + cameraSpeed, limits.limitYMax);
    } else if (code === 'KeyZ') {
      cameramen.position.y = Math.max(cameramen.position.y - cameraSpeed, limits.limitYMin);
    }
    
    
      cameramen.position.x = THREE.MathUtils.clamp(cameramen.position.x, limits.limitXMin, limits.limitXMax);
      cameramen.position.z = THREE.MathUtils.clamp(cameramen.position.z, limits.limitZMin, limits.limitZMax);
    });  

var materialTextura = new THREE.MeshBasicMaterial( { map: textura} );
/*var uvAttribute = geometriaCubo.getAttribute('uv');

uvAttribute.setXY(0,1,1);
uvAttribute.setXY(1,0,1);
uvAttribute.setXY(2,1,0);
uvAttribute.setXY(3,0,0);

uvAttribute.setXY(0,1,1);
uvAttribute.setXY(1,0,1);
uvAttribute.setXY(2,1,0);
uvAttribute.setXY(3,0,0);

uvAttribute.setXY(0,1,1);
uvAttribute.setXY(1,0,1);
uvAttribute.setXY(2,1,0);
uvAttribute.setXY(3,0,0);

uvAttribute.setXY(0,1,1);
uvAttribute.setXY(1,0,1);
uvAttribute.setXY(2,1,0);
uvAttribute.setXY(3,0,0);

uvAttribute.setXY(0,1,1);
uvAttribute.setXY(1,0,1);
uvAttribute.setXY(2,1,0);
uvAttribute.setXY(3,0,0);

uvAttribute.setXY(0,1,1);
uvAttribute.setXY(1,0,1);
uvAttribute.setXY(2,1,0);
uvAttribute.setXY(3,0,0);


geometriaCubo.uvsNeedUpdate = true;*/


renderer.setSize(window.innerWidth -15, window.innerHeight-100);

renderer.setClearColor(0xaaaaaa);

document.body.appendChild(renderer.domElement);

var geometria = new THREE.BufferGeometry();
var vertices = new Float32Array( [
    -0.5, -0.5, 0.0,
    0.5, -0.5, 0.0,
    0.0, 0.5, 0.0
] );

const cores = new Float32Array( [
    1.0, 0.0,  0.0,
    0.0, 1.0,  0.0,
    0.0, 0.0,  1.0,
])

geometria.setAttribute( 'position', new THREE.BufferAttribute( vertices, 3 ) );
geometria.setAttribute( 'color', new THREE.BufferAttribute(new Float32Array(cores), 3));

var materialANTIGO = new THREE.MeshBasicMaterial({vertexColors: true,side: THREE.DoubleSide});

var mesh = new THREE.Mesh(geometria, material);

//mesh.translateX(0.5);
//mesh.translateY(0.5);
//mesh.translateX(-1.1);
//mesh.translateY(-1);
//mesh.scale.set(0.25,0.25,0.25);
//mesh.scale.set(0.75,0.75,0.75);
mesh.translateZ(-6.0);
mesh.translateZ(-16.0);
var anguloDeRotacao = 0;

var materialCubo = new THREE.MeshBasicMaterial( { vertexColors: true});

const vertexColorsCubo = new Float32Array( [
    1.0, 0.0, 0.0,
    0.0, 1.0, 0.0,
    0.0, 0.0, 1.0,
    0.0, 0.0, 0.0,

    1.0, 0.0, 0.0,
    0.0, 0.0, 0.0,
    0.0, 0.0, 1.0,
    0.0, 1.0, 0.0,

    0.0, 0.0, 1.0,
    0.0, 1.0, 0.0,
    0.0, 0.0, 0.0,
    1.0, 0.0, 0.0,

    0.0, 1.0, 0.0,
    0.0, 0.0, 1.0,
    1.0, 0.0, 0.0,
    0.0, 0.0, 0.0,

    0.0, 0.0, 0.0,
    1.0, 0.0, 0.0,
    0.0, 1.0, 0.0,
    0.0, 0.0, 1.0,

    0.0, 1.0, 0.0,
    1.0, 0.0, 0.0,
    0.0, 0.0, 1.0,
    0.0, 0.0, 0.0,
]);

geometriaCubo.setAttribute( 'color', new THREE.Float32BufferAttribute( vertexColorsCubo, 3) );

meshCubo = new THREE.Mesh( geometriaCubo, materialTextura );

meshCubo.translateZ(-60.0);



function Start(){
//    cena.add(mesh);
//cena.add ( meshCubo );
var objetoscena = [
  meshApartamento, meshApartamentob, meshApartamentoc, meshApartamento2, meshApartamento3,
  meshApartamento3b, meshApartamento4, meshApartamento5, meshApartamento6,
  meshApartamento7, meshApartamentoWC, meshApartamentoWC2, meshApartamentoWC3,
  meshApartamentoWC3b, meshApartamentoWC4, meshApartamentoWC4b,
  meshApartamentoWC5, meshApartamentoWC6, meshApartamentoWC7, meshApartamentoWC7b, meshApartamentoWC8,
  light, light2, light3, light4, directionalLight, ambientlight, meshTv, meshcandeeiro,
  meshsofa, meshtapete, meshpernamesa, meshcadeira, meshbcadeira, meshccadeira,
  meshdcadeira, meshecadeira, meshfcadeira, meshvaso, meshbvaso, meshporta,
  meshporta2, meshporta2b, meshporta3, meshvideo, meshcama
];
objetoscena.forEach((objeto) => {
  cena.add(objeto);
});

addObjectCozinha();

materialcandeeiro.emissive.set(16767633);
materialcandeeiro2.emissive.set(6123632);
    renderer.render(cena, cameramen);
    requestAnimationFrame(loop);
}

function loop(){
//    mesh.rotateY(Math.PI/180 * 1);
//    mesh.rotateX(Math.PI/180 * 1);
//meshCubo.rotateY(Math.PI/180 * 0.2);
//meshApartamento.rotateY(Math.PI/180 * 0.03);
meshvaso3.lookAt(cameramen.position);
meshbvaso3.lookAt(cameramen.position);
if (ligado5) {
  renderer.render(cena, cameramen);
  requestAnimationFrame(loop); // chama a função novamente para criar um loop contínuo
} else {
  renderer.render(cena, cameramen2);
  requestAnimationFrame(loop); // chama a função novamente para criar um loop contínuo
}
if (ligado2){
  // Atualizando a cor do material
  updateMaterialColor();}
}