package com.expenseai.service;

import com.expenseai.report.dto.MonthlyReportResponse;

import com.expenseai.report.dto.ReportSummaryResponse;
import com.expenseai.report.dto.YearlyReportResponse;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.List;

public interface ReportService {

    /**
     * Dashboard-style financial summary.
     */
    ReportSummaryResponse getReportSummary(UserDetails userDetails);

    /**
     * Monthly reports for all available months.
     */
    List<MonthlyReportResponse> getMonthlyReports(UserDetails userDetails);

    /**
     * Yearly reports for all available years.
     */
    List<YearlyReportResponse> getYearlyReports(UserDetails userDetails);

}