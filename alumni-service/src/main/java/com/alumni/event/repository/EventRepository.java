package com.alumni.event.repository;

import com.alumni.event.entity.Event;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByStartAtAfterOrderByStartAtAsc(LocalDateTime after);
}

