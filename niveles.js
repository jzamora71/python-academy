/* niveles.js (v3) — Página de contenido de cada nivel (se abre solo al seleccionar una tarjeta). */
(function () {
    "use strict";

    var NIVELES = [
        { n: 1, rango: "1–20", titulo: "Fundamentos de Python",
          resumen: "Aprenderás a escribir tus primeros programas: mostrar datos, guardar valores, hacer cálculos y trabajar con texto y listas.",
          temas: null /* se lee de nivel1.js */ },
        { n: 2, rango: "21–40", titulo: "Lógica y problemas",
          resumen: "Aprenderás a tomar decisiones, repetir tareas y organizar tu código en funciones, y a encontrar errores.",
          temas: ["Decisiones con if","Alternativas con else","Varias opciones con elif","Condiciones combinadas en decisiones","Decisiones dentro de decisiones","Repetir con while","Repetir con for","La función range()","Recorrer listas con for","break y continue","Contadores y acumuladores","Validar datos con bucles","Funciones: def","Parámetros","Devolver valores con return","Valores por defecto","Alcance de las variables","Leer mensajes de error","Depurar con print y pruebas manuales","Mini proyecto: calculadora con menú"] },
        { n: 3, rango: "41–60", titulo: "Datos y archivos",
          resumen: "Aprenderás a organizar información con estructuras de datos, guardarla en archivos y manejar errores de forma segura.",
          temas: ["Rebanadas (slices) de listas","Métodos de listas","Tuplas","Conjuntos","Diccionarios","Modificar diccionarios","Recorrer diccionarios","Listas de diccionarios","Comprensiones de listas","Ordenar y filtrar datos","Leer archivos de texto","Escribir archivos","El bloque with","Archivos CSV","Archivos JSON","try y except","Excepciones específicas","Validar con raise","Pruebas con assert","Mini proyecto: registro de datos en archivo"] },
        { n: 4, rango: "61–80", titulo: "Programación aplicada",
          resumen: "Aprenderás a estructurar programas con clases, guardar datos en una base de datos y llevar el control de versiones con Git y GitHub.",
          temas: ["Qué es la programación orientada a objetos","Clases y objetos","El método __init__ y los atributos","Métodos","Encapsulación","Herencia","Polimorfismo","Módulos e import","Entornos virtuales","Instalar paquetes con pip","Bases de datos relacionales","SQL básico: SELECT","INSERT, UPDATE y DELETE","sqlite3 en Python","Consultas con parámetros","Relaciones y JOIN","Git: init, add y commit","Ramas y merge","GitHub: repositorios remotos","Mini proyecto: app con clases y SQLite"] },
        { n: 5, rango: "81–100", titulo: "Desarrollo web",
          resumen: "Aprenderás a crear páginas y aplicaciones web con HTML, CSS, JavaScript y un backend en Python, cuidando la seguridad.",
          temas: ["Estructura de una página HTML","Formularios HTML","CSS básico","Diseño adaptable (responsive)","JavaScript básico","El DOM y los eventos","Pedir datos con fetch","JSON y APIs","Cómo funciona HTTP","Introducción a Flask","Rutas y plantillas","Formularios en Flask","Base de datos en una app web","Crear tu propia API","Inicio de sesión básico","Contraseñas y hash","Validación de datos e inyección SQL","Secretos y variables de entorno","Probar una app web","Mini proyecto: app web completa"] },
        { n: 6, rango: "101–120", titulo: "Junior Developer",
          resumen: "Aprenderás a terminar un proyecto profesional, publicarlo, armar tu portafolio y prepararte para entrevistas de trabajo.",
          temas: ["Elegir y planear el proyecto final","Requisitos y alcance","Diseño de los datos","Estructura del repositorio","Construcción, parte 1","Construcción, parte 2","Pruebas del proyecto","Documentación: el README","Revisión de código","Refactorizar","Despliegue","Variables de entorno en producción","Dominio y HTTPS","Tu portafolio","GitHub profesional","CV técnico","LinkedIn","Entrevistas técnicas","Entrevistas de comportamiento","Presentación del proyecto final"] }
    ];

    var CSS = [
        ".card.nivel-click{cursor:pointer}",
        ".card.nivel-click:hover{transform:translate(-2px,-2px);box-shadow:8px 8px 0 var(--neo-ink)}",
        ".card.nivel-click:focus-visible{outline:3px solid #fff;outline-offset:4px}",
        ".card .nivel-ver{display:block;margin-top:14px;font-weight:bold;font-size:14px;color:var(--neo-ink)}",
        "#nivel-pagina{position:fixed;inset:0;z-index:1000;overflow-y:auto;background:var(--bg);color:var(--white)}",
        "#nivel-pagina[hidden]{display:none}",
        ".np-wrap{max-width:1000px;margin:0 auto;padding:28px 24px 70px}",
        ".np-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:26px}",
        ".np-head{padding:26px;border:3px solid var(--neo-ink);box-shadow:6px 6px 0 var(--neo-ink);color:#111827;margin-bottom:30px}",
        ".np-head .number{display:inline-block;padding:4px 7px;color:var(--neo-ink);background:rgba(255,255,255,.58);border:2px solid var(--neo-ink)}",
        ".np-head h2{margin:14px 0 8px;color:#111827}",
        ".np-head p{margin:0;color:#243247;font-size:17px}",
        "#nivel-pagina h3{margin:0 0 14px}",
        ".np-lista{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:10px}",
        ".np-item{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;padding:12px 14px;background:var(--card);color:var(--white);border:1px solid var(--border);border-radius:9px;font:inherit}",
        "button.np-item{cursor:pointer}",
        "button.np-item:hover{border-color:var(--blue)}",
        ".np-num{flex:0 0 auto;min-width:38px;color:var(--blue);font-weight:bold}",
        ".np-soon{margin-left:auto;flex:0 0 auto;font-size:12px;color:var(--muted)}",
        ".np-done{margin-left:auto;flex:0 0 auto;font-size:12px;color:var(--green)}",
        ".np-aviso{margin-top:26px;color:var(--muted)}",
        ".np-prog{color:var(--muted);font-size:14px}",
        ".np-bloque{margin:0 0 20px;padding:16px 18px;background:var(--card);border:1px solid var(--border);border-radius:10px}",
        ".np-bloque p{margin:8px 0 0;color:var(--muted)}",
        ".np-code{margin:0 0 20px;font:15px/1.6 Consolas,monospace}",
        ".np-opciones{display:grid;gap:8px;margin-top:12px}",
        ".np-opcion{text-align:left;padding:10px 14px;background:#08182c;color:var(--white);border:1px solid var(--border);border-radius:9px;font:inherit;cursor:pointer}",
        ".np-opcion:hover:not(:disabled){border-color:var(--blue)}",
        ".np-opcion:disabled{cursor:default;opacity:.75}",
        ".np-feedback{margin-top:12px;min-height:22px}",
        ".np-feedback.ok{color:var(--green)}",
        ".np-feedback.mal{color:#fca5a5}",
        ".np-controles{display:flex;flex-wrap:wrap;gap:12px;margin-top:10px}"
    ].join("\n");

    var estilo = document.createElement("style");
    estilo.textContent = CSS;
    document.head.appendChild(estilo);

    var pagina = document.createElement("div");
    pagina.id = "nivel-pagina";
    pagina.hidden = true;
    pagina.setAttribute("role", "dialog");
    pagina.setAttribute("aria-modal", "true");
    pagina.setAttribute("aria-label", "Contenido del nivel");
    document.body.appendChild(pagina);


    /* Lecciones de los niveles 2 a 6: se activan solas cuando existe su archivo (nivel2.js, nivel3.js...). */
    var DATOS = {
        2: typeof leccionesNivel2 !== "undefined" ? leccionesNivel2 : null,
        3: typeof leccionesNivel3 !== "undefined" ? leccionesNivel3 : null,
        4: typeof leccionesNivel4 !== "undefined" ? leccionesNivel4 : null,
        5: typeof leccionesNivel5 !== "undefined" ? leccionesNivel5 : null,
        6: typeof leccionesNivel6 !== "undefined" ? leccionesNivel6 : null
    };

    var vista = "lista";

    function claveProgreso(n) { return "python-academy-level-" + n + "-completed-v1"; }

    function leerProgreso(n) {
        try {
            var g = JSON.parse(localStorage.getItem(claveProgreso(n)) || "[]");
            return new Set(g.filter(function (x) { return Number.isInteger(x) && x >= 0 && x < 20; }));
        } catch (_) { return new Set(); }
    }

    function guardarProgreso(n, set) {
        try { localStorage.setItem(claveProgreso(n), JSON.stringify(Array.from(set))); } catch (_) {}
    }

    var tarjetaOrigen = null;

    function esc(t) {
        return String(t).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    function temasDe(nivel) {
        if (nivel.n === 1 && typeof leccionesNivel1 !== "undefined") {
            return leccionesNivel1.map(function (l) { return l.title; });
        }
        var datos = DATOS[nivel.n];
        return (nivel.temas || []).map(function (t, i) {
            return datos && datos[i] ? datos[i].title : t;
        });
    }

    function abrir(n, desdeHash) {
        var nivel = NIVELES[n - 1];
        if (!nivel) return;
        var tarjeta = document.querySelectorAll("#niveles .card")[n - 1];
        var color = tarjeta ? getComputedStyle(tarjeta).backgroundColor : "#fde047";
        var temas = temasDe(nivel);
        var primero = (n - 1) * 20 + 1;
        var esN1 = n === 1;
        var items = temas.map(function (t, i) {
            var num = String(primero + i).padStart(2, "0");
            if (esN1) {
                var hecha = typeof leccionesCompletadasNivel1 !== "undefined" && leccionesCompletadasNivel1.has(i);
                return '<li><button type="button" class="np-item" data-leccion="' + i + '"><span class="np-num">' + num + '</span><span>' + esc(t) + '</span>' +
                       (hecha ? '<span class="np-done">✔ completada</span>' : '') + '</button></li>';
            }
            if (DATOS[n] && DATOS[n][i]) {
                var lista = leerProgreso(n);
                return '<li><button type="button" class="np-item" data-leccion="' + i + '"><span class="np-num">' + num + '</span><span>' + esc(t) + '</span>' +
                       (lista.has(i) ? '<span class="np-done">✔ completada</span>' : '') + '</button></li>';
            }
            return '<li><div class="np-item"><span class="np-num">' + num + '</span><span>' + esc(t) + '</span><span class="np-soon">Próximamente</span></div></li>';
        }).join("");
        var hayDatos = n === 1 || !!DATOS[n];

        pagina.innerHTML =
            '<div class="np-wrap">' +
              '<div class="np-top">' +
                '<button type="button" class="btn btn-outline" id="np-volver" style="margin-left:0">← Volver a la ruta</button>' +
                (hayDatos ? '<button type="button" class="btn" id="np-empezar">Empezar Nivel ' + n + '</button>' : '') +
              '</div>' +
              '<div class="np-head" style="background:' + color + '">' +
                '<span class="number">NIVEL ' + String(n).padStart(2, "0") + ' · LECCIONES ' + nivel.rango + '</span>' +
                '<h2>' + esc(nivel.titulo) + '</h2>' +
                '<p>' + esc(nivel.resumen) + '</p>' +
              '</div>' +
              '<h3>Lo que vas a aprender (' + temas.length + ' temas)</h3>' +
              '<ul class="np-lista">' + items + '</ul>' +
              (hayDatos ? '<p class="np-aviso">Haz clic en un tema para ir directo a esa lección.</p>'
                    : '<p class="np-aviso">Este nivel está en preparación. Aquí ves la lista de temas que se van a tratar.</p>') +
            '</div>';

        vista = "lista";
        pagina.hidden = false;
        document.body.style.overflow = "hidden";
        pagina.scrollTop = 0;
        if (!desdeHash) history.pushState({ nivel: n }, "", "#nivel-detalle-" + n);
        pagina.querySelector("#np-volver").focus();

        pagina.querySelector("#np-volver").addEventListener("click", cerrar);
        if (hayDatos) {
            pagina.querySelector("#np-empezar").addEventListener("click", function () {
                if (esN1) irALeccion(0); else mostrarLeccion(n, 0);
            });
            pagina.querySelectorAll("button.np-item").forEach(function (b) {
                b.addEventListener("click", function () {
                    var i = Number(b.dataset.leccion);
                    if (esN1) irALeccion(i); else mostrarLeccion(n, i);
                });
            });
        }
    }

    function mostrarLeccion(n, i) {
        var nivel = NIVELES[n - 1];
        var datos = DATOS[n];
        var l = datos && datos[i];
        if (!l) return;
        var tarjeta = document.querySelectorAll("#niveles .card")[n - 1];
        var color = tarjeta ? getComputedStyle(tarjeta).backgroundColor : "#fde047";
        var numero = (n - 1) * 20 + i + 1;
        var progreso = leerProgreso(n);
        var total = datos.length;

        pagina.innerHTML =
            '<div class="np-wrap">' +
              '<div class="np-top">' +
                '<button type="button" class="btn btn-outline" id="lc-lista" style="margin-left:0">← Temas del nivel ' + n + '</button>' +
                '<span class="np-prog" id="lc-prog">' + progreso.size + ' de ' + total + ' lecciones completadas</span>' +
              '</div>' +
              '<div class="np-head" style="background:' + color + '">' +
                '<span class="number">NIVEL ' + String(n).padStart(2, "0") + ' · LECCIÓN ' + numero + '</span>' +
                '<h2>' + esc(l.title) + '</h2>' +
                '<p><strong>Al terminar podrás:</strong> ' + esc(l.goal) + '</p>' +
              '</div>' +
              '<div class="np-bloque"><strong>Explicación sencilla</strong><p>' + esc(l.explanation) + '</p></div>' +
              '<h3>Ejemplo paso a paso</h3>' +
              '<pre class="np-code"><code>' + esc(l.example) + '</code></pre>' +
              '<div class="np-bloque"><strong>Práctica guiada</strong><p>' + esc(l.practice) + '</p></div>' +
              '<div class="np-bloque"><strong>Tu reto</strong><p>' + esc(l.challenge) + '</p></div>' +
              '<div class="np-bloque np-quiz"><strong>Comprueba lo aprendido</strong><p>' + esc(l.question) + '</p>' +
                '<div class="np-opciones" role="group" aria-label="Opciones de respuesta">' +
                  l.options.map(function (o, k) { return '<button type="button" class="np-opcion" data-op="' + k + '">' + esc(o) + '</button>'; }).join("") +
                '</div>' +
                '<div class="np-feedback" id="lc-feedback" role="status" aria-live="polite">' +
                  (progreso.has(i) ? '✔ Ya completaste esta lección.' : '') + '</div>' +
              '</div>' +
              '<div class="np-controles">' +
                '<button type="button" class="btn btn-outline" id="lc-ant" style="margin-left:0"' + (i === 0 ? ' disabled' : '') + '>Anterior</button>' +
                '<button type="button" class="btn" id="lc-lab">Probar ejemplo en el laboratorio</button>' +
                '<button type="button" class="btn btn-outline" id="lc-sig" style="margin-left:0"' + (i === total - 1 ? ' disabled' : '') + '>Siguiente lección</button>' +
              '</div>' +
              '<p class="np-aviso">Responde bien la comprobación para guardar esta lección como completada en este dispositivo.</p>' +
            '</div>';

        vista = "leccion";
        pagina.scrollTop = 0;
        pagina.querySelector("#lc-lista").focus();

        pagina.querySelector("#lc-lista").addEventListener("click", function () { abrir(n, true); });
        pagina.querySelector("#lc-ant").addEventListener("click", function () { if (i > 0) mostrarLeccion(n, i - 1); });
        pagina.querySelector("#lc-sig").addEventListener("click", function () { if (i < total - 1) mostrarLeccion(n, i + 1); });
        pagina.querySelector("#lc-lab").addEventListener("click", function () {
            var editor = document.getElementById("codigo-python");
            if (!editor) return;
            if (editor.value.trim() && !window.confirm("¿Reemplazar el código actual del laboratorio con el ejemplo de esta lección?")) return;
            editor.value = l.example;
            ocultar();
            history.replaceState(null, "", "#laboratorio");
            var lab = document.getElementById("laboratorio");
            if (lab) lab.scrollIntoView({ behavior: "smooth", block: "start" });
            editor.focus();
        });
        pagina.querySelectorAll(".np-opcion").forEach(function (b) {
            b.addEventListener("click", function () {
                var ok = Number(b.dataset.op) === l.answer;
                var fb = pagina.querySelector("#lc-feedback");
                if (ok) {
                    pagina.querySelectorAll(".np-opcion").forEach(function (x) { x.disabled = true; });
                    fb.textContent = "¡Correcto! " + l.reason;
                    fb.className = "np-feedback ok";
                    progreso.add(i);
                    guardarProgreso(n, progreso);
                    pagina.querySelector("#lc-prog").textContent = progreso.size + " de " + total + " lecciones completadas";
                } else {
                    fb.textContent = "Aún no. Pista: " + l.hint;
                    fb.className = "np-feedback mal";
                }
            });
        });
    }

    function ocultar() {
        pagina.hidden = true;
        document.body.style.overflow = "";
    }

    function cerrar() {
        if (history.state && history.state.nivel) { history.back(); }
        else { history.replaceState(null, "", "#niveles"); ocultar(); }
        if (tarjetaOrigen) tarjetaOrigen.focus();
    }

    function irALeccion(i) {
        ocultar();
        if (typeof indiceLeccionActual !== "undefined" && typeof mostrarLeccionNivel1 === "function") {
            indiceLeccionActual = i;
            mostrarLeccionNivel1();
        }
        history.replaceState(null, "", "#nivel-1");
        var destino = document.getElementById("nivel-1");
        if (destino) destino.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    document.querySelectorAll("#niveles .card").forEach(function (tarjeta, i) {
        tarjeta.classList.add("nivel-click");
        tarjeta.setAttribute("role", "button");
        tarjeta.setAttribute("tabindex", "0");
        tarjeta.setAttribute("aria-label", "Ver los temas del nivel " + (i + 1));
        var ver = document.createElement("span");
        ver.className = "nivel-ver";
        ver.textContent = "Ver temas →";
        tarjeta.appendChild(ver);
        var abrirTarjeta = function () { tarjetaOrigen = tarjeta; abrir(i + 1, false); };
        tarjeta.addEventListener("click", abrirTarjeta);
        tarjeta.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirTarjeta(); }
        });
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !pagina.hidden) {
            var m = /^#nivel-detalle-([1-6])$/.exec(location.hash);
            if (vista === "leccion" && m) abrir(Number(m[1]), true); else cerrar();
        }
    });

    function segunHash() {
        var m = /^#nivel-detalle-([1-6])$/.exec(location.hash);
        if (m) abrir(Number(m[1]), true); else ocultar();
    }
    window.addEventListener("hashchange", segunHash);
    window.addEventListener("popstate", segunHash);
    segunHash();
})();