export function iniciarNieve() {
    const canvas = document.getElementById('nieve');
    const ctx = canvas.getContext('2d');

    let ancho = 0;
    let alto = 0;
    let copos = [];
    let animacionActiva = true;
    let cuadro;

    function ajustarCanvas() {
        ancho = window.innerWidth;
        alto = window.innerHeight;

        const escala = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = ancho * escala;
        canvas.height = alto * escala;

        ctx.setTransform(escala, 0, 0, escala, 0, 0);

        crearCopos();
    }

    function crearCopos() {
        const cantidad = Math.min(
            130,
            Math.floor(ancho / 8)
        );

        copos = [];

        for (let i = 0; i < cantidad; i++) {
            copos.push({
                x: Math.random() * ancho,
                y: Math.random() * alto,
                radio: Math.random() * 2.5 + 0.7,
                velocidad: Math.random() * 1.2 + 0.4,
                movimiento: Math.random() * 0.8 - 0.4,
                transparencia: Math.random() * 0.5 + 0.3
            });
        }
    }

    function dibujar() {
        if (!animacionActiva) return;

        ctx.clearRect(0, 0, ancho, alto);

        copos.forEach(copo => {
            ctx.beginPath();

            ctx.arc(
                copo.x,
                copo.y,
                copo.radio,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(255,255,255,${copo.transparencia})`;
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#ffffff';
            ctx.fill();

            copo.y += copo.velocidad;
            copo.x += copo.movimiento;

            if (copo.y > alto + 5) {
                copo.y = -5;
                copo.x = Math.random() * ancho;
            }

            if (copo.x > ancho + 5) copo.x = 0;
            if (copo.x < -5) copo.x = ancho;
        });

        cuadro = requestAnimationFrame(dibujar);
    }

    window.addEventListener('resize', ajustarCanvas);

    ajustarCanvas();
    dibujar();

    return {
        alternar() {
            animacionActiva = !animacionActiva;

            if (animacionActiva) {
                dibujar();
            } else {
                cancelAnimationFrame(cuadro);
                ctx.clearRect(0, 0, ancho, alto);
            }

            return animacionActiva;
        }
    };
}