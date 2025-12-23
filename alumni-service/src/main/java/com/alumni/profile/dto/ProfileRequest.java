package com.alumni.profile.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public class ProfileRequest {

    @NotNull
    private Long authUserId;

    @NotBlank
    private String firstName;

    @NotBlank
    private String lastName;

    private String headline;
    private String bio;
    private String city;
    private String country;
    private Integer graduationYear;

    private List<EducationRequest> educations;
    private List<ExperienceRequest> experiences;
    private List<SkillRequest> skills;
    private List<SocialLinkRequest> socialLinks;

    public Long getAuthUserId() {
        return authUserId;
    }

    public void setAuthUserId(Long authUserId) {
        this.authUserId = authUserId;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getHeadline() {
        return headline;
    }

    public void setHeadline(String headline) {
        this.headline = headline;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public Integer getGraduationYear() {
        return graduationYear;
    }

    public void setGraduationYear(Integer graduationYear) {
        this.graduationYear = graduationYear;
    }

    public List<EducationRequest> getEducations() {
        return educations;
    }

    public void setEducations(List<EducationRequest> educations) {
        this.educations = educations;
    }

    public List<ExperienceRequest> getExperiences() {
        return experiences;
    }

    public void setExperiences(List<ExperienceRequest> experiences) {
        this.experiences = experiences;
    }

    public List<SkillRequest> getSkills() {
        return skills;
    }

    public void setSkills(List<SkillRequest> skills) {
        this.skills = skills;
    }

    public List<SocialLinkRequest> getSocialLinks() {
        return socialLinks;
    }

    public void setSocialLinks(List<SocialLinkRequest> socialLinks) {
        this.socialLinks = socialLinks;
    }
}

