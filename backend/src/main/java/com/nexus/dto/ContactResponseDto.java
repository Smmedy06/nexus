package com.nexus.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class ContactResponseDto {
    private Long id;
    private String firstName;
    private String lastName;
    private String title;
    private String company;
    private String jobTitle;
    private String notes;
    private String profilePictureUrl;
    private String birthday;
    private boolean favorite;
    private List<ContactItemDto> emailAddresses;
    private List<ContactItemDto> phoneNumbers;
}
