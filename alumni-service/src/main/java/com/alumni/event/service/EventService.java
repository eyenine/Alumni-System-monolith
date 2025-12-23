package com.alumni.event.service;

import com.alumni.common.exception.ResourceNotFoundException;
import com.alumni.event.dto.EventRequest;
import com.alumni.event.dto.EventResponse;
import com.alumni.event.dto.RsvpRequest;
import com.alumni.event.dto.RsvpResponse;
import com.alumni.event.entity.Event;
import com.alumni.event.entity.EventCategory;
import com.alumni.event.entity.Rsvp;
import com.alumni.event.repository.EventCategoryRepository;
import com.alumni.event.repository.EventRepository;
import com.alumni.event.repository.RsvpRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EventService {

    private final EventRepository eventRepository;
    private final EventCategoryRepository categoryRepository;
    private final RsvpRepository rsvpRepository;

    public EventService(EventRepository eventRepository, EventCategoryRepository categoryRepository, RsvpRepository rsvpRepository) {
        this.eventRepository = eventRepository;
        this.categoryRepository = categoryRepository;
        this.rsvpRepository = rsvpRepository;
    }

    @Transactional
    public EventResponse upsert(EventRequest request) {
        Event event = (request.getId() != null)
                ? eventRepository.findById(request.getId())
                        .orElseThrow(() -> new ResourceNotFoundException("Event not found"))
                : new Event();

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setStartAt(request.getStartAt());
        event.setEndAt(request.getEndAt());
        event.setLocation(request.getLocation());
        event.setCity(request.getCity());
        event.setCountry(request.getCountry());
        event.setVirtualLink(request.getVirtualLink());
        event.setCapacity(request.getCapacity());
        event.setPublic(Boolean.TRUE.equals(request.getPublic()));
        event.setVirtual(Boolean.TRUE.equals(request.getVirtual()));

        if (request.getCategory() != null && !request.getCategory().isBlank()) {
            EventCategory category = categoryRepository.findByNameIgnoreCase(request.getCategory())
                    .orElseGet(() -> {
                        EventCategory c = new EventCategory();
                        c.setName(request.getCategory().trim());
                        return categoryRepository.save(c);
                    });
            event.setCategory(category);
        } else {
            event.setCategory(null);
        }

        Event saved = eventRepository.save(event);
        long rsvpCount = rsvpRepository.countByEvent(saved);
        return toResponse(saved, rsvpCount);
    }

    @Transactional(readOnly = true)
    public EventResponse get(Long id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found"));
        return toResponse(event, rsvpRepository.countByEvent(event));
    }

    @Transactional(readOnly = true)
    public List<EventResponse> listUpcoming() {
        return eventRepository.findByStartAtAfterOrderByStartAtAsc(LocalDateTime.now())
                .stream()
                .map(e -> toResponse(e, rsvpRepository.countByEvent(e)))
                .collect(Collectors.toList());
    }

    @Transactional
    public RsvpResponse rsvp(Long eventId, RsvpRequest request) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found"));

        Rsvp rsvp = rsvpRepository.findByEventAndAuthUserId(event, request.getAuthUserId())
                .orElseGet(() -> {
                    Rsvp r = new Rsvp();
                    r.setEvent(event);
                    r.setAuthUserId(request.getAuthUserId());
                    return r;
                });
        rsvp.setStatus(request.getStatus() == null ? "GOING" : request.getStatus());
        Rsvp saved = rsvpRepository.save(rsvp);

        RsvpResponse resp = new RsvpResponse();
        resp.setId(saved.getId());
        resp.setAuthUserId(saved.getAuthUserId());
        resp.setStatus(saved.getStatus());
        return resp;
    }

    private EventResponse toResponse(Event event, long rsvpCount) {
        EventResponse resp = new EventResponse();
        resp.setId(event.getId());
        resp.setTitle(event.getTitle());
        resp.setDescription(event.getDescription());
        resp.setCategory(event.getCategory() != null ? event.getCategory().getName() : null);
        resp.setStartAt(event.getStartAt());
        resp.setEndAt(event.getEndAt());
        resp.setLocation(event.getLocation());
        resp.setCity(event.getCity());
        resp.setCountry(event.getCountry());
        resp.setVirtualLink(event.getVirtualLink());
        resp.setCapacity(event.getCapacity());
        resp.setPublic(event.getPublic());
        resp.setVirtual(event.getVirtual());
        resp.setRsvpCount(rsvpCount);
        return resp;
    }
}

