package com.fintrack.domain.terms;

import com.fintrack.domain.shared.Guard;

import java.time.Instant;

/**
 * Registro imutável de um aceite dos termos — a prova do consentimento (LGPD, art. 8º, § 2º).
 * Cada aceite gera um novo registro; nada é sobrescrito.
 *
 * @param ipAddress IP do navegador do usuário no momento do aceite (pode ser null se indisponível)
 * @param userAgent navegador/dispositivo informado pelo cliente (pode ser null)
 */
public record TermsAcceptance(String id, String userId, String termsVersion, Instant acceptedAt,
                              String ipAddress, String userAgent) {

    static final int MAX_USER_AGENT_LENGTH = 512;
    static final int MAX_IP_LENGTH = 64;

    public TermsAcceptance {
        userId = Guard.requireText(userId, "O usuário é obrigatório.");
        termsVersion = Guard.requireText(termsVersion, "A versão dos termos é obrigatória.");
        acceptedAt = Guard.requireNonNull(acceptedAt, "A data do aceite é obrigatória.");
        ipAddress = truncate(ipAddress, MAX_IP_LENGTH);
        userAgent = truncate(userAgent, MAX_USER_AGENT_LENGTH);
    }

    public static TermsAcceptance record(String userId, String termsVersion, Instant acceptedAt,
                                         String ipAddress, String userAgent) {
        return new TermsAcceptance(null, userId, termsVersion, acceptedAt, ipAddress, userAgent);
    }

    private static String truncate(String value, int max) {
        if (value == null || value.isBlank()) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.length() > max ? trimmed.substring(0, max) : trimmed;
    }
}
