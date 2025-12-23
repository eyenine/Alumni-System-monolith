package com.alumni.job.service;

import com.alumni.common.exception.ResourceNotFoundException;
import com.alumni.job.dto.*;
import com.alumni.job.entity.Job;
import com.alumni.job.entity.JobApplication;
import com.alumni.job.repository.JobApplicationRepository;
import com.alumni.job.repository.JobRepository;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final JobApplicationRepository jobApplicationRepository;

    public JobService(JobRepository jobRepository, JobApplicationRepository jobApplicationRepository) {
        this.jobRepository = jobRepository;
        this.jobApplicationRepository = jobApplicationRepository;
    }

    @Transactional
    public JobResponse create(JobRequest request) {
        Job job = new Job();
        mapJob(job, request);
        Job saved = jobRepository.save(job);
        return toJobResponse(saved);
    }

    @Transactional
    public JobResponse update(Long id, JobRequest request) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));
        mapJob(job, request);
        Job saved = jobRepository.save(job);
        return toJobResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<JobResponse> list() {
        return jobRepository.findAll().stream().map(this::toJobResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public JobResponse get(Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));
        return toJobResponse(job);
    }

    @Transactional
    public ApplicationResponse apply(Long jobId, ApplicationRequest request) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));
        JobApplication app = new JobApplication();
        app.setJob(job);
        app.setAuthUserId(request.getAuthUserId());
        app.setResumeUrl(request.getResumeUrl());
        app.setCoverLetter(request.getCoverLetter());
        JobApplication saved = jobApplicationRepository.save(app);
        return toApplicationResponse(saved);
    }

    private void mapJob(Job job, JobRequest request) {
        job.setTitle(request.getTitle());
        job.setCompany(request.getCompany());
        job.setLocation(request.getLocation());
        job.setType(request.getType());
        job.setRemote(request.getRemote());
        job.setSalaryMin(request.getSalaryMin());
        job.setSalaryMax(request.getSalaryMax());
        job.setCurrency(request.getCurrency());
        job.setDescription(request.getDescription());
        if (request.getStatus() != null) {
            job.setStatus(request.getStatus());
        }
    }

    private JobResponse toJobResponse(Job job) {
        JobResponse resp = new JobResponse();
        resp.setId(job.getId());
        resp.setTitle(job.getTitle());
        resp.setCompany(job.getCompany());
        resp.setLocation(job.getLocation());
        resp.setType(job.getType());
        resp.setRemote(job.getRemote());
        resp.setSalaryMin(job.getSalaryMin());
        resp.setSalaryMax(job.getSalaryMax());
        resp.setCurrency(job.getCurrency());
        resp.setDescription(job.getDescription());
        resp.setStatus(job.getStatus());
        resp.setCreatedAt(job.getCreatedAt());
        return resp;
    }

    private ApplicationResponse toApplicationResponse(JobApplication app) {
        ApplicationResponse resp = new ApplicationResponse();
        resp.setId(app.getId());
        resp.setAuthUserId(app.getAuthUserId());
        resp.setResumeUrl(app.getResumeUrl());
        resp.setCoverLetter(app.getCoverLetter());
        resp.setStatus(app.getStatus());
        resp.setCreatedAt(app.getCreatedAt());
        return resp;
    }
}

