package com.fintrack.domain.terms;

import java.util.List;

/** Histórico de aceites (somente inclusão). */
public interface TermsAcceptanceRepository {

    TermsAcceptance save(TermsAcceptance acceptance);

    /** Aceites do usuário, do mais recente para o mais antigo. */
    List<TermsAcceptance> findAllByUser(String userId);
}
