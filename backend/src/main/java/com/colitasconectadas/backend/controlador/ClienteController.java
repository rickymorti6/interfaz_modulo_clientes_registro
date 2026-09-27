package com.colitasconectadas.backend.controlador;

import com.colitasconectadas.backend.modelo.Cliente;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.sql.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/clientes")
@CrossOrigin(origins = "http://localhost:5173")
public class ClienteController {

    @PostMapping("/registrar")
    public ResponseEntity<Map<String, String>> registrarCliente(@RequestBody Cliente nuevoCliente) {
        Map<String, String> respuesta = new HashMap<>();
        
        // Credenciales de XAMPP (Puerto 3307)
        String url = "jdbc:mysql://localhost:3307/colitas_conectadas";
        String usuario = "root";
        String contra = "";

        // Usamos el teléfono como Num_Doc dinámico para evitar que se repita y viole restricciones UNIQUE
        String sql = "INSERT INTO clientes (Nombres, Apellidos, Tipo_Doc, Num_Doc, telefono, Direccion, Correo, IDUsuario) VALUES (?, ?, 'CC', ?, ?, 'Por definir', ?, 1)";

        try (Connection cnx = DriverManager.getConnection(url, usuario, contra);
             PreparedStatement pst = cnx.prepareStatement(sql)) {
            
            pst.setString(1, nuevoCliente.getNombres());
            pst.setString(2, nuevoCliente.getApellidos());
            pst.setString(3, nuevoCliente.getTelefono()); // Usamos el teléfono como documento único
            pst.setString(4, nuevoCliente.getTelefono()); // Teléfono real
            pst.setString(5, nuevoCliente.getCorreo());
            
            int filasAfectadas = pst.executeUpdate();
            
            if (filasAfectadas > 0) {
                respuesta.put("mensaje", "¡Cliente registrado con éxito en MySQL!");
                respuesta.put("estado", "exito");
                return ResponseEntity.ok(respuesta); // Código 200 real
            } else {
                respuesta.put("mensaje", "No se pudo registrar el cliente.");
                respuesta.put("estado", "error");
                return ResponseEntity.status(400).body(respuesta); // Código de error
            }

        } catch (SQLException e) {
            respuesta.put("mensaje", "Error de BD: " + e.getMessage());
            respuesta.put("estado", "error");
            e.printStackTrace();
            return ResponseEntity.status(500).body(respuesta); // Retorna error real al frontend
        }
    }
}