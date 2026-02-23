<?php

include_once __DIR__ . '/../config/SupabaseClient.php';
require_once __DIR__ . '/../libs/fpdf/fpdf.php';

class CursoController {

    private $supabase;

    public function __construct() {
        $this->supabase = new SupabaseClient();
    }

    // ==============================
    // INDEX
    // ==============================
    public function index() {

    $cursos = $this->supabase->get("curso");
    $notas  = $this->supabase->get("nota"); // ← minúscula

    if (!is_array($cursos)) {
        return [];
    }

    if (!is_array($notas)) {
        $notas = [];
    }

    $notas_lookup = [];

    foreach ($notas as $nota) {

        if (!isset($nota['id_curso'])) {
            continue;
        }

        $id_curso = $nota['id_curso'];

        if (!isset($notas_lookup[$id_curso])) {
            $notas_lookup[$id_curso] = [];
        }

        if (count($notas_lookup[$id_curso]) < 3) {
            $notas_lookup[$id_curso][] = [
                'id_nota' => $nota['id_nota'] ?? null,
                'valor'   => $nota['valor'] ?? null
            ];
        }
    }

    $cursos_con_notas = [];

    foreach ($cursos as $curso) {

        if (!isset($curso['id_curso'])) {
            continue;
        }

        $id_curso = $curso['id_curso'];
        $curso['notas'] = $notas_lookup[$id_curso] ?? [];
        $cursos_con_notas[] = $curso;
    }

    return $cursos_con_notas;
}

    // ==============================
    // VER SIMULADOR
    // ==============================
    public function verSimulador($id_curso) {
       
    }

    // ==============================
    // GET SUBNOTAS JSON
    // ==============================
    public function getSubnotasJson($id_nota) {

        if (empty($id_nota)) {
            echo json_encode([]);
            return;
        }

        $subnotas = $this->supabase->get("subnota?id_nota=eq.$id_nota");

        header('Content-Type: application/json');
        echo json_encode($subnotas);
        exit;
    }

    // ==============================
    // CREAR
    // ==============================
    public function crear($data) {

        $nuevo = [
            "nombre" => $data['nombre'],
            "creditos" => (float)$data['creditos'],
            "estado" => (bool)$data['estado']
        ];

        $this->supabase->post("curso", $nuevo);

        header('Location: index.php');
        exit;
    }

    // ==============================
    // ACTUALIZAR
    // ==============================
    public function actualizar($id_curso, $data) {

        $update = [
            "nombre" => $data['nombre'],
            "creditos" => (float)$data['creditos'],
            "estado" => (bool)$data['estado']
        ];

        $this->supabase->patch("curso?id_curso=eq.$id_curso", $update);

        header('Location: index.php');
        exit;
    }

    // ==============================
    // ELIMINAR
    // ==============================
    public function eliminar($id_curso) {

        $this->supabase->delete("curso?id_curso=eq.$id_curso");

        header('Location: index.php');
        exit;
    }

    // ==============================
    // LISTAR JSON
    // ==============================
    public function listar_json() {

        $cursos = $this->supabase->get("curso");

        header('Content-Type: application/json');
        echo json_encode($cursos);
        exit;
    }

    // ==============================
    // EXPORTAR PDF
    // ==============================
    public function exportarPdf() {

        $cursos = $this->supabase->get("curso");

        $pdf = new FPDF();
        $pdf->AddPage();

        $pdf->SetFont('Arial', 'B', 16);
        $pdf->Cell(0, 10, 'REPORTE DE CURSOS', 0, 1, 'C');
        $pdf->Ln(5);

        $pdf->SetFont('Arial', 'B', 10);

        $ancho_id = 15;
        $ancho_nombre = 70;
        $ancho_creditos = 30;
        $ancho_estado = 40;

        $pdf->Cell($ancho_id, 7, 'ID', 1, 0, 'C');
        $pdf->Cell($ancho_nombre, 7, 'Nombre', 1, 0, 'C');
        $pdf->Cell($ancho_creditos, 7, 'Creditos', 1, 0, 'C');
        $pdf->Cell($ancho_estado, 7, 'Estado', 1, 1, 'C');

        $pdf->SetFont('Arial', '', 10);

        foreach ($cursos as $curso) {

            $estado = $curso['estado'] ? 'Activo' : 'Inactivo';

            $pdf->Cell($ancho_id, 6, $curso['id_curso'], 1, 0, 'C');
            $pdf->Cell($ancho_nombre, 6, utf8_decode($curso['nombre']), 1, 0);
            $pdf->Cell($ancho_creditos, 6, $curso['creditos'], 1, 0, 'C');
            $pdf->Cell($ancho_estado, 6, $estado, 1, 1, 'C');
        }

        $pdf->Output('I', 'Reporte_Cursos_' . date('Ymd') . '.pdf');
        exit;
    }
}