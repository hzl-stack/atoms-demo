package com.atoms.demo.dto;

import com.atoms.demo.model.Message;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MessageDTO {
    private Long id;
    private String content;
    private Message.MessageType messageType;
    private Long senderId;
    private String senderUsername;
    private Long conversationId;
    private LocalDateTime createdAt;
}