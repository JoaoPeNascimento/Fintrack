package com.fintrack.infrastructure.persistence.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(TermsAcceptanceDocument.COLLECTION)
public record TermsAcceptanceDocument(@Id String id, String userId, String termsVersion, Instant acceptedAt,
                                      String ipAddress, String userAgent) {

    public static final String COLLECTION = "terms_acceptances";
}
