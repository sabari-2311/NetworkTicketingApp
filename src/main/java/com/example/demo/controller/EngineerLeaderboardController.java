package com.example.demo.controller;

import com.example.demo.dto.EngineerStatsDTO;
import com.example.demo.service.LeaderboardService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class EngineerLeaderboardController {

    private final LeaderboardService leaderboardService;

    @Operation(summary = "Get Engineer Leaderboard - sorted by tickets resolved")
    @GetMapping("/api/engineer-leaderboard")
    public ResponseEntity<List<EngineerStatsDTO>> getEngineerLeaderboard() {
        return ResponseEntity.ok(leaderboardService.getEngineerLeaderboard());
    }
}
