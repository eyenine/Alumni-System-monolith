package com.alumni.job.controller;

import com.alumni.common.dto.ApiResponse;
import com.alumni.job.dto.*;
import com.alumni.job.service.JobService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<JobResponse>> create(@Valid @RequestBody JobRequest request) {
        JobResponse response = jobService.create(request);
        return ResponseEntity.ok(ApiResponse.ok("Job created", response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<JobResponse>> update(@PathVariable Long id, @Valid @RequestBody JobRequest request) {
        JobResponse response = jobService.update(id, request);
        return ResponseEntity.ok(ApiResponse.ok("Job updated", response));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<JobResponse>>> list() {
        List<JobResponse> response = jobService.list();
        return ResponseEntity.ok(ApiResponse.ok("Jobs retrieved", response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<JobResponse>> get(@PathVariable Long id) {
        JobResponse response = jobService.get(id);
        return ResponseEntity.ok(ApiResponse.ok("Job found", response));
    }

    @PostMapping("/{id}/apply")
    public ResponseEntity<ApiResponse<ApplicationResponse>> apply(@PathVariable Long id, @Valid @RequestBody ApplicationRequest request) {
        ApplicationResponse response = jobService.apply(id, request);
        return ResponseEntity.ok(ApiResponse.ok("Application submitted", response));
    }
}

