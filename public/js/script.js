// =================================================================
// 💰 FUNCIONES PARA CURSO (Crear / Editar / Ocultar)
// =================================================================

function mostrarFormularioCrear() { 
    
    document.getElementById('formContainer').style.display = 'block';
    
    document.getElementById('formTitle').innerText = 'Nuevo Curso';
     
    // Configura la acción del formulario
    document.getElementById('formAccion').value = 'crear';  
    document.getElementById('formIdCurso').value = '';      
  
    // Limpia los campos
    document.getElementById('nombre').value = '';
    document.getElementById('creditos').value = '';
    document.getElementById('estado').value = 'En curso';   

    document.getElementById('formSubmit').innerText = 'Guardar'; 
    document.getElementById('formContainer').scrollIntoView();
}
 
function cargarFormularioEditar(id, nombre, creditos, estado) {
    
    document.getElementById('formContainer').style.display = 'block';

    document.getElementById('formTitle').innerText = 'Actualizar Curso';
    
    // Configura la acción a 'actualizar'
    document.getElementById('formAccion').value = 'actualizar';  
    document.getElementById('formIdCurso').value = id; 

    // Carga los datos
    document.getElementById('nombre').value = nombre;
    document.getElementById('creditos').value = creditos;
    document.getElementById('estado').value = estado;
 
    document.getElementById('formSubmit').innerText = 'Actualizar';
 
    document.getElementById('formContainer').scrollIntoView();
}

 
function ocultarFormulario() {
    document.getElementById('formContainer').style.display = 'none';
    
    // Resetea el formulario  
    document.getElementById('cursoForm').reset(); 
     
    // Vuelve al estado inicial de 'crear'
    document.getElementById('formAccion').value = 'crear';
    document.getElementById('formIdCurso').value = '';
}

 
// =================================================================
// 📝 FUNCIONES PARA SUBNOTA (Crear / Editar)
// =================================================================

function mostrarFormularioCrearSubnota(idNotaPadre) { 
    // Asegura que el contenedor del formulario esté visible
    document.getElementById('subnotaFormContainer').style.display = 'block';
    
    // 1. Configuración de Título y Acción
    document.getElementById('subnotaFormTitle').innerText = 'Nueva Subnota';

    document.getElementById('subnotaForm').action = 'index.php?entidad=Subnota&accion=crear';//reseteamo url pa que sea crear denuievo 
    document.getElementById('subnotaFormAccion').value = 'crear';  
    document.getElementById('subnotaFormSubmit').innerText = 'Guardar'; 

    // 2. Limpiar campos de la Subnota a crear
    document.getElementById('subnotaFormId').value = '';        // Limpiar ID de subnota (para creación)
    document.getElementById('subnotaDescripcion').value = '';
    document.getElementById('subnotaValor').value = '';
    document.getElementById('subnotaPeso').value = '';
    
    // 3. Establecer la clave foránea (IMPORTANTE)
    // Se establece el ID de la Nota a la que pertenece esta Subnota
    document.getElementById('subnotaFormIdNota').value = idNotaPadre; 
    
    // Desplazarse al formulario
    document.getElementById('subnotaFormContainer').scrollIntoView();
}

function mostrarFormularioEditarSubnota(id_subnota, id_nota, descripcion, valor, peso) {
    // Asegura que el contenedor del formulario esté visible
    document.getElementById('subnotaFormContainer').style.display = 'block';

    // 1. Configuración de Título y Acción
    document.getElementById('subnotaFormTitle').innerText = 'Editar Subnota';

    document.getElementById('subnotaForm').action = 'index.php?entidad=Subnota&accion=actualizar'; // Cambia a la acción 'actualizar en url 
    document.getElementById('subnotaFormAccion').value = 'actualizar';  // Cambia a la acción 'actualizar' en el hidden 
    document.getElementById('subnotaFormSubmit').innerText = 'Actualizar'; 
    
    // 2. Cargar IDs
    document.getElementById('subnotaFormId').value = id_subnota; 
    document.getElementById('subnotaFormIdNota').value = id_nota; // ID de la Nota Padre
    
    // 3. Cargar los datos a editar
    document.getElementById('subnotaDescripcion').value = descripcion;
    document.getElementById('subnotaValor').value = valor;
    document.getElementById('subnotaPeso').value = peso;

    // Desplazarse al formulario
    document.getElementById('subnotaFormContainer').scrollIntoView();
}

 



//============================================== 
async function llenarSelectCursos(selectElementId) {
    const selectElement = document.getElementById(selectElementId);
    selectElement.innerHTML = '<option value="">-- Cargando cursos... --</option>';

    try {
        // Llama al mismo endpoint que usas para llenar la tabla
        const response = await fetch('index.php?entidad=Curso&accion=listar_json');
        if (!response.ok) {
            throw new Error('No se pudo cargar la lista de cursos.');
        }
        
        const cursos = await response.json();
        
        selectElement.innerHTML = '<option value="">-- Elija un curso --</option>';

        cursos.forEach(curso => {
            const option = document.createElement('option');
            option.value = curso.id_curso; // El ID que se envía por POST
            option.textContent = curso.nombre; // El nombre que ve el usuario
            selectElement.appendChild(option);
        });

    } catch (error) {
        selectElement.innerHTML = '<option value="">Error al cargar cursos</option>';
        console.error("Error llenando el select de cursos:", error);
    }
}


// Añade esta función a tu script.js
function mostrarFormularioCrearNota() {
    
    // Oculta otros formularios si están visibles
    document.getElementById('formContainer').style.display = 'none'; 
    document.getElementById('subnotaFormContainer').style.display = 'none';

    // Muestra el contenedor de Nota
    document.getElementById('notaFormContainer').style.display = 'block';

    document.getElementById('notaFormTitle').innerText = 'Nueva Nota';
    document.getElementById('notaFormAccion').value = 'crear';
    document.getElementById('notaFormId').value = '';

    document.getElementById('notaNombre').value = '';
    document.getElementById('notaPeso').value = '';
    document.getElementById('notaFormSubmit').innerText = 'Guardar Nota';
    
    // 🚨 LLENA EL SELECT DE CURSOS CADA VEZ QUE SE MUESTRA EL FORMULARIO
    llenarSelectCursos('notaIdCurso'); 
    
    document.getElementById('notaFormContainer').scrollIntoView();
}
//==============================================







// =================================================================
// 🚀 LÓGICA AJAX Y DINÁMICA DE LA TABLA
// =================================================================

// 1. Llama a esta función cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    cargarCursos();
});

// 2. Nueva función para cargar y mostrar los cursos
async function cargarCursos() {
    const tbody = document.getElementById('tabla-cursos-body');
    tbody.innerHTML = '<tr><td colspan="7">Cargando cursos...</td></tr>';

    try {
        // Pide los datos al servidor. La entidad 'curso' usa la acción 'listar_json'.
        const response = await fetch('index.php?entidad=Curso&accion=listar_json');
        if (!response.ok) {
            throw new Error('Error al cargar los cursos desde el servidor.');
        }
        
        const cursos = await response.json(); // Obtiene los datos en JSON
        
        tbody.innerHTML = ''; 

        if (cursos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="color:red;">⚠️ No hay cursos registrados.</td></tr>';
            return;
        }

        // Bucle para construir las filas de cursos
        cursos.forEach(row => {
            // Fila principal del curso
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td>${row.nombre}</td>
                <td>${row.creditos}</td>
            `;

            // Bucle para las 3 notas 
            // ... dentro del for (let i = 0; i < 3; i++) ...

            for (let i = 0; i < 3; i++) {
                let claseNota = 'nota-na'; // Estilo por defecto
                let atributosData = '';    // Variables para guardar IDs
                let valor = 'N/A';

                if (row.notas && row.notas[i]) {
                    const idNota = row.notas[i].id_nota;
                    valor = parseFloat(row.notas[i].valor || 0).toFixed(2);
                    
                    // Agregamos una clase especial 'js-ver-subnotas' para detectar el clic
                    claseNota = 'nota-celda-clickable js-ver-subnotas';
                    
                    // Guardamos los IDs en atributos 'data-' para que jQuery los lea
                    atributosData = `data-id-curso="${row.id_curso}" data-id-nota="${idNota}"`;
                }
                
                // Generamos la celda SIN onclick, pero con los datos incrustados
                tr.innerHTML += `<td class="${claseNota}" ${atributosData}>${valor}</td>`;
            }

           // Añade el estado y las acciones (Editar/Eliminar)
                tr.innerHTML += `
                    <td>${row.estado}</td>
                    <td class="actions-cell">
                        <button class="btn btn-edit" onclick="cargarFormularioEditar(
                            '${row.id_curso}',
                            '${row.nombre.replace(/'/g, "\\'")}',
                            '${row.creditos}',
                            '${row.estado}'
                        )">📝 Editar</button>
                        
                        <form method="POST" action="index.php?entidad=Curso&accion=eliminar" style="display:inline;" onsubmit="return confirm('¿Seguro?');">
                            <input type="hidden" name="id_curso" value="${row.id_curso}">
                            <button type="submit" class="btn btn-delete">🗑️ Eliminar</button>
                        </form> 
                    </td>`;

            
            // Añade la fila a la tabla
            tbody.appendChild(tr);

            // Crea la fila oculta de detalles para las subnotas
            const trDetalles = document.createElement('tr');
            trDetalles.className = 'fila-detalles';
            trDetalles.id = `detalles-curso-${row.id_curso}`;
            trDetalles.style.display = 'none';
            trDetalles.innerHTML = `
                <td colspan="7">
                    <div class="detalles-contenido" id="contenido-${row.id_curso}">Cargando...</div>
                </td>
            `;
            tbody.appendChild(trDetalles);
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="7" style="color:red;">${error.message}</td></tr>`;
    }
}


// Función para mostrar y ocultar subnotas usando jQuery ($.ajax)
function toggleSubnotas(idCurso, idNota, button) {
    // Selectores con jQuery
    const $detailsRow = $(`#detalles-curso-${idCurso}`);
    const $contentDiv = $(`#contenido-${idCurso}`);
    
    // Comprueba si la fila está oculta (jQuery tiene :hidden)
    const isHidden = $detailsRow.is(':hidden');
    
    // Comprueba si ya cargamos esta nota específica
    const loadedId = $contentDiv.data('loadedNotaId'); // jQuery .data()
    const isAlreadyLoaded = (loadedId == idNota);

    if (isAlreadyLoaded && !isHidden) {
        // Si es el mismo botón y está visible, ocultamos
        $detailsRow.hide(); 
        $contentDiv.data('loadedNotaId', ''); // Limpiamos la marca
        
    } else {
        // --- MOSTRAR o RECARGAR ---
        $detailsRow.show(); // Equivalente a display: table-row/block
        $contentDiv.html('Cargando subnotas...'); // Equivalente a innerHTML

        // AQUÍ ESTÁ LO QUE PIDE EL PROFESOR: $.ajax
        $.ajax({
            url: 'index.php',
            type: 'GET', // O 'POST' si prefieres, pero para listar suele ser GET
            dataType: 'json', // jQuery parsea automáticamente el JSON
            data: {
                entidad: 'Subnota',
                accion: 'listar_json',
                id_nota: idNota
            },
            success: function(subnotas) {
                // 'subnotas' ya es un objeto JS gracias a dataType: 'json'
                
                // Llamas a tu función constructora de HTML (esa parte no cambia)
                const htmlGenerado = construirHtmlSubnotas(subnotas, idNota);
                
                $contentDiv.html(htmlGenerado);
                $contentDiv.data('loadedNotaId', idNota); // Guardamos el ID
            },
            error: function(xhr, status, error) {
        console.error("--- ERROR AJAX DETALLADO ---");
        console.log("Estado:", status);
        console.log("Error:", error);
        console.log("Respuesta cruda del servidor:", xhr.responseText);

        // Mostramos el error real en la pantalla para que sepas qué arreglar
        $contentDiv.html(`
            <div class="alert alert-danger">
                <strong>Ocurrió un error:</strong> ${error} <br>
                <small>Respuesta del servidor: ${xhr.responseText.substring(0, 100)}...</small>
            </div>
        `);
    }
        });
    }
}
// Función para construir el HTML de las subnotas 
// 🚨 MODIFICACIÓN: Acepta 'idNotaPadre' para el botón de CREAR
function construirHtmlSubnotas(subnotas, idNotaPadre) {
    
    let html = `<h4>Detalle de Subnotas 
                    <button class="btn btn-sm btn-primary" onclick="mostrarFormularioCrearSubnota('${idNotaPadre}')">
                        ➕ Agregar Subnota
                    </button>
                </h4>`;

    // Caso: No hay subnotas
    if (!subnotas || subnotas.length === 0) {
        return html + '<p>Sin subnotas registradas.</p>';
    }

    // Iniciar la TABLA de subnotas
    html += `<table class="subnotas-table">`; 
    
    html += `   <thead>
                    <tr>
                        <th>Descripción</th>
                        <th>Valor</th>
                        <th>Peso</th>
                        <th>Acciones</th> 
                    </tr>
                </thead>`;
    
    html += `   <tbody>`;

    // Recorrer cada SUBNOTA y crear una FILA
    subnotas.forEach(subnota => {
        const subnotaPeso = (parseFloat(subnota.peso) * 100).toFixed(0);
        const subnotaValor = parseFloat(subnota.valor).toFixed(2);
        
        // CUIDADO: Escapar las descripciones antes de pasarlas a JS
        const descripcionEscapada = subnota.descripcion.replace(/'/g, "\\'");
        
        html += `   <tr>
                        <td>${subnota.descripcion}</td>
                        <td>${subnotaValor}</td>
                        <td>${subnotaPeso}%</td>
                        <td>
                            <button class="btn btn-sm btn-edit" onclick="mostrarFormularioEditarSubnota(
                                '${subnota.id_subnota}',
                                '${subnota.id_nota}',
                                '${descripcionEscapada}',
                                '${subnota.valor}',
                                '${subnota.peso}'
                            )">✏️ Editar</button>
                            </td>
                    </tr>`;
    });
    
    html += `   </tbody>`;
    html += `  </table>`; // Fin de la tabla

    return html;



    
}
// =================================================================
// 🖱️ DETECTOR DE CLICS CON JQUERY (Delegación de eventos)
// =================================================================
$(document).ready(function() {
    // Detecta clics en las celdas de notas (incluso si se crearon dinámicamente)
    $(document).on('click', '.js-ver-subnotas', function() {
        
        // 1. Obtener los IDs guardados en el HTML (data-...)
        const idCurso = $(this).data('id-curso');
        const idNota = $(this).data('id-nota');
        
        console.log("Clic detectado en curso:", idCurso, "nota:", idNota);

        // 2. Llamar a tu función toggleSubnotas
        toggleSubnotas(idCurso, idNota, this);
    });
});