package com.biblioteca.service;

import com.biblioteca.dto.ReniecData;
import com.biblioteca.dto.ReniecRequest;
import com.biblioteca.dto.ReniecResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ReniecService {

    private final RestClient restClient;
    private final String token;

    public ReniecService(@Value("${reniec.api.url}") String url, @Value("${reniec.api.token}") String token) {
        this.restClient = RestClient.create(url);
        this.token = token;
    }

    public ReniecData consultarPorDni(String dni) {
        ReniecResponse respuesta;
        try {
            respuesta = restClient.post()
                    .header("Authorization", "Bearer " + token)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(new ReniecRequest(dni))
                    .retrieve()
                    .body(ReniecResponse.class);
        } catch (RestClientException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "No se pudo consultar el servicio de DNI");
        }

        if (respuesta == null || !respuesta.isSuccess() || respuesta.getData() == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No se encontró información para ese DNI");
        }

        return respuesta.getData();
    }
}
