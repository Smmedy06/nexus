package com.nexus.controller;

import com.nexus.dto.ApiResponse;
import com.nexus.dto.ContactRequestDto;
import com.nexus.dto.ContactResponseDto;
import com.nexus.dto.PagedContactsDto;
import com.nexus.security.CustomUserDetails;
import com.nexus.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contacts")
public class ContactController {
    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @GetMapping
    public ApiResponse<PagedContactsDto> list(
            @AuthenticationPrincipal CustomUserDetails principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Boolean favorite
    ) {
        return ApiResponse.ok("Contacts fetched", contactService.list(principal, page, size, search, favorite));
    }

    @GetMapping("/{id}")
    public ApiResponse<ContactResponseDto> getById(@AuthenticationPrincipal CustomUserDetails principal,
                                                   @PathVariable Long id) {
        return ApiResponse.ok("Contact fetched", contactService.getById(principal, id));
    }

    @PostMapping
    public ApiResponse<ContactResponseDto> create(@AuthenticationPrincipal CustomUserDetails principal,
                                                  @Valid @RequestBody ContactRequestDto request) {
        return ApiResponse.ok("Contact created", contactService.create(principal, request));
    }

    @PutMapping("/{id}")
    public ApiResponse<ContactResponseDto> update(@AuthenticationPrincipal CustomUserDetails principal,
                                                  @PathVariable Long id,
                                                  @Valid @RequestBody ContactRequestDto request) {
        return ApiResponse.ok("Contact updated", contactService.update(principal, id, request));
    }

    @PatchMapping("/{id}/favorite")
    public ApiResponse<ContactResponseDto> toggleFavorite(@AuthenticationPrincipal CustomUserDetails principal,
                                                          @PathVariable Long id) {
        return ApiResponse.ok("Contact favorite status updated", contactService.toggleFavorite(principal, id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@AuthenticationPrincipal CustomUserDetails principal, @PathVariable Long id) {
        contactService.delete(principal, id);
        return ApiResponse.ok("Contact deleted", null);
    }
}
