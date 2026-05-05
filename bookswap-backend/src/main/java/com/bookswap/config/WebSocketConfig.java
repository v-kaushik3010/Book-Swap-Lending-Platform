package com.bookswap.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;
import org.springframework.web.socket.handler.TextWebSocketHandler;

@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        registry.addHandler(notificationWebSocketHandler(), "/ws/notifications")
                .setAllowedOrigins("*");
    }

    @Bean
    public TextWebSocketHandler notificationWebSocketHandler() {
        return new NotificationWebSocketHandler();
    }

    private static class NotificationWebSocketHandler extends TextWebSocketHandler {
        @Override
        public void afterConnectionEstablished(org.springframework.web.socket.WebSocketSession session) {
            // Handle WebSocket connection
        }
    }
}
