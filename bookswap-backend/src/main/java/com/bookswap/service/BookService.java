package com.bookswap.service;

import com.bookswap.dto.BookCreateDTO;
import com.bookswap.dto.BookDTO;
import com.bookswap.entity.Book;
import com.bookswap.entity.User;
import com.bookswap.repository.BookRepository;
import com.bookswap.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@AllArgsConstructor
public class BookService {

    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    public BookDTO addBook(BookCreateDTO bookCreateDTO, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Book book = Book.builder()
                .title(bookCreateDTO.getTitle())
                .author(bookCreateDTO.getAuthor())
                .description(bookCreateDTO.getDescription())
                .isbn(bookCreateDTO.getIsbn())
                .genre(bookCreateDTO.getGenre())
                .coverImageUrl(bookCreateDTO.getCoverImageUrl())
                .publishYear(bookCreateDTO.getPublishYear())
                .condition(Book.BookCondition.valueOf(bookCreateDTO.getCondition()))
                .owner(user)
                .location(bookCreateDTO.getLocation())
                .build();

        book = bookRepository.save(book);
        return modelMapper.map(book, BookDTO.class);
    }

    public BookDTO getBook(String bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));
        return modelMapper.map(book, BookDTO.class);
    }

    public Page<BookDTO> searchBooks(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return bookRepository.searchBooks(query, pageable)
                .map(book -> modelMapper.map(book, BookDTO.class));
    }

    public Page<BookDTO> filterByGenre(String genre, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return bookRepository.findByGenre(genre, pageable)
                .map(book -> modelMapper.map(book, BookDTO.class));
    }

    public Page<BookDTO> filterByLocation(String location, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return bookRepository.findByLocation(location, pageable)
                .map(book -> modelMapper.map(book, BookDTO.class));
    }

    public List<BookDTO> getUserBooks(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return bookRepository.findByOwnerId(user.getId())
                .stream()
                .map(book -> modelMapper.map(book, BookDTO.class))
                .collect(Collectors.toList());
    }

    public BookDTO updateBook(String bookId, BookCreateDTO bookCreateDTO) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        book.setTitle(bookCreateDTO.getTitle());
        book.setAuthor(bookCreateDTO.getAuthor());
        book.setDescription(bookCreateDTO.getDescription());
        book.setIsbn(bookCreateDTO.getIsbn());
        book.setGenre(bookCreateDTO.getGenre());
        book.setPublishYear(bookCreateDTO.getPublishYear());
        book.setCondition(Book.BookCondition.valueOf(bookCreateDTO.getCondition()));
        book.setLocation(bookCreateDTO.getLocation());

        book = bookRepository.save(book);
        return modelMapper.map(book, BookDTO.class);
    }

    public void deleteBook(String bookId) {
        if (!bookRepository.existsById(bookId)) {
            throw new RuntimeException("Book not found");
        }
        bookRepository.deleteById(bookId);
    }

    public BookDTO updateBookAvailability(String bookId, String availability) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));
        book.setAvailability(Book.BookAvailability.valueOf(availability));
        book = bookRepository.save(book);
        return modelMapper.map(book, BookDTO.class);
    }
}
