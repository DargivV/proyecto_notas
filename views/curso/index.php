<?php 
include("./views/layout/header.php"); 
// Nota: Si esta vista es la principal, $cursos puede no estar definido.
// Si el formulario de Nota se muestra aquí, necesitas que el controlador principal 
// (que carga esta vista) obtenga los cursos.
?>

<h1>📘 Lista de Cursos de Rosales Villafuertew</h1>
<a href="index.php?entidad=Curso&accion=exportar_pdf" target="_blank" class="btn-toggle" style="background-color: darkred;">
    ⬇️ Exportar a PDF
</a>
 
<button class="btn-toggle" onclick="mostrarFormularioCrear()">➕ Agregar Curso</button>

<button class="btn-toggle" onclick="mostrarFormularioCrearNota()">✏️ Agregar Nueva Nota</button>

<br><br>

<div id="formContainer" class="form-container" style="display:none;">
    <form method="POST" action="index.php?entidad=Curso" id="cursoForm">
        <h3 id="formTitle">Nuevo Curso</h3>
         
        <input type="hidden" name="accion" id="formAccion" value="crear">
        <input type="hidden" name="id_curso" id="formIdCurso">

        <label>Nombre del Curso:</label>
        <input type="text" name="nombre" id="nombre" required>

        <label>Créditos:</label>
        <input type="number" name="creditos" id="creditos" step="0.01" required>

        <label>Estado:</label>
        <input type="text" name="estado" id="estado" value="En curso">

        <button type="submit" id="formSubmit">Guardar Curso</button>
    </form>
</div>

<div id="notaFormContainer" class="form-container" style="display:none;">
    <form method="POST" action="index.php?entidad=Nota&accion=crear" id="notaForm">
        <h3 id="notaFormTitle">Nueva Nota</h3>
         
        <input type="hidden" name="accion" id="notaFormAccion" value="crear">
        <input type="hidden" name="id_nota" id="notaFormId">
        
        <label for="notaIdCurso">Selecciona el Curso:</label>
        <select name="id_curso" id="notaIdCurso" required>
            <option value="">-- Elija un curso (Cargado por JS) --</option>
            </select>

        <label>Nombre de la Nota (Ej: Examen Parcial):</label>
        <input type="text" name="nombre_nota" id="notaNombre" required>

        <label>Peso (0.0 a 1.0, Ej: 0.3 para 30%):</label>
        <input type="number" name="peso" id="notaPeso" step="0.01" min="0.01" max="1.0" required>

        <button type="submit" id="notaFormSubmit">Guardar Nota</button>
    </form>
</div>


<div id="subnotaFormContainer" class="form-container" style="display:none;">
    <form method="POST" action="index.php?entidad=Subnota&accion=crear" id="subnotaForm">
        <h3 id="subnotaFormTitle">Nueva Subnota</h3>
         
        <input type="hidden" name="accion" id="subnotaFormAccion" value="crear">
        <input type="hidden" name="id_subnota" id="subnotaFormId"> 
        <input type="hidden" name="id_nota" id="subnotaFormIdNota"> 

        <label>Descripción:</label>
        <input type="text" name="descripcion" id="subnotaDescripcion" required>

        <label>Valor (Puntuación):</label>
        <input type="number" name="valor" id="subnotaValor" step="0.01" required>
        
        <label>Peso (%):</label>
        <input type="number" name="peso" id="subnotaPeso" step="0.01" required>

        <button type="submit" id="subnotaFormSubmit">Guardar Subnota</button>
    </form>
</div>

<br><br>

<table>
    <thead>
        <tr>
            <th>Nombre del Curso</th>
            <th>Créditos</th>
            <th>Nota 1</th>
            <th>Nota 2</th>
            <th>Nota 3</th>
            <th>Estado</th>
            <th>Acciones</th> 
        </tr>
    </thead>

   <tbody id="tabla-cursos-body">
        </tbody>
</table>

<script src="public/js/script.js"></script>
</body>
</html>