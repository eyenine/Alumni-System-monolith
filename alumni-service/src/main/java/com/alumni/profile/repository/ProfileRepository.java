package com.alumni.profile.repository;

import com.alumni.profile.entity.Profile;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfileRepository extends JpaRepository<Profile, Long> {
    Optional<Profile> findByAuthUserId(Long authUserId);
}

