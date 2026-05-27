package com.hrfusion.controller;

import com.hrfusion.model.Employee;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    private List<Employee> employees = new ArrayList<>();

    public EmployeeController() {
        employees.add(new Employee("EMP001", "John Doe", "Senior Developer", "Engineering", "active", "john@hrfusion.com", "2022-01-15"));
        employees.add(new Employee("EMP002", "Sarah Smith", "UI/UX Designer", "Design", "active", "sarah@hrfusion.com", "2022-03-10"));
        employees.add(new Employee("EMP003", "Michael Brown", "Product Manager", "Product", "on-leave", "michael@hrfusion.com", "2021-11-20"));
    }

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employees;
    }

    @PostMapping
    public Employee addEmployee(@RequestBody Employee employee) {
        employees.add(employee);
        return employee;
    }

    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable String id) {
        employees.removeIf(e -> e.getId().equals(id));
    }
}
