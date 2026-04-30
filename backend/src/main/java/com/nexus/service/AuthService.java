package com.nexus.service;

import com.nexus.dto.*;
import com.nexus.security.CustomUserDetails;

public interface AuthService {
    AuthResponseDto register(RegisterRequestDto request);
    AuthResponseDto login(LoginRequestDto request);
    AuthResponseDto refresh(RefreshTokenRequestDto request);
    void logout(LogoutRequestDto request);
    void changePassword(CustomUserDetails principal, ChangePasswordRequestDto request);
    UserSummaryDto currentUser(CustomUserDetails principal);
}
