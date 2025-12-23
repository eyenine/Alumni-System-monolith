package com.alumni.event.controller;

import com.alumni.common.dto.ApiResponse;
import com.alumni.event.dto.EventRequest;
import com.alumni.event.dto.EventResponse;
import com.alumni.event.dto.RsvpRequest;
import com.alumni.event.dto.RsvpResponse;
import com.alumni.event.service.EventService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<EventResponse>>> list() {
        return ResponseEntity.ok(ApiResponse.ok("Events", eventService.listUpcoming()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<EventResponse>> get(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Event", eventService.get(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<EventResponse>> create(@Valid @RequestBody EventRequest request) {
        return ResponseEntity.ok(ApiResponse.ok("Created", eventService.upsert(request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<EventResponse>> update(
            @PathVariable Long id, @Valid @RequestBody EventRequest request) {
        request.setId(id);
        return ResponseEntity.ok(ApiResponse.ok("Updated", eventService.upsert(request)));
    }

    @PostMapping("/{id}/rsvps")
    public ResponseEntity<ApiResponse<RsvpResponse>> rsvp(
            @PathVariable Long id, @Valid @RequestBody RsvpRequest request) {
        return ResponseEntity.ok(ApiResponse.ok("RSVP saved", eventService.rsvp(id, request)));
    }
}

