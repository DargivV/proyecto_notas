<?php

class SupabaseClient {


    private string $url;
    private string $apikey;

    public function __construct() {
        $this->url = $_ENV['SUPABASE_URL'];
        $this->apikey = $_ENV['SUPABASE_KEY'];
    }

    private function request($endpoint, $method = "GET", $data = null) {

    $ch = curl_init($this->url . $endpoint);

    $headers = [
        "apikey: {$this->apikey}",
        "Authorization: Bearer {$this->apikey}",
        "Content-Type: application/json",
        "Prefer: return=representation"
    ];

    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);

    if ($data !== null) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    }

    $response = curl_exec($ch);

    if ($response === false) {
        die("Error cURL: " . curl_error($ch));
    }

    $decoded = json_decode($response, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        die("Respuesta no válida de Supabase: " . $response);
    }

    return $decoded;
}
    public function get($endpoint) {
        return $this->request($endpoint);
    }

    public function insert($table, $data) {
        return $this->request($table, "POST", $data);
    }

    public function update($endpoint, $data) {
        return $this->request($endpoint, "PATCH", $data);
    }

    public function delete($endpoint) {
        return $this->request($endpoint, "DELETE");
    }
}