package com.example.demo.service;

import com.example.demo.dto.CreateTicketRequestDTO;
import com.example.demo.dto.TicketDTO;
import com.example.demo.dto.UpdateTicketStatusRequestDTO;
import com.example.demo.exception.ApiException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.model.*;
import com.example.demo.model.enums.Priority;
import com.example.demo.model.enums.Severity;
import com.example.demo.model.enums.Status;
import com.example.demo.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TicketService {
    private final TicketRepository ticketRepository;
    private final TicketActionLogRepository ticketActionLogRepository;
    private final UserRepository userRepository;
    private final IssueCategoryRepository issueCategoryRepository;
    private final SLARepository slaRepository;
    private final EmailService emailService;

    @Transactional
    public TicketDTO createTicket(CreateTicketRequestDTO dto, Long userId) {
        // Get the user who is creating the ticket
        User createdBy = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        // Get the issue category
        IssueCategory category = issueCategoryRepository.findById(dto.getIssueCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("IssueCategory", "id", dto.getIssueCategoryId()));

        // Convert string enums
        Severity severity = Severity.valueOf(dto.getSeverity().toUpperCase());
        Priority priority = Priority.valueOf(dto.getPriority().toUpperCase());

        // Automatically find matching SLA based on severity and priority
        SLA sla = slaRepository.findBySeverityAndPriority(severity, priority)
                .orElseThrow(() -> new ResourceNotFoundException("SLA", "severity/priority", 
                        dto.getSeverity() + "/" + dto.getPriority()));
        
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime slaDeadline = now.plusHours(sla.getTimeLimitHr()); // SLA time limit
        
        // Create ticket with auto-populated fields
        Ticket ticket = Ticket.builder()
                .createdBy(createdBy)
                .issueDescription(dto.getIssueDescription())
                .status(Status.NEW)  // Always NEW for new tickets
                .severity(severity)
                .priority(priority)
                .issueCategory(category)
                .sla(sla)  // Auto-assigned based on severity + priority
                .assignedTo(null)  // Initially unassigned
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .slaDeadline(slaDeadline)
                .build();

        Ticket saved = ticketRepository.save(ticket);

        // Send email notification
        emailService.sendTicketCreationEmail(saved);

        return mapToDTO(saved);
    }

    public List<TicketDTO> findTicketsBySlaDeadlineBefore(LocalDateTime deadline) {
        List<Ticket> tickets = ticketRepository.findBySlaDeadlineBeforeAndStatusNot(deadline, Status.RESOLVED);
        return tickets.stream().map(this::mapToDTO).collect(Collectors.toList());
    }
    
    public List<TicketDTO> findExpiredTickets() {
        var excluded = List.of(Status.RESOLVED, Status.CLOSED);
        var tickets = ticketRepository.findExpiredTickets(LocalDateTime.now(), excluded);
        return tickets.stream().map(this::mapToDTO).toList();
    }

    public List<TicketDTO> findNearingBreachTickets() {
        var excluded = List.of(Status.RESOLVED, Status.CLOSED);
        var now = LocalDateTime.now();
        var threshold = now.plusHours(1);
        var tickets = ticketRepository.findNearingBreachTickets(now, threshold, excluded);
        return tickets.stream().map(this::mapToDTO).toList();
    }

    public String exportTicketsToCsv() {
        List<Ticket> tickets = ticketRepository.findAll();
        StringBuilder csv = new StringBuilder("Ticket ID,Issue Description,Status,Severity,Priority,Assigned To,SLA Deadline\n");
        for (Ticket ticket : tickets) {
            csv.append(ticket.getTicketId()).append(",");
            csv.append("\"").append(ticket.getIssueDescription().replace("\"","\"\"")).append("\",");
            csv.append(ticket.getStatus()).append(",");
            csv.append(ticket.getSeverity()).append(",");
            csv.append(ticket.getPriority()).append(",");
            csv.append(ticket.getAssignedTo() != null ? ticket.getAssignedTo().getName() : "Unassigned").append(",");
            csv.append(ticket.getSlaDeadline() != null ? ticket.getSlaDeadline().toString() : "").append("\n");
        }
        return csv.toString();
    }

    private TicketDTO mapToDto(Ticket ticket) {
        // Map Ticket entity fields to TicketDTO accordingly
        // Implement based on your existing mapping code
        throw new UnsupportedOperationException("Implement mapToDto method");
    }
    
    public TicketDTO getTicketById(Long id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket", "id", id));
        return mapToDTO(ticket);
    }

    public List<TicketDTO> getTicketsByEngineer(Long engineerId) {
        List<Ticket> tickets = ticketRepository.findByAssignedTo_UserId(engineerId);
        return tickets.stream().map(this::mapToDTO).collect(Collectors.toList());
    }
    
    public List<TicketDTO> getTicketsByCustomer(Long customerId) {
        List<Ticket> tickets = ticketRepository.findByCreatedBy_UserId(customerId);
        return tickets.stream()
            .map(this::mapToDTO)
            .collect(Collectors.toList());
    }

    public List<TicketDTO> getAllTickets() {
        return ticketRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Transactional
    public TicketDTO reopenTicket(Long ticketId, Long customerId) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket", "id", ticketId));

        // Optional: verify the ticket belongs to the customer
        if (!ticket.getCreatedBy().getUserId().equals(customerId)) {
            throw new ApiException("You can only reopen your own tickets", 403);
        }

        ticket.setStatus(Status.REOPENED);
        ticket.setUpdatedAt(LocalDateTime.now());
        ticketRepository.save(ticket);

        TicketActionLog actionLog = TicketActionLog.builder()
                .ticket(ticket)
                .updatedBy(userRepository.findById(customerId)
                        .orElseThrow(() -> new ResourceNotFoundException("User", "id", customerId)))
                .status(Status.REOPENED)
                .actionNote("Ticket reopened by customer")
                .actionTime(LocalDateTime.now())
                .build();
        ticketActionLogRepository.save(actionLog);

        // Optional: notify the manager for reassignment via email or alert system

        return mapToDTO(ticket);
    }

    @Transactional
    public TicketDTO updateStatus(
            Long ticketId, 
            UpdateTicketStatusRequestDTO request, 
            Long updatedById) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket", "id", ticketId));
        User updatedBy = userRepository.findById(updatedById)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", updatedById));

        // Update status
        ticket.setStatus(Status.valueOf(request.getStatus().toUpperCase()));
        ticket.setUpdatedAt(LocalDateTime.now());
        Ticket updated = ticketRepository.save(ticket);

        // Log to ticket action log
        TicketActionLog actionLog = TicketActionLog.builder()
                .ticket(ticket)
                .updatedBy(updatedBy)
                .status(Status.valueOf(request.getStatus().toUpperCase()))
                .actionNote(request.getActionNote())
                .attachmentUrl(request.getAttachmentUrl())
                .actionTime(LocalDateTime.now())
                .build();
        
        if (Status.valueOf(request.getStatus().toUpperCase()) == Status.CLOSED) {
            ticket.setClosedAt(LocalDateTime.now());
        }
        ticketActionLogRepository.save(actionLog);

        return mapToDTO(updated);
    }


    private TicketDTO mapToDTO(Ticket ticket) {
        return TicketDTO.builder()
                .ticketId(ticket.getTicketId())
                .createdById(ticket.getCreatedBy().getUserId())
                .issueDescription(ticket.getIssueDescription())
                .status(ticket.getStatus().name())
                .severity(ticket.getSeverity().name())
                .priority(ticket.getPriority().name())
                .issueCategoryId(ticket.getIssueCategory().getCategoryId())
                .slaId(ticket.getSla().getSlaId())
                .assignedToId(ticket.getAssignedTo() != null ? ticket.getAssignedTo().getUserId() : null)
                .assignedToName(ticket.getAssignedTo() != null ? ticket.getAssignedTo().getName() : null)
                .createdAt(ticket.getCreatedAt())
                .updatedAt(ticket.getUpdatedAt())
                .slaDeadline(ticket.getSlaDeadline())
                .closedAt(ticket.getClosedAt())
                .build();
    }
}
