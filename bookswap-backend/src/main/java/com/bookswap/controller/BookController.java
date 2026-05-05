package com.bookswap.controller;

import com.bookswap.dto.BookCreateDTO;
import com.bookswap.dto.BookDTO;
import com.bookswap.service.BookService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
@AllArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class BookController {

    private final BookService bookService;

    @PostMapping
    public ResponseEntity<BookDTO> addBook(@RequestBody BookCreateDTO bookCreateDTO) {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        BookDTO bookDTO = bookService.addBook(bookCreateDTO, userEmail);
        return ResponseEntity.status(HttpStatus.CREATED).body(bookDTO);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookDTO> getBook(@PathVariable String id) {
        BookDTO bookDTO = bookService.getBook(id);
        return ResponseEntity.ok(bookDTO);
    }

    @GetMapping
    public ResponseEntity<Page<BookDTO>> searchBooks(
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Page<BookDTO> books = bookService.searchBooks(q != null ? q : "", page, size);
        return ResponseEntity.ok(books);
    }

    @GetMapping("/filter/genre")
    public ResponseEntity<Page<BookDTO>> filterByGenre(
            @RequestParam String genre,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Page<BookDTO> books = bookService.filterByGenre(genre, page, size);
        return ResponseEntity.ok(books);
    }

    @GetMapping("/filter/location")
    public ResponseEntity<Page<BookDTO>> filterByLocation(
            @RequestParam String location,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Page<BookDTO> books = bookService.filterByLocation(location, page, size);
        return ResponseEntity.ok(books);
    }

    @GetMapping("/my-library")
    public ResponseEntity<List<BookDTO>> getMyBooks() {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        List<BookDTO> books = bookService.getUserBooks(userEmail);
        return ResponseEntity.ok(books);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BookDTO> updateBook(
            @PathVariable String id,
            @RequestBody BookCreateDTO bookCreateDTO) {
        BookDTO bookDTO = bookService.updateBook(id, bookCreateDTO);
        return ResponseEntity.ok(bookDTO);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable String id) {
        bookService.deleteBook(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/availability")
    public ResponseEntity<BookDTO> updateAvailability(
            @PathVariable String id,
            @RequestParam String availability) {
        BookDTO bookDTO = bookService.updateBookAvailability(id, availability);
        return ResponseEntity.ok(bookDTO);
    }
}
