package com.example.demo.controller;

import com.example.demo.dto.SLARequestDTO;
import com.example.demo.dto.TicketDTO;
import com.example.demo.service.SLAService;
import com.example.demo.service.TicketService;

import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/sla")
@RequiredArgsConstructor
public class SLAController {

    private final SLAService slaService;
    private final TicketService ticketService;

    @Operation(summary = "Create or update SLA")
    @PreAuthorize("hasRole('MANAGER')")
    @PostMapping
    public ResponseEntity<SLARequestDTO> createOrUpdateSLA(@RequestBody SLARequestDTO dto) {
        return ResponseEntity.ok(slaService.createOrUpdate(dto));
    }

    @Operation(summary = "List all SLAs")
    @GetMapping
    public ResponseEntity<List<SLARequestDTO>> getAllSLAs() {
        return ResponseEntity.ok(slaService.getAll());
    }
    
    @Operation(summary = "Get tickets breached or nearing SLA breach (within 1 hr)")
    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping("/breaches")
    public ResponseEntity<List<TicketDTO>> getSlaBreaches() {
        LocalDateTime threshold = LocalDateTime.now().plusHours(1);
        return ResponseEntity.ok(ticketService.findTicketsBySlaDeadlineBefore(threshold));
    }
    
    @Operation(summary = "Get tickets with expired SLA deadlines")
    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping("/expired")
    public ResponseEntity<List<TicketDTO>> getExpiredTickets() {
        return ResponseEntity.ok(ticketService.findExpiredTickets());
    }

    @Operation(summary = "Get tickets nearing SLA breach (within 1 hour)")
    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping("/nearing")
    public ResponseEntity<List<TicketDTO>> getNearingBreachTickets() {
        return ResponseEntity.ok(ticketService.findNearingBreachTickets());
    }

}
