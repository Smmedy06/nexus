package com.nexus.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AuthResponseDto {
    private String accessToken;
    private String refreshToken;
    private long expiresIn;
    private UserSummaryDto user;
}
