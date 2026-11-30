package com.fintrack.application.terms;

import com.fintrack.domain.shared.ValidationException;
import com.fintrack.domain.terms.TermsAcceptance;
import com.fintrack.domain.terms.TermsAcceptanceRepository;
import com.fintrack.domain.terms.TermsOfUse;
import com.fintrack.domain.user.UserRepository;

import java.time.Clock;
import java.time.Instant;

/**
 * Registra o aceite dos termos: grava o histórico (prova do consentimento) e marca o usuário.
 * Só aceita a versão vigente — se o texto mudou enquanto a tela estava aberta, o usuário precisa relê-lo.
 */
public class AcceptTerms {

    private final UserRepository users;
    private final TermsAcceptanceRepository acceptances;
    private final Clock clock;

    public AcceptTerms(UserRepository users, TermsAcceptanceRepository acceptances, Clock clock) {
        this.users = users;
        this.acceptances = acceptances;
        this.clock = clock;
    }

    public TermsStatus execute(String userId, String termsVersion, String ipAddress, String userAgent) {
        if (!TermsOfUse.CURRENT_VERSION.equals(termsVersion)) {
            throw new ValidationException("Os termos foram atualizados. Recarregue a página e leia a nova versão.");
        }
        Instant now = clock.instant();
        acceptances.save(TermsAcceptance.record(userId, termsVersion, now, ipAddress, userAgent));
        users.markTermsAccepted(userId, termsVersion, now);
        return new TermsStatus(TermsOfUse.CURRENT_VERSION, termsVersion, now, true);
    }
}
