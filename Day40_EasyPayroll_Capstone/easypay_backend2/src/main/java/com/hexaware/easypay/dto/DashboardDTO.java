package com.hexaware.easypay.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDTO {

    private long totalEmployees;

    private long totalDepartments;

    private long totalUsers;

    private long pendingLeaves;

    private long generatedPayrolls;

    private long completedPayments;

}