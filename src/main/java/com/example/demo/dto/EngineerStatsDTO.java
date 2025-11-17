package com.example.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EngineerStatsDTO {
    private Long engineerId;
    private String engineerName;
    private Long ticketsResolved;
    private Double avgResolutionTimeHours;
    private Double avgRating;
}
