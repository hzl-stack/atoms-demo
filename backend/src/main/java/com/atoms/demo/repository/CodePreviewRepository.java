package com.atoms.demo.repository;

import com.atoms.demo.model.CodePreview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CodePreviewRepository extends JpaRepository<CodePreview, Long> {
    List<CodePreview> findByConversationId(Long conversationId);
}