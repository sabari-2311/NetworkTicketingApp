package com.example.demo.controller;

import com.example.demo.service.TicketService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.nio.charset.StandardCharsets;

@RestController
@RequiredArgsConstructor
public class ExportController {

    private final TicketService ticketService;

    @Operation(summary = "Export tickets as CSV file")
    @GetMapping("/api/export-tickets")
    public ResponseEntity<ByteArrayResource> exportTicketsCsv() {
        String csv = ticketService.exportTicketsToCsv();
        ByteArrayResource resource = new ByteArrayResource(csv.getBytes(StandardCharsets.UTF_8));
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=tickets.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .contentLength(csv.length())
                .body(resource);
    }
}
