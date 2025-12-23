package com.alumni.profile.controller;

import com.alumni.common.dto.ApiResponse;
import com.alumni.profile.dto.ProfileRequest;
import com.alumni.profile.dto.ProfileResponse;
import com.alumni.profile.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ProfileResponse>> upsert(@Valid @RequestBody ProfileRequest request) {
        ProfileResponse response = profileService.upsert(request);
        return ResponseEntity.ok(ApiResponse.ok("Profile saved", response));
    }

    @GetMapping("/{authUserId}")
    public ResponseEntity<ApiResponse<ProfileResponse>> getByAuthUserId(@PathVariable Long authUserId) {
        ProfileResponse response = profileService.getByAuthUserId(authUserId);
        return ResponseEntity.ok(ApiResponse.ok("Profile found", response));
    }
}

