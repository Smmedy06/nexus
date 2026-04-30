package com.nexus.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginRequestDto {
    @NotBlank
    private String identifier;

    @NotBlank
    private String password;

    private boolean rememberMe;
}
