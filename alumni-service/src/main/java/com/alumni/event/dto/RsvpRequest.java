package com.alumni.event.dto;

import jakarta.validation.constraints.NotNull;

public class RsvpRequest {

    @NotNull
    private Long authUserId;

    private String status = "GOING";

    public Long getAuthUserId() {
        return authUserId;
    }

    public void setAuthUserId(Long authUserId) {
        this.authUserId = authUserId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}

