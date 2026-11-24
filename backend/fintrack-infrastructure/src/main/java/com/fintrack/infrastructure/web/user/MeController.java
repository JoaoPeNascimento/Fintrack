package com.fintrack.infrastructure.web.user;

import com.fintrack.application.terms.AcceptTerms;
import com.fintrack.application.terms.TermsStatus;
import com.fintrack.application.user.SyncAuthenticatedUser;
import com.fintrack.domain.user.User;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Chamado no login: cadastra o usuário no primeiro acesso e devolve seus dados e a situação dos termos.
 * Estas rotas não usam {@code @CurrentUser}, que exige os termos aceitos: são justamente as que permitem
 * consultá-los e aceitá-los.
 */
@RestController
@RequestMapping("/api/v1/me")
public class MeController {

    public record MeResponse(String id, String email, String name, String image, TermsStatus terms) {
    }

    /**
     * {@code ipAddress} e {@code userAgent} são do navegador do usuário, repassados pelo servidor do
     * front-end: a requisição chega ao backend vinda do servidor Next.js, não do navegador.
     */
    public record AcceptTermsRequest(String version, String ipAddress, String userAgent) {
    }

    private final SyncAuthenticatedUser syncAuthenticatedUser;
    private final AcceptTerms acceptTerms;

    public MeController(SyncAuthenticatedUser syncAuthenticatedUser, AcceptTerms acceptTerms) {
        this.syncAuthenticatedUser = syncAuthenticatedUser;
        this.acceptTerms = acceptTerms;
    }

    @GetMapping
    public MeResponse me(@AuthenticationPrincipal Jwt jwt) {
        User user = sync(jwt);
        return new MeResponse(user.id(), user.email(), user.name(), user.image(), TermsStatus.of(user));
    }

    @PostMapping("/terms")
    public TermsStatus acceptTerms(@AuthenticationPrincipal Jwt jwt, @RequestBody AcceptTermsRequest request) {
        User user = sync(jwt);
        return acceptTerms.execute(user.id(), request.version(), request.ipAddress(), request.userAgent());
    }

    private User sync(Jwt jwt) {
        return syncAuthenticatedUser.execute(jwt.getSubject(), jwt.getClaimAsString("name"),
                jwt.getClaimAsString("picture"));
    }
}
