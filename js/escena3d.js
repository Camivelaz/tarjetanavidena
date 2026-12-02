import * as THREE from 'three';

export function crearEscena(contenedor) {
    contenedor.innerHTML = '';

    // ESCENA Y CÁMARA
    const escena = new THREE.Scene();
    escena.background = new THREE.Color(0xb8d7e9);
    escena.fog = new THREE.Fog(0xb8d7e9, 12, 35);

    const camara = new THREE.PerspectiveCamera(
        45,
        contenedor.clientWidth / contenedor.clientHeight,
        0.1,
        100
    );

    camara.position.set(0, 5, 13);
    camara.lookAt(0, 2, 0);

    // RENDERIZADOR
    const renderizador = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderizador.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    renderizador.setSize(
        contenedor.clientWidth,
        contenedor.clientHeight
    );

    renderizador.shadowMap.enabled = true;
    renderizador.shadowMap.type = THREE.PCFSoftShadowMap;
    renderizador.outputColorSpace = THREE.SRGBColorSpace;

    contenedor.appendChild(renderizador.domElement);

    // ILUMINACIÓN
    const luzAmbiente = new THREE.HemisphereLight(
        0xffffff,
        0x8ba5bb,
        2
    );
    escena.add(luzAmbiente);

    const luzPrincipal = new THREE.DirectionalLight(
        0xffedce,
        3
    );

    luzPrincipal.position.set(-5, 10, 7);
    luzPrincipal.castShadow = true;
    escena.add(luzPrincipal);

    const luzNavidad = new THREE.PointLight(
        0xffc46b,
        35,
        15
    );

    luzNavidad.position.set(3, 4, 3);
    escena.add(luzNavidad);

    // MATERIALES
    const materialNieve = new THREE.MeshStandardMaterial({
        color: 0xf5fbff,
        roughness: 0.9
    });

    const materialVerde = new THREE.MeshStandardMaterial({
        color: 0x17633e,
        roughness: 0.8
    });

    const materialRojo = new THREE.MeshStandardMaterial({
        color: 0xb92738,
        roughness: 0.55
    });

    const materialMadera = new THREE.MeshStandardMaterial({
        color: 0x754326,
        roughness: 0.9
    });

    const materialPiel = new THREE.MeshStandardMaterial({
        color: 0xffc69d,
        roughness: 0.7
    });

    const materialNegro = new THREE.MeshStandardMaterial({
        color: 0x171c24
    });

    const materialOro = new THREE.MeshStandardMaterial({
        color: 0xf6c957,
        metalness: 0.5,
        roughness: 0.3
    });

    // SUELO
    const suelo = new THREE.Mesh(
        new THREE.BoxGeometry(22, 0.5, 12),
        materialNieve
    );

    suelo.position.y = -0.25;
    suelo.receiveShadow = true;
    escena.add(suelo);

    // MONTAÑAS
    function crearMontana(x, z, escala) {
        const montana = new THREE.Mesh(
            new THREE.ConeGeometry(2.8, 5, 5),
            new THREE.MeshStandardMaterial({
                color: 0xe3edf3
            })
        );

        montana.position.set(x, 2, z);
        montana.scale.setScalar(escala);
        montana.rotation.y = 0.5;

        escena.add(montana);
    }

    crearMontana(-7, -5, 1.4);
    crearMontana(-3, -6, 1.1);
    crearMontana(6, -6, 1.5);
    crearMontana(9, -4, 1);

    // ÁRBOLES
    function crearArbol(x, z, escala = 1) {
        const grupo = new THREE.Group();

        const tronco = new THREE.Mesh(
            new THREE.CylinderGeometry(0.15, 0.22, 1, 10),
            materialMadera
        );

        tronco.position.y = 0.5;
        grupo.add(tronco);

        for (let i = 0; i < 3; i++) {
            const nivel = new THREE.Mesh(
                new THREE.ConeGeometry(
                    1.15 - i * 0.16,
                    1.65,
                    9
                ),
                materialVerde
            );

            nivel.position.y = 1.25 + i * 0.9;
            nivel.castShadow = true;
            grupo.add(nivel);

            const nieve = new THREE.Mesh(
                new THREE.ConeGeometry(
                    1.17 - i * 0.16,
                    0.25,
                    9
                ),
                materialNieve
            );

            nieve.position.y = 1.85 + i * 0.9;
            grupo.add(nieve);
        }

        const estrella = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.27),
            materialOro
        );

        estrella.position.y = 4.15;
        grupo.add(estrella);

        grupo.position.set(x, 0, z);
        grupo.scale.setScalar(escala);

        escena.add(grupo);

        return grupo;
    }

    crearArbol(-5, 0, 0.95);
    crearArbol(5, -1, 1.2);
    crearArbol(-7, -2, 0.7);
    crearArbol(7, -3, 0.75);

    // LUCES DEL ÁRBOL
    const lucesArbol = [];

    for (let i = 0; i < 18; i++) {
        const luz = new THREE.Mesh(
            new THREE.SphereGeometry(0.075, 12, 12),
            new THREE.MeshStandardMaterial({
                color: i % 2 ? 0xffd45c : 0xff6c72,
                emissive: i % 2 ? 0xffa900 : 0xff2020,
                emissiveIntensity: 1.4
            })
        );

        const angulo = i * 2.4;
        const altura = 1.1 + (i % 6) * 0.48;
        const radio = 1.05 - (altura - 1) * 0.19;

        luz.position.set(
            -5 + Math.cos(angulo) * radio,
            altura,
            Math.sin(angulo) * radio
        );

        escena.add(luz);
        lucesArbol.push(luz);
    }

    // CASITA NAVIDEÑA
    const casa = new THREE.Group();

    const cuerpoCasa = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 1.8, 1.8),
        new THREE.MeshStandardMaterial({
            color: 0xe7b77e
        })
    );

    cuerpoCasa.position.y = 1;
    cuerpoCasa.castShadow = true;
    casa.add(cuerpoCasa);

    const techo = new THREE.Mesh(
        new THREE.ConeGeometry(1.8, 1.5, 4),
        materialRojo
    );

    techo.position.y = 2.6;
    techo.rotation.y = Math.PI / 4;
    techo.scale.z = 0.8;
    casa.add(techo);

    const puerta = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 1, 0.08),
        materialMadera
    );

    puerta.position.set(0, 0.55, 0.94);
    casa.add(puerta);

    function crearVentana(x) {
        const ventana = new THREE.Mesh(
            new THREE.BoxGeometry(0.48, 0.48, 0.1),
            new THREE.MeshStandardMaterial({
                color: 0xffd66e,
                emissive: 0xffa52e,
                emissiveIntensity: 1.5
            })
        );

        ventana.position.set(x, 1.25, 0.94);
        casa.add(ventana);
    }

    crearVentana(-0.72);
    crearVentana(0.72);

    const chimenea = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 1, 0.4),
        materialMadera
    );

    chimenea.position.set(0.65, 3, 0);
    casa.add(chimenea);

    casa.position.set(2.5, 0, -2);
    casa.scale.set(1.15, 1.15, 1.15);
    escena.add(casa);

    // HUMO DE LA CHIMENEA
    const humo = [];

    for (let i = 0; i < 7; i++) {
        const nube = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.15 + i * 0.015,
                10,
                10
            ),
            new THREE.MeshBasicMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: 0.25
            })
        );

        nube.position.set(
            3.25 + Math.random() * 0.2,
            3.5 + i * 0.35,
            -2
        );

        escena.add(nube);
        humo.push(nube);
    }

    // MUÑECO DE NIEVE
    const muneco = new THREE.Group();

    function esfera(radio, material, y) {
        const objeto = new THREE.Mesh(
            new THREE.SphereGeometry(radio, 24, 24),
            material
        );

        objeto.position.y = y;
        objeto.castShadow = true;
        muneco.add(objeto);

        return objeto;
    }

    esfera(0.65, materialNieve, 0.65);
    esfera(0.48, materialNieve, 1.55);
    esfera(0.34, materialNieve, 2.23);

    // OJOS
    for (const x of [-0.12, 0.12]) {
        const ojo = new THREE.Mesh(
            new THREE.SphereGeometry(0.045, 12, 12),
            materialNegro
        );

        ojo.position.set(x, 2.29, 0.31);
        muneco.add(ojo);
    }

    // NARIZ
    const nariz = new THREE.Mesh(
        new THREE.ConeGeometry(0.09, 0.45, 10),
        new THREE.MeshStandardMaterial({
            color: 0xf47c32
        })
    );

    nariz.position.set(0, 2.16, 0.48);
    nariz.rotation.x = -Math.PI / 2;
    muneco.add(nariz);

    // BUFANDA
    const bufanda = new THREE.Mesh(
        new THREE.TorusGeometry(0.39, 0.09, 10, 30),
        materialRojo
    );

    bufanda.position.y = 1.83;
    muneco.add(bufanda);

    // SOMBRERO
    const ala = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.1, 20),
        materialNegro
    );

    ala.position.y = 2.55;
    muneco.add(ala);

    const copa = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.3, 0.5, 20),
        materialNegro
    );

    copa.position.y = 2.84;
    muneco.add(copa);

    // BRAZOS DEL MUÑECO
    function crearBrazo(x, rotacion) {
        const brazo = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.07, 1.1, 8),
            materialMadera
        );

        brazo.position.set(x, 1.55, 0);
        brazo.rotation.z = rotacion;
        muneco.add(brazo);

        return brazo;
    }

    const brazoIzquierdo = crearBrazo(-0.9, -1.1);
    const brazoDerecho = crearBrazo(0.9, 1.1);

    muneco.position.set(-2.6, 0, 1);
    escena.add(muneco);

    // SANTA CLAUS
    const santa = new THREE.Group();

    const materialTraje = new THREE.MeshStandardMaterial({
        color: 0xb92032,
        roughness: 0.65
    });

    const cuerpoSanta = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 24, 24),
        materialTraje
    );

    cuerpoSanta.scale.set(1, 1.15, 0.85);
    cuerpoSanta.position.y = 0.8;
    santa.add(cuerpoSanta);

    const cabezaSanta = new THREE.Mesh(
        new THREE.SphereGeometry(0.36, 24, 24),
        materialPiel
    );

    cabezaSanta.position.y = 1.65;
    santa.add(cabezaSanta);

    // BARBA
    const barba = new THREE.Mesh(
        new THREE.SphereGeometry(0.33, 20, 20),
        materialNieve
    );

    barba.scale.set(1, 1.1, 0.7);
    barba.position.set(0, 1.42, 0.22);
    santa.add(barba);

    // GORRO
    const gorroBase = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 20, 20),
        materialTraje
    );

    gorroBase.scale.set(1, 0.55, 1);
    gorroBase.position.y = 1.91;
    santa.add(gorroBase);

    const puntaGorro = new THREE.Mesh(
        new THREE.ConeGeometry(0.25, 0.65, 20),
        materialTraje
    );

    puntaGorro.position.set(0, 2.3, 0);
    puntaGorro.rotation.z = -0.25;
    santa.add(puntaGorro);

    const pompon = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 16, 16),
        materialNieve
    );

    pompon.position.set(-0.09, 2.63, 0);
    santa.add(pompon);

    // CINTURÓN
    const cinturon = new THREE.Mesh(
        new THREE.TorusGeometry(0.46, 0.09, 10, 30),
        materialNegro
    );

    cinturon.position.y = 0.75;
    cinturon.rotation.x = Math.PI / 2;
    santa.add(cinturon);

    const hebilla = new THREE.Mesh(
        new THREE.BoxGeometry(0.19, 0.19, 0.1),
        materialOro
    );

    hebilla.position.set(0, 0.75, 0.47);
    santa.add(hebilla);

    // BRAZO DE SANTA QUE SALUDA
    const brazoSanta = new THREE.Group();

    const brazoPieza = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.17, 0.65, 16),
        materialTraje
    );

    brazoPieza.position.y = -0.25;
    brazoSanta.add(brazoPieza);

    const mano = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 16, 16),
        materialNieve
    );

    mano.position.y = -0.6;
    brazoSanta.add(mano);

    brazoSanta.position.set(0.58, 1.2, 0);
    brazoSanta.rotation.z = -0.9;
    santa.add(brazoSanta);

    santa.position.set(0.1, 0, 1.7);
    santa.scale.set(0.8, 0.8, 0.8);
    escena.add(santa);

    // REGALOS
    function crearRegalo(x, z, color) {
        const grupo = new THREE.Group();

        const caja = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, 0.7, 0.7),
            new THREE.MeshStandardMaterial({ color })
        );

        caja.position.y = 0.35;
        caja.castShadow = true;
        grupo.add(caja);

        const cinta = new THREE.Mesh(
            new THREE.BoxGeometry(0.13, 0.73, 0.72),
            materialOro
        );

        cinta.position.y = 0.36;
        grupo.add(cinta);

        const tapa = new THREE.Mesh(
            new THREE.BoxGeometry(0.2, 0.15, 0.2),
            materialOro
        );

        tapa.position.y = 0.8;
        grupo.add(tapa);

        grupo.position.set(x, 0, z);
        escena.add(grupo);
    }

    crearRegalo(-1.8, 2.1, 0xb72c3b);
    crearRegalo(-1.1, 2.4, 0x2764a0);
    crearRegalo(1.2, 2.4, 0x2d855b);

    // NIEVE DEL ESCENARIO
    const cantidadNieve = 500;
    const posiciones = new Float32Array(cantidadNieve * 3);
    const velocidades = [];

    for (let i = 0; i < cantidadNieve; i++) {
        posiciones[i * 3] =
            (Math.random() - 0.5) * 18;

        posiciones[i * 3 + 1] =
            Math.random() * 12;

        posiciones[i * 3 + 2] =
            (Math.random() - 0.5) * 12;

        velocidades.push(0.015 + Math.random() * 0.025);
    }

    const geometriaNieve = new THREE.BufferGeometry();

    geometriaNieve.setAttribute(
        'position',
        new THREE.BufferAttribute(posiciones, 3)
    );

    const materialParticulas = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.07,
        transparent: true,
        opacity: 0.85
    });

    const particulas = new THREE.Points(
        geometriaNieve,
        materialParticulas
    );

    escena.add(particulas);

    // ANIMACIÓN
    let tiempo = 0;
    let activo = true;
    let cuadro;

    const posicionSanta = santa.position.y;
    const posicionMuneco = muneco.position.y;

    function animar() {
        if (!activo) return;

        cuadro = requestAnimationFrame(animar);
        tiempo += 0.025;

        // SANTA SE MUEVE Y SALUDA
        santa.position.y =
            posicionSanta + Math.sin(tiempo * 2) * 0.07;

        santa.rotation.y =
            Math.sin(tiempo * 1.2) * 0.16;

        brazoSanta.rotation.z =
            -0.9 + Math.sin(tiempo * 4) * 0.45;

        // MUÑECO DE NIEVE SE BALANCEA
        muneco.position.y =
            posicionMuneco + Math.sin(tiempo * 2.5) * 0.09;

        muneco.rotation.z =
            Math.sin(tiempo * 1.5) * 0.07;

        muneco.rotation.y =
            Math.sin(tiempo * 1.2) * 0.12;

        brazoIzquierdo.rotation.z =
            -1.1 + Math.sin(tiempo * 2.5) * 0.18;

        brazoDerecho.rotation.z =
            1.1 + Math.sin(tiempo * 2.5 + 1) * 0.18;

        // LUCES PARPADEANTES
        lucesArbol.forEach((luz, i) => {
            const brillo =
                0.8 + Math.sin(tiempo * 4 + i) * 0.35;

            luz.scale.setScalar(brillo);
        });

        // HUMO
        humo.forEach((nube, i) => {
            nube.position.y += 0.012;
            nube.position.x +=
                Math.sin(tiempo + i) * 0.002;

            nube.material.opacity = Math.max(
                0,
                0.25 - (nube.position.y - 3.5) * 0.025
            );

            if (nube.position.y > 6.5) {
                nube.position.y = 3.5;
                nube.material.opacity = 0.25;
            }
        });

        // NIEVE CAYENDO
        const posicionesActuales =
            geometriaNieve.attributes.position.array;

        for (let i = 0; i < cantidadNieve; i++) {
            posicionesActuales[i * 3 + 1] -= velocidades[i];

            posicionesActuales[i * 3] +=
                Math.sin(tiempo + i) * 0.002;

            if (posicionesActuales[i * 3 + 1] < 0) {
                posicionesActuales[i * 3 + 1] = 11;
            }
        }

        geometriaNieve.attributes.position.needsUpdate = true;

        renderizador.render(escena, camara);
    }

    animar();

    // AJUSTAR EL TAMAÑO
    const observador = new ResizeObserver(() => {
        const ancho = contenedor.clientWidth;
        const alto = contenedor.clientHeight;

        if (!ancho || !alto) return;

        camara.aspect = ancho / alto;
        camara.updateProjectionMatrix();

        renderizador.setSize(ancho, alto);
    });

    observador.observe(contenedor);

    // LIMPIEZA
    return {
        detener() {
            activo = false;
            cancelAnimationFrame(cuadro);
            observador.disconnect();

            escena.traverse(objeto => {
                if (objeto.geometry) {
                    objeto.geometry.dispose();
                }

                if (objeto.material) {
                    if (Array.isArray(objeto.material)) {
                        objeto.material.forEach(m => m.dispose());
                    } else {
                        objeto.material.dispose();
                    }
                }
            });

            renderizador.dispose();

            if (renderizador.domElement.parentNode === contenedor) {
                contenedor.removeChild(renderizador.domElement);
            }
        }
    };
}