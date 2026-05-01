package com.nexus.service;

import com.nexus.dto.ContactRequestDto;
import com.nexus.dto.ContactResponseDto;
import com.nexus.dto.PagedContactsDto;
import com.nexus.security.CustomUserDetails;

public interface ContactService {
    PagedContactsDto list(CustomUserDetails principal, int page, int size, String search, Boolean favorite);
    ContactResponseDto getById(CustomUserDetails principal, Long contactId);
    ContactResponseDto create(CustomUserDetails principal, ContactRequestDto request);
    ContactResponseDto update(CustomUserDetails principal, Long contactId, ContactRequestDto request);
    ContactResponseDto toggleFavorite(CustomUserDetails principal, Long contactId);
    void delete(CustomUserDetails principal, Long contactId);
}
