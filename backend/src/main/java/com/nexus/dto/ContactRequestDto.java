package com.nexus.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
public class ContactRequestDto {
    @NotBlank
    @Size(max = 100)
    private String firstName;

    @Size(max = 100)
    private String lastName;

    @Size(max = 50)
    private String title;

    @Size(max = 200)
    private String company;

    @Size(max = 200)
    private String jobTitle;

    @Size(max = 2000)
    private String notes;

    private String profilePictureUrl;
    private String birthday;
    private boolean favorite;

    @Valid
    private List<ContactItemDto> emailAddresses = new ArrayList<>();

    @Valid
    private List<ContactItemDto> phoneNumbers = new ArrayList<>();
}
