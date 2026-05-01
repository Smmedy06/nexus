package com.nexus.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ContactItemDto {
    private String label;
    private String value;
    private boolean primary;
}
