package com.fintrack.domain.terms;

import com.fintrack.domain.shared.ForbiddenException;

/** O usuário ainda não aceitou a versão vigente dos Termos de Uso. */
public class TermsNotAcceptedException extends ForbiddenException {

    public static final String CODE = "TERMS_NOT_ACCEPTED";

    public TermsNotAcceptedException() {
        super("Você precisa aceitar os Termos de Uso e a Política de Privacidade para continuar.");
    }
}
