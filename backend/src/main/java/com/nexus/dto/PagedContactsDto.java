package com.nexus.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class PagedContactsDto {
    private List<ContactResponseDto> contacts;
    private long totalElements;
    private int totalPages;
    private int currentPage;
    private int pageSize;
}
