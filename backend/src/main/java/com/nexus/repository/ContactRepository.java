package com.nexus.repository;

import com.nexus.entity.Contact;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface ContactRepository extends JpaRepository<Contact, Long> {
    @Query("""
            select c from Contact c
            where c.user.id = :userId
              and c.deletedAt is null
              and (
                :search is null
                or lower(coalesce(c.firstName, '')) like lower(concat('%', :search, '%'))
                or lower(coalesce(c.lastName, '')) like lower(concat('%', :search, '%'))
                or lower(coalesce(c.company, '')) like lower(concat('%', :search, '%'))
                or exists (
                    select 1 from ContactEmail ce
                    where ce.contact = c and lower(ce.value) like lower(concat('%', :search, '%'))
                )
                or exists (
                    select 1 from ContactPhone cp
                    where cp.contact = c and lower(cp.value) like lower(concat('%', :search, '%'))
                )
              )
              and (:favorite is null or c.favorite = :favorite)
            """)
    Page<Contact> search(@Param("userId") Long userId,
                         @Param("search") String search,
                         @Param("favorite") Boolean favorite,
                         Pageable pageable);

    Optional<Contact> findByIdAndUserIdAndDeletedAtIsNull(Long id, Long userId);
}
