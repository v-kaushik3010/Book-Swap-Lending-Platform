package com.bookswap.controller;

import com.bookswap.dto.BookRequestCreateDTO;
import com.bookswap.dto.BookRequestDTO;
import com.bookswap.service.BookRequestService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@AllArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class BookRequestController {

    private final BookRequestService bookRequestService;

    @PostMapping
    public ResponseEntity<BookRequestDTO> createRequest(@RequestBody BookRequestCreateDTO requestDTO) {
        String requesterEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        BookRequestDTO booRequestDTO = bookRequestService.createBookRequest(requestDTO, requesterEmail);
        return ResponseEntity.status(HttpStatus.CREATED).body(booRequestDTO);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookRequestDTO> getRequest(@PathVariable String id) {
        BookRequestDTO requestDTO = bookRequestService.getRequest(id);
        return ResponseEntity.ok(requestDTO);
    }

    @GetMapping("/my-requests")
    public ResponseEntity<List<BookRequestDTO>> getMyRequests() {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        List<BookRequestDTO> requests = bookRequestService.getUserRequests(userEmail);
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/owner-requests")
    public ResponseEntity<List<BookRequestDTO>> getOwnerRequests() {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        List<BookRequestDTO> requests = bookRequestService.getOwnerRequests(userEmail);
        return ResponseEntity.ok(requests);
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<BookRequestDTO> approveRequest(@PathVariable String id) {
        BookRequestDTO requestDTO = bookRequestService.approveRequest(id);
        return ResponseEntity.ok(requestDTO);
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<BookRequestDTO> rejectRequest(@PathVariable String id) {
        BookRequestDTO requestDTO = bookRequestService.rejectRequest(id);
        return ResponseEntity.ok(requestDTO);
    }

    @PutMapping("/{id}/return")
    public ResponseEntity<BookRequestDTO> returnBook(@PathVariable String id) {
        BookRequestDTO requestDTO = bookRequestService.returnBook(id);
        return ResponseEntity.ok(requestDTO);
    }
}
