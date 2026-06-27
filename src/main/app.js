//Estudiantes precarga de datos
const estudiantes = [
  {
    nombre: "Juan",
    apellidos: "Perez",
    nota: 85
  },
  {
    nombre: "Maria",
    apellidos: "Gomez",
    nota: 92
  },
  {
    nombre: "Carlos",
    apellidos: "Lopez",
    nota: 78
  }
];

const tbody = document.getElementById("estudiantes-tbody");
const form = document.getElementById("estudiante-form");
const errorMsg = document.getElementById("error-message");

//Devolver nota
function notaClass(nota) {
    if(nota >= 90) return "nota-alta";
    if(nota < 65) return "nota-baja";
    return '';
}

//agregar fila a tabla 
function agregarFila(estudiante) {
    const tr = document.createElement("tr");
    const cls = notaClass(estudiante.nota);
    tr.innerHTML = `
        <td>${estudiante.nombre}</td>
        <td>${estudiante.apellidos}</td>
        <td class="${cls}">${estudiante.nota}</td>
    `;
    tbody.appendChild(tr);
}

//Actualizar resumen
function actualizarResumen() {
    const notas = estudiantes.map(s => s.nota);
    const max = Math.max(...notas);
    const min = Math.min(...notas);
    const avg = (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(2);

    document.getElementById("maxNota").textContent = max;
    document.getElementById("minNota").textContent = min;
    document.getElementById("averageGrade").textContent = avg;
}

//Carga 
estudiantes.forEach(agregarFila);
actualizarResumen();

//Formulario
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const nota = parseFloat(document.getElementById("nota").value);

    //Validación : espacios vacíos
    if(!nombre || !apellidos || isNaN(nota)) {
        errorMsg.textContent = "Todos los campos son obligatorios.";
        return;
    }


    //Validación: rango de nota
    if(nota < 0 || nota > 100) {
        errorMsg.textContent = "La nota debe estar entre 0 y 100.";
        return;
    }

 errorMsg.textContent = '';
 
  const newStudent = { nombre, apellidos, nota };
  estudiantes.push(newStudent);
  agregarFila(newStudent);
  actualizarResumen();

  form.reset();
});

