package com.nexus.service.impl;

import com.nexus.dto.*;
import com.nexus.entity.Contact;
import com.nexus.entity.ContactEmail;
import com.nexus.entity.ContactPhone;
import com.nexus.entity.User;
import com.nexus.exception.NotFoundException;
import com.nexus.repository.ContactRepository;
import com.nexus.repository.UserRepository;
import com.nexus.security.CustomUserDetails;
import com.nexus.service.ContactService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.List;

@Service
@Transactional
public class ContactServiceImpl implements ContactService {
    private final ContactRepository contactRepository;
    private final UserRepository userRepository;

    public ContactServiceImpl(ContactRepository contactRepository, UserRepository userRepository) {
        this.contactRepository = contactRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public PagedContactsDto list(CustomUserDetails principal, int page, int size, String search, Boolean favorite) {
        int normalizedSize = Math.min(Math.max(size, 1), 50);
        Page<Contact> results = contactRepository.search(
                principal.getUser().getId(),
                (search == null || search.isBlank()) ? null : search.trim(),
                favorite,
                PageRequest.of(Math.max(page, 0), normalizedSize,
                        Sort.by(Sort.Order.asc("lastName"), Sort.Order.asc("firstName")))
        );

        return PagedContactsDto.builder()
                .contacts(results.getContent().stream().map(this::mapContact).toList())
                .totalElements(results.getTotalElements())
                .totalPages(results.getTotalPages())
                .currentPage(results.getNumber())
                .pageSize(results.getSize())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public ContactResponseDto getById(CustomUserDetails principal, Long contactId) {
        Contact contact = getOwnedContact(principal.getUser().getId(), contactId);
        return mapContact(contact);
    }

    @Override
    public ContactResponseDto create(CustomUserDetails principal, ContactRequestDto request) {
        User user = userRepository.findById(principal.getUser().getId())
                .orElseThrow(() -> new NotFoundException("User not found"));
        Contact contact = new Contact();
        contact.setUser(user);
        apply(contact, request);
        Contact saved = contactRepository.save(contact);
        return mapContact(saved);
    }

    @Override
    public ContactResponseDto update(CustomUserDetails principal, Long contactId, ContactRequestDto request) {
        Contact contact = getOwnedContact(principal.getUser().getId(), contactId);
        apply(contact, request);
        return mapContact(contactRepository.save(contact));
    }

    @Override
    public ContactResponseDto toggleFavorite(CustomUserDetails principal, Long contactId) {
        Contact contact = getOwnedContact(principal.getUser().getId(), contactId);
        contact.setFavorite(!contact.isFavorite());
        return mapContact(contactRepository.save(contact));
    }

    @Override
    public void delete(CustomUserDetails principal, Long contactId) {
        Contact contact = getOwnedContact(principal.getUser().getId(), contactId);
        contact.setDeletedAt(java.time.LocalDateTime.now());
        contactRepository.save(contact);
    }

    private Contact getOwnedContact(Long userId, Long contactId) {
        return contactRepository.findByIdAndUserIdAndDeletedAtIsNull(contactId, userId)
                .orElseThrow(() -> new NotFoundException("Contact not found"));
    }

    private void apply(Contact contact, ContactRequestDto request) {
        contact.setFirstName(request.getFirstName().trim());
        contact.setLastName(blankToNull(request.getLastName()));
        contact.setTitle(blankToNull(request.getTitle()));
        contact.setCompany(blankToNull(request.getCompany()));
        contact.setJobTitle(blankToNull(request.getJobTitle()));
        contact.setNotes(blankToNull(request.getNotes()));
        contact.setProfilePictureUrl(blankToNull(request.getProfilePictureUrl()));
        contact.setFavorite(request.isFavorite());
        contact.setBirthday(parseDate(request.getBirthday()));

        contact.getEmailAddresses().clear();
        for (ContactItemDto item : request.getEmailAddresses()) {
            if (item.getValue() == null || item.getValue().isBlank()) {
                continue;
            }
            ContactEmail email = new ContactEmail();
            email.setContact(contact);
            email.setLabel((item.getLabel() == null || item.getLabel().isBlank()) ? "PERSONAL" : item.getLabel());
            email.setValue(item.getValue().trim());
            email.setPrimary(item.isPrimary());
            contact.getEmailAddresses().add(email);
        }

        contact.getPhoneNumbers().clear();
        for (ContactItemDto item : request.getPhoneNumbers()) {
            if (item.getValue() == null || item.getValue().isBlank()) {
                continue;
            }
            ContactPhone phone = new ContactPhone();
            phone.setContact(contact);
            phone.setLabel((item.getLabel() == null || item.getLabel().isBlank()) ? "MOBILE" : item.getLabel());
            phone.setValue(item.getValue().trim());
            phone.setPrimary(item.isPrimary());
            contact.getPhoneNumbers().add(phone);
        }
    }

    private ContactResponseDto mapContact(Contact contact) {
        return ContactResponseDto.builder()
                .id(contact.getId())
                .firstName(contact.getFirstName())
                .lastName(contact.getLastName())
                .title(contact.getTitle())
                .company(contact.getCompany())
                .jobTitle(contact.getJobTitle())
                .notes(contact.getNotes())
                .profilePictureUrl(contact.getProfilePictureUrl())
                .birthday(contact.getBirthday() == null ? null : contact.getBirthday().toString())
                .favorite(contact.isFavorite())
                .emailAddresses(mapItems(contact.getEmailAddresses().stream().map(email -> {
                    ContactItemDto dto = new ContactItemDto();
                    dto.setLabel(email.getLabel());
                    dto.setValue(email.getValue());
                    dto.setPrimary(email.isPrimary());
                    return dto;
                }).toList()))
                .phoneNumbers(mapItems(contact.getPhoneNumbers().stream().map(phone -> {
                    ContactItemDto dto = new ContactItemDto();
                    dto.setLabel(phone.getLabel());
                    dto.setValue(phone.getValue());
                    dto.setPrimary(phone.isPrimary());
                    return dto;
                }).toList()))
                .build();
    }

    private List<ContactItemDto> mapItems(List<ContactItemDto> items) {
        return items;
    }

    private LocalDate parseDate(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        try {
            return LocalDate.parse(value);
        } catch (DateTimeParseException ex) {
            return null;
        }
    }

    private String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}
