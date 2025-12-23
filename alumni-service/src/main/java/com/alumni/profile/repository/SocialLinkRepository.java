package com.alumni.profile.repository;

import com.alumni.profile.entity.SocialLink;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SocialLinkRepository extends JpaRepository<SocialLink, Long> {
}

