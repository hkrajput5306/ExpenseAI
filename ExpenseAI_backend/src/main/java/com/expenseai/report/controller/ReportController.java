package com.expenseai.report.controller;

import com.expenseai.report.dto.MonthlyReportResponse;
import com.expenseai.report.dto.ReportSummaryResponse;
import com.expenseai.report.dto.YearlyReportResponse;
import com.expenseai.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/summary")
    public ResponseEntity<ReportSummaryResponse> getSummary(
            @AuthenticationPrincipal UserDetails userDetails
    ) {

        return ResponseEntity.ok(
                reportService.getReportSummary(userDetails)
        );

    }

    @GetMapping("/monthly")
    public ResponseEntity<List<MonthlyReportResponse>> getMonthlyReports(
            @AuthenticationPrincipal UserDetails userDetails
    ) {

        return ResponseEntity.ok(
                reportService.getMonthlyReports(userDetails)
        );

    }

    @GetMapping("/yearly")
    public ResponseEntity<List<YearlyReportResponse>> getYearlyReports(
            @AuthenticationPrincipal UserDetails userDetails
    ) {

        return ResponseEntity.ok(
                reportService.getYearlyReports(userDetails)
        );

    }

}