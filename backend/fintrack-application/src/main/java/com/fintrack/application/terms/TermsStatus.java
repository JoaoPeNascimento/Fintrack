package com.fintrack.application.terms;

import com.fintrack.domain.terms.TermsOfUse;
import com.fintrack.domain.user.User;

import java.time.Instant;

/** Situação do usuário em relação à versão vigente dos termos. */
public record TermsStatus(String currentVersion, String acceptedVersion, Instant acceptedAt, boolean accepted) {

    public static TermsStatus of(User user) {
        return new TermsStatus(TermsOfUse.CURRENT_VERSION, user.acceptedTermsVersion(), user.termsAcceptedAt(),
                user.hasAccepted(TermsOfUse.CURRENT_VERSION));
    }
}
