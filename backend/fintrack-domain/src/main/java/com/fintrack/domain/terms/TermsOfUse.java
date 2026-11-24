package com.fintrack.domain.terms;

/**
 * Versão vigente dos Termos de Uso e da Política de Privacidade (um único documento versionado).
 *
 * <p>Ao alterar o texto em {@code frontend/src/lib/legal.ts}, atualize as duas constantes para o mesmo
 * valor: todos os usuários passam a ver a tela de aceite de novo e a API recusa as requisições
 * ({@link TermsNotAcceptedException}) até que aceitem a nova versão.
 */
public final class TermsOfUse {

    public static final String CURRENT_VERSION = "2026-11-24";

    private TermsOfUse() {
    }
}
