package com.example.demo.repository;

import com.example.demo.model.Ticket;
import com.example.demo.model.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {

    // For engineer tickets
    List<Ticket> findByAssignedTo_UserId(Long userId);

    // For customer tickets
    List<Ticket> findByCreatedBy_UserId(Long userId);

    // For any tickets whose SLA deadline is before the given time and not resolved
    List<Ticket> findBySlaDeadlineBeforeAndStatusNot(LocalDateTime deadline, Status status);

    // ✅ New 1: strictly expired tickets (deadline already passed)
    @Query("""
        SELECT t FROM Ticket t
        WHERE t.slaDeadline IS NOT NULL
          AND t.slaDeadline < :now
          AND t.status NOT IN :excludedStatuses
    """)
    List<Ticket> findExpiredTickets(LocalDateTime now, List<Status> excludedStatuses);

    // ✅ New 2: nearing SLA breach (within a certain time window)
    @Query("""
        SELECT t FROM Ticket t
        WHERE t.slaDeadline IS NOT NULL
          AND t.slaDeadline BETWEEN :now AND :threshold
          AND t.status NOT IN :excludedStatuses
    """)
    List<Ticket> findNearingBreachTickets(LocalDateTime now, LocalDateTime threshold, List<Status> excludedStatuses);

    // For leaderboard metrics (total resolved per engineer)
    Long countByAssignedTo_UserIdAndStatus(Long userId, Status status);

    // Average resolution time per engineer
    @Query("""
        SELECT AVG(TIMESTAMPDIFF(HOUR, t.createdAt, t.closedAt))
        FROM Ticket t
        WHERE t.assignedTo.userId = :userId AND t.status = 'RESOLVED'
    """)
    Double avgResolutionTimeByEngineer(Long userId);
}
