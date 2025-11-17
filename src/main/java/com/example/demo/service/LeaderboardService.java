package com.example.demo.service;

import com.example.demo.dto.EngineerStatsDTO;
import com.example.demo.model.enums.Role;
import com.example.demo.model.enums.Status;
import com.example.demo.repository.FeedbackRepository;
import com.example.demo.repository.TicketRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LeaderboardService {

    private final TicketRepository ticketRepository;
    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;

    public List<EngineerStatsDTO> getEngineerLeaderboard() {
        // Fetch all engineers
        var engineers = userRepository.findByRole(Role.ENGINEER);

        // Map engineers to EngineerStatsDTO, calculating required metrics
        List<EngineerStatsDTO> stats = engineers.stream().map(engineer -> {
            Long ticketsResolved = ticketRepository.countByAssignedTo_UserIdAndStatus(engineer.getUserId(), Status.RESOLVED);
            Double avgResolutionTime = ticketRepository.avgResolutionTimeByEngineer(engineer.getUserId());
            Double avgRating = feedbackRepository.avgRatingByEngineer(engineer.getUserId());
            
            return new EngineerStatsDTO(
                engineer.getUserId(),
                engineer.getName(),
                ticketsResolved != null ? ticketsResolved : 0L,
                avgResolutionTime != null ? avgResolutionTime : 0.0,
                avgRating != null ? avgRating : 0.0
            );
        }).sorted(Comparator.comparingLong(EngineerStatsDTO::getTicketsResolved).reversed()) // sort descending
          .collect(Collectors.toList());
        
        return stats;
    }
}
