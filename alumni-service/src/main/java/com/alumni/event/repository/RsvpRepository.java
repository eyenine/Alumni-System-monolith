package com.alumni.event.repository;

import com.alumni.event.entity.Event;
import com.alumni.event.entity.Rsvp;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RsvpRepository extends JpaRepository<Rsvp, Long> {
    Optional<Rsvp> findByEventAndAuthUserId(Event event, Long authUserId);
    long countByEvent(Event event);
}

