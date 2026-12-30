package com.hexaware.easypay.service.impl;

import org.springframework.stereotype.Service;

import com.hexaware.easypay.dto.DashboardDTO;
import com.hexaware.easypay.enums.LeaveStatus;
import com.hexaware.easypay.enums.PaymentStatus;
import com.hexaware.easypay.enums.PayrollStatus;
import com.hexaware.easypay.repository.DepartmentRepository;
import com.hexaware.easypay.repository.EmployeeRepository;
import com.hexaware.easypay.repository.LeaveRequestRepository;
import com.hexaware.easypay.repository.PaymentRepository;
import com.hexaware.easypay.repository.PayrollRepository;
import com.hexaware.easypay.repository.UserRepository;
import com.hexaware.easypay.service.DashboardService;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final EmployeeRepository employeeRepository;

    private final DepartmentRepository departmentRepository;

    private final UserRepository userRepository;

    private final LeaveRequestRepository leaveRequestRepository;

    private final PayrollRepository payrollRepository;

    private final PaymentRepository paymentRepository;

    public DashboardServiceImpl(
            EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository,
            UserRepository userRepository,
            LeaveRequestRepository leaveRequestRepository,
            PayrollRepository payrollRepository,
            PaymentRepository paymentRepository) {

        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.userRepository = userRepository;
        this.leaveRequestRepository = leaveRequestRepository;
        this.payrollRepository = payrollRepository;
        this.paymentRepository = paymentRepository;
    }

    @Override
    public DashboardDTO getDashboardDetails() {

        DashboardDTO dashboard = new DashboardDTO();

        dashboard.setTotalEmployees(employeeRepository.count());

        dashboard.setTotalDepartments(departmentRepository.count());

        dashboard.setTotalUsers(userRepository.count());

        dashboard.setPendingLeaves(
                leaveRequestRepository.countByStatus(
                        LeaveStatus.PENDING));

        dashboard.setGeneratedPayrolls(
                payrollRepository.countByStatus(
                        PayrollStatus.GENERATED));

        dashboard.setCompletedPayments(
                paymentRepository.countByStatus(
                        PaymentStatus.SUCCESS));

        return dashboard;
    }

}