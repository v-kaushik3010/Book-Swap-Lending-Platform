package com.bookswap.service;

import com.bookswap.dto.BookRequestCreateDTO;
import com.bookswap.dto.BookRequestDTO;
import com.bookswap.entity.*;
import com.bookswap.repository.*;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@AllArgsConstructor
public class BookRequestService {

    private final BookRequestRepository bookRequestRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final ModelMapper modelMapper;

    public BookRequestDTO createBookRequest(BookRequestCreateDTO requestDTO, String requesterEmail) {
        Book book = bookRepository.findById(requestDTO.getBookId())
                .orElseThrow(() -> new RuntimeException("Book not found"));

        User requester = userRepository.findByEmail(requesterEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        BookRequest bookRequest = BookRequest.builder()
                .book(book)
                .requester(requester)
                .bookOwner(book.getOwner())
                .requestType(BookRequest.RequestType.valueOf(requestDTO.getRequestType()))
                .message(requestDTO.getMessage())
                .status(BookRequest.RequestStatus.PENDING)
                .build();

        if (requestDTO.getBorrowDays() != null && requestDTO.getBorrowDays() > 0) {
            bookRequest.setBorrowStartDate(LocalDateTime.now());
            bookRequest.setBorrowEndDate(LocalDateTime.now().plusDays(requestDTO.getBorrowDays()));
        }

        bookRequest = bookRequestRepository.save(bookRequest);

        // Send notification to book owner
        notificationService.createNotification(
                book.getOwner(),
                requestDTO.getRequestType() + " Request",
                requester.getFirstName() + " requested to " + requestDTO.getRequestType().toLowerCase() + " your book: " + book.getTitle(),
                Notification.NotificationType.valueOf(requestDTO.getRequestType() + "_REQUEST"),
                bookRequest.getId()
        );

        return modelMapper.map(bookRequest, BookRequestDTO.class);
    }

    public BookRequestDTO approveRequest(String requestId) {
        BookRequest bookRequest = bookRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        bookRequest.setStatus(BookRequest.RequestStatus.APPROVED);
        bookRequest = bookRequestRepository.save(bookRequest);

        // Update book availability
        bookRequest.getBook().setAvailability(Book.BookAvailability.LENT);
        bookRepository.save(bookRequest.getBook());

        // Send notification
        notificationService.createNotification(
                bookRequest.getRequester(),
                "Request Approved",
                bookRequest.getBookOwner().getFirstName() + " approved your " + bookRequest.getRequestType() + " request for " + bookRequest.getBook().getTitle(),
                Notification.NotificationType.REQUEST_APPROVED,
                requestId
        );

        return modelMapper.map(bookRequest, BookRequestDTO.class);
    }

    public BookRequestDTO rejectRequest(String requestId) {
        BookRequest bookRequest = bookRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        bookRequest.setStatus(BookRequest.RequestStatus.REJECTED);
        bookRequest = bookRequestRepository.save(bookRequest);

        // Send notification
        notificationService.createNotification(
                bookRequest.getRequester(),
                "Request Rejected",
                bookRequest.getBookOwner().getFirstName() + " rejected your " + bookRequest.getRequestType() + " request",
                Notification.NotificationType.REQUEST_REJECTED,
                requestId
        );

        return modelMapper.map(bookRequest, BookRequestDTO.class);
    }

    public BookRequestDTO returnBook(String requestId) {
        BookRequest bookRequest = bookRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        bookRequest.setStatus(BookRequest.RequestStatus.RETURNED);
        bookRequest.setBorrowReturnDate(LocalDateTime.now());
        bookRequest = bookRequestRepository.save(bookRequest);

        // Update book availability
        bookRequest.getBook().setAvailability(Book.BookAvailability.AVAILABLE);
        bookRepository.save(bookRequest.getBook());

        // Send notification
        notificationService.createNotification(
                bookRequest.getBookOwner(),
                "Book Returned",
                bookRequest.getRequester().getFirstName() + " returned your book: " + bookRequest.getBook().getTitle(),
                Notification.NotificationType.BOOK_RETURNED,
                requestId
        );

        return modelMapper.map(bookRequest, BookRequestDTO.class);
    }

    public List<BookRequestDTO> getUserRequests(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return bookRequestRepository.findByRequesterId(user.getId())
                .stream()
                .map(req -> modelMapper.map(req, BookRequestDTO.class))
                .collect(Collectors.toList());
    }

    public List<BookRequestDTO> getOwnerRequests(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return bookRequestRepository.findByBookOwnerId(user.getId())
                .stream()
                .map(req -> modelMapper.map(req, BookRequestDTO.class))
                .collect(Collectors.toList());
    }

    public BookRequestDTO getRequest(String requestId) {
        BookRequest bookRequest = bookRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));
        return modelMapper.map(bookRequest, BookRequestDTO.class);
    }
}
