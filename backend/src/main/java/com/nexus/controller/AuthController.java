package com.nexus.controller;

import com.nexus.dto.*;
import com.nexus.security.CustomUserDetails;
import com.nexus.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ApiResponse<AuthResponseDto> register(@Valid @RequestBody RegisterRequestDto request) {
        return ApiResponse.ok("Registration successful", authService.register(request));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponseDto> login(@Valid @RequestBody LoginRequestDto request) {
        return ApiResponse.ok("Login successful", authService.login(request));
    }

    @PostMapping("/refresh")
    public ApiResponse<AuthResponseDto> refresh(@Valid @RequestBody RefreshTokenRequestDto request) {
        return ApiResponse.ok("Token refreshed", authService.refresh(request));
    }

    @PostMapping("/logout")
    public ApiResponse<Void> logout(@Valid @RequestBody LogoutRequestDto request) {
        authService.logout(request);
        return ApiResponse.ok("Logout successful", null);
    }

    @PutMapping("/change-password")
    public ApiResponse<Void> changePassword(@AuthenticationPrincipal CustomUserDetails principal,
                                            @Valid @RequestBody ChangePasswordRequestDto request) {
        authService.changePassword(principal, request);
        return ApiResponse.ok("Password updated", null);
    }

    @GetMapping("/me")
    public ApiResponse<UserSummaryDto> me(@AuthenticationPrincipal CustomUserDetails principal) {
        return ApiResponse.ok("Current user retrieved", authService.currentUser(principal));
    }
}
