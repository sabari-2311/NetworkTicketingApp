package com.example.demo.repository;

import com.example.demo.model.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByTicketTicketId(Long ticketId);
    @Query("SELECT AVG(f.rating) FROM Feedback f WHERE f.ticket.assignedTo.id = :engineerId")
    Double avgRatingByEngineer(Long engineerId);
}
