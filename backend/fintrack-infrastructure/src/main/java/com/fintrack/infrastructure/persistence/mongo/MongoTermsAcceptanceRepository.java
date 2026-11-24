package com.fintrack.infrastructure.persistence.mongo;

import com.fintrack.domain.terms.TermsAcceptance;
import com.fintrack.domain.terms.TermsAcceptanceRepository;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

import static org.springframework.data.mongodb.core.query.Criteria.where;
import static org.springframework.data.mongodb.core.query.Query.query;

@Repository
public class MongoTermsAcceptanceRepository implements TermsAcceptanceRepository {

    private final MongoTemplate mongo;

    public MongoTermsAcceptanceRepository(MongoTemplate mongo) {
        this.mongo = mongo;
    }

    /** Sempre insere: o histórico de aceites nunca é sobrescrito. */
    @Override
    public TermsAcceptance save(TermsAcceptance a) {
        TermsAcceptanceDocument saved = mongo.insert(new TermsAcceptanceDocument(MongoIds.newId(), a.userId(),
                a.termsVersion(), a.acceptedAt(), a.ipAddress(), a.userAgent()));
        return toDomain(saved);
    }

    @Override
    public List<TermsAcceptance> findAllByUser(String userId) {
        return mongo.find(query(where("userId").is(userId)).with(Sort.by(Sort.Direction.DESC, "acceptedAt")),
                        TermsAcceptanceDocument.class).stream()
                .map(MongoTermsAcceptanceRepository::toDomain)
                .toList();
    }

    private static TermsAcceptance toDomain(TermsAcceptanceDocument d) {
        return new TermsAcceptance(d.id(), d.userId(), d.termsVersion(), d.acceptedAt(), d.ipAddress(),
                d.userAgent());
    }
}
