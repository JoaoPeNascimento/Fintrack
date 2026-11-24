package com.fintrack.application.terms;

import com.fintrack.application.InMemoryRepositories;
import com.fintrack.domain.shared.ValidationException;
import com.fintrack.domain.terms.TermsAcceptance;
import com.fintrack.domain.terms.TermsOfUse;
import com.fintrack.domain.user.User;
import org.junit.jupiter.api.Test;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class AcceptTermsTest {

    private static final Instant NOW = Instant.parse("2026-11-24T15:30:00Z");

    private final InMemoryRepositories.Users users = new InMemoryRepositories.Users();
    private final InMemoryRepositories.TermsAcceptances acceptances = new InMemoryRepositories.TermsAcceptances();
    private final AcceptTerms acceptTerms = new AcceptTerms(users, acceptances, Clock.fixed(NOW, ZoneOffset.UTC));

    @Test
    void newUserHasNotAcceptedTheTerms() {
        User user = users.add("u1", "a@x.com", "A");

        TermsStatus status = TermsStatus.of(user);

        assertThat(status.accepted()).isFalse();
        assertThat(status.currentVersion()).isEqualTo(TermsOfUse.CURRENT_VERSION);
        assertThat(status.acceptedVersion()).isNull();
    }

    @Test
    void recordsAcceptanceWithEvidenceAndMarksUser() {
        users.add("u1", "a@x.com", "A");

        TermsStatus status = acceptTerms.execute("u1", TermsOfUse.CURRENT_VERSION, " 200.1.2.3 ", "Mozilla/5.0");

        assertThat(status.accepted()).isTrue();
        assertThat(status.acceptedAt()).isEqualTo(NOW);
        User user = users.findById("u1").orElseThrow();
        assertThat(user.hasAccepted(TermsOfUse.CURRENT_VERSION)).isTrue();
        assertThat(user.termsAcceptedAt()).isEqualTo(NOW);
        assertThat(acceptances.findAllByUser("u1"))
                .singleElement()
                .satisfies(a -> {
                    assertThat(a.termsVersion()).isEqualTo(TermsOfUse.CURRENT_VERSION);
                    assertThat(a.acceptedAt()).isEqualTo(NOW);
                    assertThat(a.ipAddress()).isEqualTo("200.1.2.3");
                    assertThat(a.userAgent()).isEqualTo("Mozilla/5.0");
                });
    }

    @Test
    void rejectsOutdatedVersion() {
        users.add("u1", "a@x.com", "A");

        assertThatThrownBy(() -> acceptTerms.execute("u1", "2000-01-01", null, null))
                .isInstanceOf(ValidationException.class);
        assertThat(acceptances.findAllByUser("u1")).isEmpty();
        assertThat(users.findById("u1").orElseThrow().acceptedTermsVersion()).isNull();
    }

    @Test
    void acceptingAgainKeepsTheHistory() {
        users.add("u1", "a@x.com", "A");

        acceptTerms.execute("u1", TermsOfUse.CURRENT_VERSION, null, null);
        acceptTerms.execute("u1", TermsOfUse.CURRENT_VERSION, null, null);

        assertThat(acceptances.findAllByUser("u1")).hasSize(2);
    }

    @Test
    void truncatesOversizedUserAgent() {
        TermsAcceptance a = TermsAcceptance.record("u1", "v", NOW, "", "x".repeat(2000));

        assertThat(a.ipAddress()).isNull();
        assertThat(a.userAgent()).hasSize(512);
    }
}
