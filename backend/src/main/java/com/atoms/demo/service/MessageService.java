package com.atoms.demo.service;

import com.atoms.demo.dto.MessageDTO;
import com.atoms.demo.model.Conversation;
import com.atoms.demo.model.Message;
import com.atoms.demo.model.User;
import com.atoms.demo.repository.ConversationRepository;
import com.atoms.demo.repository.MessageRepository;
import com.atoms.demo.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MessageService {

    private final MessageRepository messageRepository;
    private final ConversationRepository conversationRepository;
    private final UserRepository userRepository;

    public MessageService(MessageRepository messageRepository,
                         ConversationRepository conversationRepository,
                         UserRepository userRepository) {
        this.messageRepository = messageRepository;
        this.conversationRepository = conversationRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public MessageDTO saveMessage(MessageDTO messageDTO) {
        Message message = new Message();
        message.setContent(messageDTO.getContent());
        message.setMessageType(messageDTO.getMessageType());

        // Set conversation
        Conversation conversation = conversationRepository.findById(messageDTO.getConversationId())
                .orElseThrow(() -> new EntityNotFoundException("Conversation not found with id: " + messageDTO.getConversationId()));
        message.setConversation(conversation);

        // Set sender if it's a user message
        if (messageDTO.getMessageType() == Message.MessageType.USER && messageDTO.getSenderId() != null) {
            User sender = userRepository.findById(messageDTO.getSenderId())
                    .orElseThrow(() -> new EntityNotFoundException("User not found with id: " + messageDTO.getSenderId()));
            message.setSender(sender);
        }

        Message savedMessage = messageRepository.save(message);
        return convertToDTO(savedMessage);
    }

    public List<MessageDTO> getMessagesByConversation(Long conversationId) {
        return messageRepository.findByConversationIdOrderByCreatedAtAsc(conversationId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private MessageDTO convertToDTO(Message message) {
        MessageDTO dto = new MessageDTO();
        dto.setId(message.getId());
        dto.setContent(message.getContent());
        dto.setMessageType(message.getMessageType());
        dto.setConversationId(message.getConversation().getId());
        dto.setCreatedAt(message.getCreatedAt());

        if (message.getSender() != null) {
            dto.setSenderId(message.getSender().getId());
            dto.setSenderUsername(message.getSender().getUsername());
        }

        return dto;
    }
}