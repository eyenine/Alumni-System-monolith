package com.alumni.event.entity;

import com.alumni.common.model.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "event_categories")
public class EventCategory extends BaseEntity {

    @Column(nullable = false, unique = true, length = 120)
    private String name;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}

