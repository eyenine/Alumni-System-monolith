package com.alumni.user.service;

import com.alumni.common.exception.BadRequestException;
import com.alumni.common.exception.ResourceNotFoundException;
import com.alumni.user.dto.UserProfileRequest;
import com.alumni.user.dto.UserProfileResponse;
import com.alumni.user.entity.UserProfile;
import com.alumni.user.repository.UserProfileRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserProfileService {

    private final UserProfileRepository userProfileRepository;

    public UserProfileService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    @Transactional
    public UserProfileResponse createOrUpdate(UserProfileRequest request) {
        UserProfile profile = userProfileRepository.findByAuthUserId(request.getAuthUserId())
                .orElseGet(UserProfile::new);

        if (profile.getId() == null && userProfileRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already in use");
        }

        profile.setAuthUserId(request.getAuthUserId());
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setEmail(request.getEmail());
        profile.setPhone(request.getPhone());
        profile.setGraduationYear(request.getGraduationYear());
        if (request.getRole() != null) {
            profile.setRole(request.getRole());
        }

        UserProfile saved = userProfileRepository.save(profile);
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getByAuthUserId(Long authUserId) {
        UserProfile profile = userProfileRepository.findByAuthUserId(authUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found"));
        return toResponse(profile);
    }

    private UserProfileResponse toResponse(UserProfile profile) {
        UserProfileResponse response = new UserProfileResponse();
        response.setId(profile.getId());
        response.setAuthUserId(profile.getAuthUserId());
        response.setFirstName(profile.getFirstName());
        response.setLastName(profile.getLastName());
        response.setEmail(profile.getEmail());
        response.setPhone(profile.getPhone());
        response.setGraduationYear(profile.getGraduationYear());
        response.setRole(profile.getRole());
        response.setStatus(profile.getStatus());
        response.setCreatedAt(profile.getCreatedAt());
        return response;
    }
}

