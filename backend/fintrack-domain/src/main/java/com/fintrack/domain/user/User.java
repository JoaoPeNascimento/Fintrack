package com.fintrack.domain.user;

import com.fintrack.domain.shared.Guard;

import java.time.Instant;

/**
 * Usuário autenticado via provedor OAuth (hoje apenas Google).
 *
 * @param acceptedTermsVersion versão dos Termos de Uso/Política de Privacidade aceita por último (null = nunca aceitou)
 * @param termsAcceptedAt      momento desse último aceite
 */
public record User(String id, String email, String name, String image, String provider,
                   String acceptedTermsVersion, Instant termsAcceptedAt) {

    public static final String DEFAULT_PROVIDER = "google";

    public User {
        email = Guard.requireText(email, "O e-mail é obrigatório.");
        provider = provider == null ? DEFAULT_PROVIDER : provider;
    }

    public User(String id, String email, String name, String image, String provider) {
        this(id, email, name, image, provider, null, null);
    }

    public static User register(String email, String name, String image) {
        return new User(null, email, name, image, DEFAULT_PROVIDER);
    }

    /** O usuário só pode usar a aplicação depois de aceitar a versão vigente dos termos. */
    public boolean hasAccepted(String termsVersion) {
        return termsVersion != null && termsVersion.equals(acceptedTermsVersion);
    }
}
