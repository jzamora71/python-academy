const leccionesNivel1 = [
    {
        title: "Tu primer programa",
        goal: "Ejecutar una instrucción y observar su resultado.",
        explanation: "Python lee las instrucciones de arriba hacia abajo. print() muestra información en la pantalla.",
        example: "print(\"Hola, mundo\")",
        practice: "Cambia el mensaje para que salude a tu equipo de trabajo.",
        challenge: "Escribe dos instrucciones print(): una con tu nombre y otra con una meta profesional.",
        question: "¿Qué función muestra texto en la pantalla?",
        options: ["show()", "print()", "display_text()"],
        answer: 1,
        hint: "Es la función que aparece en el ejemplo.",
        reason: "print() envía texto o valores a la salida del programa."
    },
    {
        title: "Comentarios y lectura de código",
        goal: "Agregar una nota que Python no ejecuta.",
        explanation: "El símbolo # inicia un comentario. Sirve para explicar una decisión o dejar una nota breve a otra persona que lea el código.",
        example: "# Muestra un saludo\nprint(\"Hola\")",
        practice: "Añade un comentario que explique qué muestra el programa.",
        challenge: "Escribe un programa con dos líneas de código y un comentario útil, sin repetir lo que ya se entiende del nombre.",
        question: "¿Qué símbolo inicia un comentario de una línea en Python?",
        options: ["//", "#", "--"],
        answer: 1,
        hint: "Mira el primer carácter de la primera línea del ejemplo.",
        reason: "En Python, # hace que el resto de esa línea sea un comentario."
    },
    {
        title: "Variables: guardar valores",
        goal: "Guardar un dato con un nombre para reutilizarlo.",
        explanation: "Una asignación guarda un valor en una variable. El signo = asigna; no significa que ambos lados sean una pregunta de igualdad.",
        example: "nombre = \"Ana\"\nprint(nombre)",
        practice: "Crea una variable llamada ciudad y muestra su valor.",
        challenge: "Guarda el nombre de un proyecto y el número de tareas pendientes; muestra ambos.",
        question: "¿Qué hace la instrucción edad = 25?",
        options: ["Guarda 25 en la variable edad", "Compara edad con 25", "Muestra edad en la pantalla"],
        answer: 0,
        hint: "En esta unidad, = asigna un valor.",
        reason: "La variable edad queda asociada con el número 25."
    },
        {
        title: "Nombres claros y estilo snake_case",
        goal: "Elegir nombres de variables legibles y válidos.",
        explanation: "Los nombres pueden usar letras, números y guion bajo; no comienzan con número ni contienen espacios. En Python suele usarse snake_case, como total_pedido.",
        example: "totalpedido = 42.50\nprint(totalpedido)",
        practice: "Cambia totalpedido por total_pedido en las dos líneas y ejecuta de nuevo.",
        challenge: "Crea nombres para el precio unitario, la cantidad y el total de una orden.",
        question: "¿Cuál es un nombre válido y claro en Python?",
        options: ["2do_total", "total pedido", "total_pedido"],
        answer: 2,
        hint: "Usa guion bajo entre palabras y no empieces con un número.",
        reason: "total_pedido sigue las reglas de nombres y separa las palabras con guion bajo."
    },
    {
        title: "Texto: cadenas de caracteres",
        goal: "Crear valores de texto con comillas.",
        explanation: "Una cadena representa texto. Puede escribirse entre comillas simples o dobles; abre y cierra con el mismo tipo.",
        example: "mensaje = \"Listo para aprender\"\nprint(mensaje)",
        practice: "Crea una cadena para el nombre de un lenguaje de programación.",
        challenge: "Guarda una descripción corta de una aplicación y muéstrala.",
        question: "¿Cuál de estas líneas crea texto válido?",
        options: ["lenguaje = Python", "lenguaje = \"Python\"", "lenguaje = (Python)"],
        answer: 1,
        hint: "El texto debe ir entre comillas.",
        reason: "Las comillas indican que Python debe tratar Python como texto."
    },
    {
        title: "Números enteros y decimales",
        goal: "Distinguir int y float y usarlos en cálculos.",
        explanation: "int representa números enteros como 8. float representa decimales como 8.5. En Python el decimal se escribe con punto.",
        example: "piezas = 8\nprecio = 8.50\nprint(piezas, precio)",
        practice: "Crea una variable entera con la cantidad de artículos y otra decimal con su precio.",
        challenge: "Calcula el costo de tres artículos que cuestan 4.75 cada uno.",
        question: "¿Qué tipo representa normalmente el valor 4.75?",
        options: ["int", "float", "str"],
        answer: 1,
        hint: "El valor tiene una parte decimal.",
        reason: "Los números con punto decimal se representan normalmente como float."
    },
    {
        title: "Operaciones aritméticas",
        goal: "Sumar, restar, multiplicar y dividir números.",
        explanation: "Python usa + para sumar, - para restar, * para multiplicar y / para dividir. El resultado de / es un número decimal.",
        example: "subtotal = 4 * 3\nprint(subtotal)",
        practice: "Calcula el costo de cinco unidades a 12 dólares cada una.",
        challenge: "Calcula un subtotal, añade 8 dólares de envío y muestra el total.",
        question: "¿Qué operador multiplica dos números?",
        options: ["x", "*", "%"],
        answer: 1,
        hint: "En Python se escribe con el símbolo de asterisco.",
        reason: "El operador * representa multiplicación."
    },
    {
        title: "Orden de operaciones y paréntesis",
        goal: "Controlar qué cálculo se realiza primero.",
        explanation: "Python sigue el orden matemático usual: primero paréntesis, luego multiplicación y división, y después suma y resta. Usa paréntesis para que tu intención sea explícita.",
        example: "resultado = (2 + 3) * 4\nprint(resultado)",
        practice: "Calcula el costo de cuatro artículos después de aplicar un descuento de 2 al precio de 10.",
        challenge: "Escribe una expresión para repartir por igual (precio + envío) entre tres personas.",
        question: "¿Cuánto vale (2 + 3) * 4?",
        options: ["14", "20", "24"],
        answer: 1,
        hint: "Resuelve primero lo que está dentro del paréntesis.",
        reason: "2 + 3 es 5, y 5 multiplicado por 4 es 20."
    },
        {
        title: "Tipos de datos y conversiones",
        goal: "Identificar el tipo de un valor y convertirlo cuando hace falta.",
        explanation: "type(valor) permite inspeccionar el tipo. int(), float() y str() convierten valores cuando la conversión es válida.",
        example: "texto = \"12\"\nnumero = int(texto)\nprint(type(texto))\nprint(type(numero))\nprint(numero + 3)",
        practice: "Convierte la cadena \"7.5\" en un número decimal y súmale 1.",
        challenge: "Convierte el número 25 a texto y crea un mensaje que lo incluya.",
        question: "¿Qué resultado produce int(\"12\") + 3?",
        options: ["123", "15", "Error en todos los casos"],
        answer: 1,
        hint: "Primero convierte \"12\" de texto a número entero.",
        reason: "int(\"12\") produce 12; después 12 + 3 produce 15."
    },
    {
        title: "Entrada con input()",
        goal: "Pedir un dato al usuario y convertirlo si es numérico.",
        explanation: "input() lee lo que escribe la persona y siempre lo devuelve como texto. Para calcular con esa respuesta hay que convertirla a int o float.",
        example: "nombre = input(\"¿Cómo te llamas? \")\nprint(\"Hola\", nombre)",
        practice: "Pide el nombre del proyecto y muéstralo en un saludo.",
        challenge: "Pide una cantidad y conviértela a entero antes de usarla en un cálculo.",
        question: "¿Qué tipo devuelve input() antes de una conversión?",
        options: ["str", "int", "bool"],
        answer: 0,
        hint: "Lo que se escribe en el teclado se recibe primero como texto.",
        reason: "input() devuelve una cadena, incluso cuando se escribe un número."
    },
    {
        title: "Mensajes con f-strings",
        goal: "Insertar variables dentro de un mensaje legible.",
        explanation: "Una f-string empieza con la letra f antes de la comilla. Las expresiones entre llaves se reemplazan por sus valores.",
        example: "nombre = \"Luis\"\nprint(f\"Hola, {nombre}\")",
        practice: "Crea un mensaje que incluya el nombre de una aplicación.",
        challenge: "Muestra una factura con el nombre del artículo y su precio.",
        question: "¿Cuál es la forma correcta de insertar nombre en un f-string?",
        options: ["print(\"Hola, nombre\")", "print(f\"Hola, {nombre}\")", "print(\"Hola, {nombre}\")"],
        answer: 1,
        hint: "Necesitas la letra f y llaves alrededor de la variable.",
        reason: "La f-string evalúa la variable dentro de las llaves."
    },
    {
        title: "Valores booleanos",
        goal: "Reconocer True y False como valores lógicos.",
        explanation: "bool tiene dos valores: True y False. La primera letra va en mayúscula. Las comparaciones y algunas funciones producen valores booleanos.",
        example: "esta_completo = True\nprint(esta_completo)",
        practice: "Crea una variable booleana que indique si una tarea está pendiente.",
        challenge: "Compara dos cantidades y guarda el resultado en una variable.",
        question: "¿Cuál es un valor booleano válido en Python?",
        options: ["true", "TRUE", "True"],
        answer: 2,
        hint: "Python distingue entre mayúsculas y minúsculas.",
        reason: "El valor lógico se escribe exactamente como True o False."
    },
    {
        title: "Comparar valores",
        goal: "Usar comparaciones para obtener True o False.",
        explanation: "== pregunta si dos valores son iguales; != pregunta si son distintos. También existen >, <, >= y <=. No confundas == con =.",
        example: "edad = 20\nprint(edad >= 18)",
        practice: "Comprueba si una cantidad es igual a 10.",
        challenge: "Compara un subtotal con un presupuesto y muestra el resultado booleano.",
        question: "¿Qué operador pregunta si dos valores son iguales?",
        options: ["=", "==", ">="],
        answer: 1,
        hint: "La asignación usa un signo; la comparación usa dos.",
        reason: "== compara valores y devuelve True o False."
    },
    {
        title: "Combinar condiciones lógicas",
        goal: "Combinar resultados booleanos con and, or y not.",
        explanation: "and requiere que ambas expresiones sean verdaderas. or requiere que al menos una lo sea. not invierte un valor lógico. Las estructuras if se estudian en el Nivel 2.",
        example: "tiene_id = True\nes_adulto = True\nprint(tiene_id and es_adulto)",
        practice: "Crea dos valores booleanos y prueba qué resultado produce and.",
        challenge: "Escribe una expresión que sea verdadera si hay efectivo o tarjeta disponible.",
        question: "Con and, ¿qué debe ocurrir para obtener True?",
        options: ["Al menos una condición es True", "Ambas condiciones son True", "Ambas condiciones son False"],
        answer: 1,
        hint: "and significa que las dos partes deben cumplirse.",
        reason: "and produce True solamente cuando ambas expresiones son verdaderas."
    },
        {
        title: "El valor None",
        goal: "Representar que todavía no hay un valor disponible.",
        explanation: "None es un valor especial que representa ausencia de dato. Es diferente de 0, False y una cadena vacía. Para saber si una variable no tiene valor se usa is None, que devuelve True o False.",
        example: "fecha_entrega = None\nprint(fecha_entrega)\nprint(fecha_entrega is None)",
        practice: "Crea una variable que represente que una tarea aún no tiene fecha asignada.",
        challenge: "Guarda None en una variable y comprueba con is None que está vacía. Luego asígnale una fecha y comprueba de nuevo.",
        question: "¿Qué expresa normalmente None?",
        options: ["El número cero", "La ausencia de un valor", "Una cadena vacía"],
        answer: 1,
        hint: "No es un número ni texto; significa que el dato no está disponible.",
        reason: "None representa intencionalmente que no hay un valor."
    },
    {
        title: "Métodos básicos de texto",
        goal: "Limpiar y transformar cadenas con métodos comunes.",
        explanation: ".strip() quita espacios al principio y al final; .lower() convierte letras a minúsculas; .upper() a mayúsculas. Estos métodos devuelven una cadena nueva.",
        example: "entrada = \"  Python  \"\nprint(entrada.strip().lower())",
        practice: "Limpia espacios alrededor de un nombre que venga de input().",
        challenge: "Compara una respuesta sin que las mayúsculas o espacios externos afecten el resultado.",
        question: "¿Qué método quita espacios de los extremos de una cadena?",
        options: [".strip()", ".remove()", ".delete()"],
        answer: 0,
        hint: "El ejemplo usa este método antes de .lower().",
        reason: ".strip() elimina espacios en blanco al inicio y al final."
    },
    {
        title: "Listas: varios valores en orden",
        goal: "Crear una lista para guardar una colección ordenada.",
        explanation: "Una lista usa corchetes y separa sus elementos con comas. Mantiene un orden y puede modificarse después.",
        example: "herramientas = [\"Python\", \"Git\", \"SQL\"]\nprint(herramientas)",
        practice: "Crea una lista con tres temas que quieras aprender.",
        challenge: "Crea una lista de tres costos de materiales y muéstrala.",
        question: "¿Qué símbolos delimitan una lista?",
        options: ["( )", "[ ]", "{ }"],
        answer: 1,
        hint: "La lista del ejemplo empieza con corchete izquierdo.",
        reason: "Las listas de Python se escriben entre corchetes."
    },
        {
        title: "Índices y posiciones",
        goal: "Leer un elemento de una lista con un índice.",
        explanation: "Los índices empiezan en cero: el primer elemento está en la posición 0, el segundo en la 1. El índice -1 apunta al último elemento. Un índice fuera del rango causa IndexError.",
        example: "lenguajes = [\"Python\", \"JavaScript\"]\nprint(lenguajes[0])\nprint(lenguajes[-1])",
        practice: "Muestra el segundo elemento de una lista de tres proyectos.",
        challenge: "Imprime el primer y el último elemento de una lista de cuatro nombres, usando 0 y -1.",
        question: "¿Qué índice tiene el primer elemento de una lista?",
        options: ["1", "0", "-1"],
        answer: 1,
        hint: "Los índices de Python comienzan a contar desde cero.",
        reason: "El primer elemento ocupa el índice 0."
    },
    {
        title: "Añadir elementos y contar",
        goal: "Añadir un elemento al final y conocer el tamaño de una lista.",
        explanation: ".append(valor) agrega un elemento al final. len(lista) devuelve cuántos elementos contiene.",
        example: "tareas = [\"leer\"]\ntareas.append(\"practicar\")\nprint(len(tareas))",
        practice: "Añade una tarea a una lista y muestra cuántas tareas hay.",
        challenge: "Añade un cuarto material a una lista y calcula cuántos materiales registrarás.",
        question: "¿Qué devuelve len([\"a\", \"b\", \"c\"])?",
        options: ["2", "3", "4"],
        answer: 1,
        hint: "len cuenta los elementos que ya están dentro.",
        reason: "La lista contiene tres elementos, por eso len devuelve 3."
    },
    {
        title: "Tu primer cálculo aplicado",
        goal: "Combinar variables, números y operadores para resolver una necesidad real.",
        explanation: "Un programa útil recibe datos, los guarda, calcula un resultado y lo presenta claramente. En el ejemplo, :.2f muestra el decimal con dos cifras. Aquí usamos lo aprendido; las decisiones y repeticiones llegan en el Nivel 2.",
        example: "precio = 12.50\ncantidad = 4\ntotal = precio * cantidad\nprint(f\"Total: ${total:.2f}\")",
        practice: "Cambia el precio y la cantidad, ejecuta el ejemplo y verifica el total manualmente.",
        challenge: "Calcula subtotal, impuesto dado por una tasa y total final; imprime cada resultado con dos decimales.",
        question: "Si un artículo cuesta 12.50 y compras 4, ¿cuál es el subtotal?",
        options: ["16.50", "50.00", "125.00"],
        answer: 1,
        hint: "Multiplica el precio por la cantidad.",
        reason: "12.50 multiplicado por 4 es 50.00."
    }
];

const claveProgresoNivel1 = "python-academy-level-1-completed-v1";
let indiceLeccionActual = 0;
let leccionesCompletadasNivel1 = cargarProgresoNivel1();

function cargarProgresoNivel1() {
    try {
        const guardado = JSON.parse(localStorage.getItem(claveProgresoNivel1) || "[]");
        return new Set(guardado.filter(n => Number.isInteger(n) && n >= 0 && n < leccionesNivel1.length));
    } catch (_) {
        return new Set();
    }
}

function guardarProgresoNivel1() {
    try {
        localStorage.setItem(claveProgresoNivel1, JSON.stringify([...leccionesCompletadasNivel1]));
    } catch (_) {
        // El curso sigue funcionando aunque el navegador no permita guardar progreso.
    }
}

function escaparHtmlNivel1(valor) {
    return String(valor).replace(/[&<>\"']/g, caracter => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[caracter]));
}

function actualizarProgresoNivel1() {
    const total = leccionesCompletadasNivel1.size;
    const label = document.getElementById("lesson-progress-label");
    const fill = document.getElementById("lesson-progress-fill");
    const track = document.querySelector(".lesson-progress-track");
    if (label) label.textContent = `${total} de ${leccionesNivel1.length} lecciones completadas`;
    if (fill) fill.style.width = `${(total / leccionesNivel1.length) * 100}%`;
    if (track) track.setAttribute("aria-valuenow", String(total));
}

function mostrarListaNivel1() {
    const list = document.getElementById("lesson-list");
    list.innerHTML = "";
    leccionesNivel1.forEach((leccion, indice) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = `${String(indice + 1).padStart(2, "0")} · ${leccion.title}`;
        boton.setAttribute("aria-current", indice === indiceLeccionActual ? "step" : "false");
        boton.setAttribute("aria-label", `Lección ${indice + 1}: ${leccion.title}${leccionesCompletadasNivel1.has(indice) ? ", completada" : ""}`);
        if (leccionesCompletadasNivel1.has(indice)) boton.classList.add("is-complete");
        boton.addEventListener("click", () => {
            indiceLeccionActual = indice;
            mostrarLeccionNivel1();
        });
        list.appendChild(boton);
    });
}

function mostrarLeccionNivel1() {
    const leccion = leccionesNivel1[indiceLeccionActual];
    const panel = document.getElementById("lesson-view");
    panel.innerHTML = `
        <div class="lesson-kicker">LECCIÓN ${String(indiceLeccionActual + 1).padStart(2, "0")} DE 20</div>
        <h3>${escaparHtmlNivel1(leccion.title)}</h3>
        <div class="lesson-objective"><strong>Al terminar podrás:</strong><br>${escaparHtmlNivel1(leccion.goal)}</div>
        <div class="lesson-explanation"><strong>Explicación sencilla</strong><p>${escaparHtmlNivel1(leccion.explanation)}</p></div>
        <h4>Ejemplo paso a paso</h4>
        <pre><code>${escaparHtmlNivel1(leccion.example)}</code></pre>
        <div class="lesson-task"><strong>Práctica guiada</strong><p>${escaparHtmlNivel1(leccion.practice)}</p></div>
        <div class="lesson-challenge"><strong>Tu reto</strong><p>${escaparHtmlNivel1(leccion.challenge)}</p></div>
        <div class="lesson-quiz">
            <strong>Comprueba lo aprendido</strong>
            <p>${escaparHtmlNivel1(leccion.question)}</p>
            <div class="lesson-options" role="group" aria-label="Opciones de respuesta">
                ${leccion.options.map((opcion, i) => `<button class="lesson-option" type="button" data-option="${i}">${escaparHtmlNivel1(opcion)}</button>`).join("")}
            </div>
            <div class="lesson-feedback" id="lesson-feedback" role="status" aria-live="polite"></div>
        </div>
        <div class="lesson-controls">
            <button class="btn btn-outline" id="lesson-previous" type="button" ${indiceLeccionActual === 0 ? "disabled" : ""}>Anterior</button>
            <button class="btn" id="lesson-load-example" type="button">Probar ejemplo en el laboratorio</button>
            <button class="btn btn-outline" id="lesson-next" type="button" ${indiceLeccionActual === leccionesNivel1.length - 1 ? "disabled" : ""}>Siguiente lección</button>
        </div>
        <p class="note">Responde correctamente la comprobación para guardar esta lección como completada en este dispositivo.</p>
    `;

    mostrarListaNivel1();
    actualizarProgresoNivel1();

    panel.querySelectorAll(".lesson-option").forEach(boton => {
        boton.addEventListener("click", () => {
            const correcto = Number(boton.dataset.option) === leccion.answer;
            const feedback = panel.querySelector("#lesson-feedback");
            panel.querySelectorAll(".lesson-option").forEach(opcion => opcion.disabled = correcto);
            if (correcto) {
                feedback.textContent = `¡Correcto! ${leccion.reason}`;
                feedback.className = "lesson-feedback correct";
                leccionesCompletadasNivel1.add(indiceLeccionActual);
                guardarProgresoNivel1();
                mostrarListaNivel1();
                actualizarProgresoNivel1();
            } else {
                feedback.textContent = `Aún no. Pista: ${leccion.hint}`;
                feedback.className = "lesson-feedback incorrect";
            }
        });
    });

    panel.querySelector("#lesson-previous").addEventListener("click", () => {
        if (indiceLeccionActual > 0) { indiceLeccionActual--; mostrarLeccionNivel1(); }
    });
    panel.querySelector("#lesson-next").addEventListener("click", () => {
        if (indiceLeccionActual < leccionesNivel1.length - 1) { indiceLeccionActual++; mostrarLeccionNivel1(); }
    });
    panel.querySelector("#lesson-load-example").addEventListener("click", () => {
        const editor = document.getElementById("codigo-python");
        if (!editor) return;
        if (editor.value.trim() && !window.confirm("¿Reemplazar el código actual del laboratorio con el ejemplo de esta lección?")) return;
        editor.value = leccion.example;
        document.getElementById("laboratorio").scrollIntoView({ behavior: "smooth", block: "start" });
        editor.focus();
    });
}

mostrarLeccionNivel1();
