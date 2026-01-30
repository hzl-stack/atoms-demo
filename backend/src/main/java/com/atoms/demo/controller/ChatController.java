package com.atoms.demo.controller;

import com.atoms.demo.dto.MessageDTO;
import com.atoms.demo.model.Message;
import com.atoms.demo.service.MessageService;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

    private final MessageService messageService;

    public ChatController(MessageService messageService) {
        this.messageService = messageService;
    }

    @MessageMapping("/chat.sendMessage/{conversationId}")
    @SendTo("/topic/conversation/{conversationId}")
    public MessageDTO sendMessage(@DestinationVariable Long conversationId,
                                 @Payload MessageDTO messageDTO,
                                 SimpMessageHeaderAccessor headerAccessor) {
        // Extract user details from the session
        String username = (String) headerAccessor.getSessionAttributes().get("username");
        Long userId = (Long) headerAccessor.getSessionAttributes().get("userId");

        // Set the sender info
        messageDTO.setSenderUsername(username);
        messageDTO.setSenderId(userId);
        messageDTO.setConversationId(conversationId);
        messageDTO.setMessageType(Message.MessageType.USER);

        // Save the message
        return messageService.saveMessage(messageDTO);
    }

    @MessageMapping("/chat.aiMessage/{conversationId}")
    @SendTo("/topic/conversation/{conversationId}")
    public MessageDTO sendAiMessage(@DestinationVariable Long conversationId,
                                   @Payload MessageDTO messageDTO) {
        messageDTO.setConversationId(conversationId);
        messageDTO.setMessageType(Message.MessageType.AI);

        // Save the AI message
        return messageService.saveMessage(messageDTO);
    }

    @MessageMapping("/chat.join/{conversationId}")
    @SendTo("/topic/conversation/{conversationId}")
    public MessageDTO addUser(@DestinationVariable Long conversationId,
                             @Payload MessageDTO messageDTO,
                             SimpMessageHeaderAccessor headerAccessor) {
        // Add user to the websocket session
        headerAccessor.getSessionAttributes().put("username", messageDTO.getSenderUsername());
        headerAccessor.getSessionAttributes().put("userId", messageDTO.getSenderId());
        headerAccessor.getSessionAttributes().put("conversationId", conversationId);

        messageDTO.setMessageType(Message.MessageType.SYSTEM);
        messageDTO.setContent(messageDTO.getSenderUsername() + " joined the conversation");

        return messageService.saveMessage(messageDTO);
    }
}