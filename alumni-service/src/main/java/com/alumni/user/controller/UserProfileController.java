package com.alumni.user.controller;

import com.alumni.common.dto.ApiResponse;
import com.alumni.user.dto.UserProfileRequest;
import com.alumni.user.dto.UserProfileResponse;
import com.alumni.user.service.UserProfileService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserProfileController {

    private final UserProfileService userProfileService;

    public UserProfileController(UserProfileService userProfileService) {
        this.userProfileService = userProfileService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<UserProfileResponse>> createOrUpdate(
            @Valid @RequestBody UserProfileRequest request) {
        UserProfileResponse response = userProfileService.createOrUpdate(request);
        return ResponseEntity.ok(ApiResponse.ok("Profile saved", response));
    }

    @GetMapping("/{authUserId}")
    public ResponseEntity<ApiResponse<UserProfileResponse>> getByAuthUserId(
            @PathVariable Long authUserId) {
        UserProfileResponse response = userProfileService.getByAuthUserId(authUserId);
        return ResponseEntity.ok(ApiResponse.ok("Profile found", response));
    }
}

