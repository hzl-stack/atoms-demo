package com.atoms.demo.controller;

import com.atoms.demo.dto.MessageDTO;
import com.atoms.demo.service.ConversationService;
import com.atoms.demo.service.MessageService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController {

    private final ConversationService conversationService;
    private final MessageService messageService;

    public ConversationController(ConversationService conversationService, MessageService messageService) {
        this.conversationService = conversationService;
        this.messageService = messageService;
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> createConversation(@RequestBody Map<String, Object> request) {
        String title = (String) request.get("title");
        Long projectId = Long.valueOf(request.get("projectId").toString());
        return ResponseEntity.ok(conversationService.createConversation(title, projectId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> getConversation(@PathVariable Long id) {
        return ResponseEntity.ok(conversationService.getConversationById(id));
    }

    @GetMapping("/{id}/messages")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<MessageDTO>> getConversationMessages(@PathVariable Long id) {
        return ResponseEntity.ok(messageService.getMessagesByConversation(id));
    }

    @GetMapping("/project/{projectId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> getConversationsByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(conversationService.getConversationsByProject(projectId));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> deleteConversation(@PathVariable Long id) {
        conversationService.deleteConversation(id);
        return ResponseEntity.ok().build();
    }
}