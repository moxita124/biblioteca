package com.biblioteca.controller;

import com.biblioteca.dto.DatosDniResponse;
import com.biblioteca.dto.ReniecData;
import com.biblioteca.model.entity.Usuario;
import com.biblioteca.service.ReniecService;
import com.biblioteca.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;
    private final ReniecService reniecService;

    public UsuarioController(UsuarioService usuarioService, ReniecService reniecService) {
        this.usuarioService = usuarioService;
        this.reniecService = reniecService;
    }

    @GetMapping("/dni/{dni}")
    public DatosDniResponse buscarPorDni(@PathVariable String dni) {
        ReniecData datos = reniecService.consultarPorDni(dni);
        return new DatosDniResponse(datos.getNombres(), datos.getApellidoPaterno(), datos.getApellidoMaterno());
    }

    @GetMapping
    public List<Usuario> listarUsuarios() {
        return usuarioService.listarUsuarios();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Usuario> buscarPorId(@PathVariable Long id) {
        Optional<Usuario> usuario = usuarioService.buscarPorId(id);

        return usuario.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public Usuario guardarUsuario(@Valid @RequestBody Usuario usuario) {
        return usuarioService.guardarUsuario(usuario);
    }

    @PutMapping("/{id}")
    public Usuario actualizarUsuario(@PathVariable Long id, @Valid @RequestBody Usuario usuario) {
        return usuarioService.actualizarUsuario(id, usuario);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarUsuario(@PathVariable Long id) {
        usuarioService.eliminarUsuario(id);
        return ResponseEntity.noContent().build();
    }
}
