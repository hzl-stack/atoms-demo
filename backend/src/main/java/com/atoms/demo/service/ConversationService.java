package com.atoms.demo.service;

import com.atoms.demo.dto.ConversationDTO;
import com.atoms.demo.model.Conversation;
import com.atoms.demo.model.Project;
import com.atoms.demo.repository.ConversationRepository;
import com.atoms.demo.repository.ProjectRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ConversationService {

    private final ConversationRepository conversationRepository;
    private final ProjectRepository projectRepository;

    public ConversationService(ConversationRepository conversationRepository, ProjectRepository projectRepository) {
        this.conversationRepository = conversationRepository;
        this.projectRepository = projectRepository;
    }

    @Transactional
    public ConversationDTO createConversation(String title, Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new EntityNotFoundException("Project not found with id: " + projectId));

        Conversation conversation = new Conversation();
        conversation.setTitle(title);
        conversation.setProject(project);

        Conversation savedConversation = conversationRepository.save(conversation);
        return convertToDTO(savedConversation);
    }

    public ConversationDTO getConversationById(Long id) {
        Conversation conversation = conversationRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Conversation not found with id: " + id));
        return convertToDTO(conversation);
    }

    public List<ConversationDTO> getConversationsByProject(Long projectId) {
        return conversationRepository.findByProjectId(projectId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public void deleteConversation(Long id) {
        if (!conversationRepository.existsById(id)) {
            throw new EntityNotFoundException("Conversation not found with id: " + id);
        }
        conversationRepository.deleteById(id);
    }

    private ConversationDTO convertToDTO(Conversation conversation) {
        ConversationDTO dto = new ConversationDTO();
        dto.setId(conversation.getId());
        dto.setTitle(conversation.getTitle());
        dto.setProjectId(conversation.getProject().getId());
        dto.setCreatedAt(conversation.getCreatedAt());
        dto.setUpdatedAt(conversation.getUpdatedAt());
        return dto;
    }
}