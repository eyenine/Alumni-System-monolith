package com.alumni.profile.service;

import com.alumni.common.exception.ResourceNotFoundException;
import com.alumni.profile.dto.*;
import com.alumni.profile.entity.*;
import com.alumni.profile.repository.ProfileRepository;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    public ProfileService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    @Transactional
    public ProfileResponse upsert(ProfileRequest request) {
        Profile profile = profileRepository.findByAuthUserId(request.getAuthUserId())
                .orElseGet(Profile::new);

        profile.setAuthUserId(request.getAuthUserId());
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setHeadline(request.getHeadline());
        profile.setBio(request.getBio());
        profile.setCity(request.getCity());
        profile.setCountry(request.getCountry());
        profile.setGraduationYear(request.getGraduationYear());

        // clear and rebuild nested collections
        profile.getEducations().clear();
        if (request.getEducations() != null) {
            for (EducationRequest eduReq : request.getEducations()) {
                Education edu = new Education();
                edu.setProfile(profile);
                edu.setSchool(eduReq.getSchool());
                edu.setDegree(eduReq.getDegree());
                edu.setFieldOfStudy(eduReq.getFieldOfStudy());
                edu.setStartYear(eduReq.getStartYear());
                edu.setEndYear(eduReq.getEndYear());
                edu.setActivities(eduReq.getActivities());
                profile.getEducations().add(edu);
            }
        }

        profile.getExperiences().clear();
        if (request.getExperiences() != null) {
            for (ExperienceRequest expReq : request.getExperiences()) {
                Experience exp = new Experience();
                exp.setProfile(profile);
                exp.setCompany(expReq.getCompany());
                exp.setTitle(expReq.getTitle());
                exp.setStartDate(expReq.getStartDate());
                exp.setEndDate(expReq.getEndDate());
                exp.setDescription(expReq.getDescription());
                profile.getExperiences().add(exp);
            }
        }

        profile.getSkills().clear();
        if (request.getSkills() != null) {
            for (SkillRequest skillReq : request.getSkills()) {
                Skill skill = new Skill();
                skill.setProfile(profile);
                skill.setName(skillReq.getName());
                skill.setLevel(skillReq.getLevel());
                profile.getSkills().add(skill);
            }
        }

        profile.getSocialLinks().clear();
        if (request.getSocialLinks() != null) {
            for (SocialLinkRequest linkReq : request.getSocialLinks()) {
                SocialLink link = new SocialLink();
                link.setProfile(profile);
                link.setType(linkReq.getType());
                link.setUrl(linkReq.getUrl());
                profile.getSocialLinks().add(link);
            }
        }

        Profile saved = profileRepository.save(profile);
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public ProfileResponse getByAuthUserId(Long authUserId) {
        Profile profile = profileRepository.findByAuthUserId(authUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found"));
        // force load collections
        profile.getEducations().size();
        profile.getExperiences().size();
        profile.getSkills().size();
        profile.getSocialLinks().size();
        return toResponse(profile);
    }

    private ProfileResponse toResponse(Profile profile) {
        ProfileResponse resp = new ProfileResponse();
        resp.setId(profile.getId());
        resp.setAuthUserId(profile.getAuthUserId());
        resp.setFirstName(profile.getFirstName());
        resp.setLastName(profile.getLastName());
        resp.setHeadline(profile.getHeadline());
        resp.setBio(profile.getBio());
        resp.setCity(profile.getCity());
        resp.setCountry(profile.getCountry());
        resp.setGraduationYear(profile.getGraduationYear());
        resp.setStatus(profile.getStatus());
        resp.setCreatedAt(profile.getCreatedAt());

        resp.setEducations(profile.getEducations().stream().map(edu -> {
            EducationResponse r = new EducationResponse();
            r.setId(edu.getId());
            r.setSchool(edu.getSchool());
            r.setDegree(edu.getDegree());
            r.setFieldOfStudy(edu.getFieldOfStudy());
            r.setStartYear(edu.getStartYear());
            r.setEndYear(edu.getEndYear());
            r.setActivities(edu.getActivities());
            return r;
        }).collect(Collectors.toList()));

        resp.setExperiences(profile.getExperiences().stream().map(exp -> {
            ExperienceResponse r = new ExperienceResponse();
            r.setId(exp.getId());
            r.setCompany(exp.getCompany());
            r.setTitle(exp.getTitle());
            r.setStartDate(exp.getStartDate());
            r.setEndDate(exp.getEndDate());
            r.setDescription(exp.getDescription());
            return r;
        }).collect(Collectors.toList()));

        resp.setSkills(profile.getSkills().stream().map(skill -> {
            SkillResponse r = new SkillResponse();
            r.setId(skill.getId());
            r.setName(skill.getName());
            r.setLevel(skill.getLevel());
            return r;
        }).collect(Collectors.toList()));

        resp.setSocialLinks(profile.getSocialLinks().stream().map(link -> {
            SocialLinkResponse r = new SocialLinkResponse();
            r.setId(link.getId());
            r.setType(link.getType());
            r.setUrl(link.getUrl());
            return r;
        }).collect(Collectors.toList()));

        return resp;
    }
}

