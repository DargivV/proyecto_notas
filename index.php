<?php
require __DIR__ . '/vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

 

ini_set('display_errors', 1);
error_reporting(E_ALL);

require_once __DIR__ . '/config/SupabaseClient.php';
 

// ===============================
// ENTIDAD Y ACCIÓN
// ===============================
$entidad = ucfirst(strtolower($_GET['entidad'] ?? 'curso'));
$accion  = $_GET['accion'] ?? $_POST['accion'] ?? 'index';

$id_curso    = $_POST['id_curso'] ?? $_GET['id_curso'] ?? null;
$id_nota     = $_GET['id_nota'] ?? null;
$id_subnota  = $_GET['id_subnota'] ?? $_POST['id_subnota'] ?? null;

$controllerFile  = __DIR__ . "/controllers/{$entidad}Controller.php";
$controllerClass = "{$entidad}Controller";

$controller = null;

// ===============================
// CARGAR CONTROLADOR
// ===============================
if (file_exists($controllerFile)) {

    require_once $controllerFile;

    if (class_exists($controllerClass)) {
        $controller = new $controllerClass(); // 👈 YA NO PASAMOS $db
    } else {
        die("Error: Clase $controllerClass no existe.");
    }

} else {
    die("Error: Controlador '$controllerClass' no encontrado.");
}


// ===============================
// ROUTING
// ===============================
switch ($accion) {

    case 'crear':
        $controller->crear($_POST);

        $redirectEntidad = ($entidad == 'Nota' || $entidad == 'Subnota')
            ? 'Curso'
            : $entidad;

        header("Location: index.php?entidad=$redirectEntidad&accion=index&mensaje=Creado con éxito.");
        exit();


    case 'actualizar':
        $controller->actualizar($id_curso, $_POST);

        $redirectEntidad = ($entidad == 'Nota' || $entidad == 'Subnota')
            ? 'Curso'
            : $entidad;

        header("Location: index.php?entidad=$redirectEntidad&accion=index&mensaje=Actualizado con éxito.");
        exit();


    case 'eliminar':

        if ($entidad == 'Curso') $id_eliminar = $id_curso;
        elseif ($entidad == 'Nota') $id_eliminar = $id_nota;
        elseif ($entidad == 'Subnota') $id_eliminar = $id_subnota;

        $controller->eliminar($id_eliminar);

        $redirectEntidad = ($entidad == 'Nota' || $entidad == 'Subnota')
            ? 'Curso'
            : $entidad;

        header("Location: index.php?entidad=$redirectEntidad&accion=index&mensaje=Eliminado con éxito.");
        exit();


    case 'nuevo':
        $controller->nuevo();
        exit();


    case 'listar_json':
        $controller->listar_json();
        exit();


    case 'exportar_pdf':
        if ($entidad === 'Curso') {
            $controller->exportarPdf();
            exit();
        }
        break;


    case 'index':
    default:
        $cursos = $controller->index();
        require_once __DIR__ . "/views/" . strtolower($entidad) . "/index.php";
        break;
}