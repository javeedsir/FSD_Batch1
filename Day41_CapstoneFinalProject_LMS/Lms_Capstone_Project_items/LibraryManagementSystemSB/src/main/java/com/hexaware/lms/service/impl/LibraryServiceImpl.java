package com.hexaware.lms.service.impl;

import org.slf4j.LoggerFactory;
import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.hexaware.lms.entity.*;
import com.hexaware.lms.exception.*;
import com.hexaware.lms.repository.*;
import com.hexaware.lms.service.ILibraryService;
import java.util.List;
import java.sql.Date;
import java.sql.Timestamp;
import java.time.LocalDate;

@Service
public class LibraryServiceImpl implements ILibraryService {
	
	private static final Logger logger = LoggerFactory.getLogger(LibraryServiceImpl.class);

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BorrowRecordRepository borrowRecordRepository;

    @Autowired
    private ReservationRepository reservationRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Override
    public Book addBook(Book book) {
    	logger.info("Adding book : {}",book.getTitle());
        return bookRepository.save(book);
    }

    @Override
    public Book updateBook(Book book) {
        return bookRepository.save(book);
    }

    @Override
    public void deleteBook(int bookId) {
    	logger.info("Deleting book...");
    	logger.error("Book not found with id{}", bookId);
        bookRepository.deleteById(bookId);
    }

    @Override
    public Book viewBookById(int bookId) {
        return bookRepository.findById(bookId)
                .orElseThrow(() ->
                        new BookNotFoundException("Book with ID " + bookId + " not found"));
    }

    @Override
    public List<Book> viewAllBooks() {
    	logger.info("Fetching all books.");
        return bookRepository.findAll();
    }

	@Override
	public User addUser(User user) {
		return userRepository.save(user);
	}
	
	@Override
	public List<User>  viewAllUsers() {
		return userRepository.findAll();
	}

	@Override
	public User viewUserById(int userId) {
	    return userRepository.findById(userId)
	            .orElseThrow(() ->
	                    new UserNotFoundException("User with ID " + userId + " not found"));
	}
	
	@Override
	public User updateUser(User user) {
	    return userRepository.save(user);
	}

	@Override
	public void deleteUser(int userId) {
	    userRepository.deleteById(userId);
	}

	@Override
	public BorrowRecord borrowBook(BorrowRecord borrowRecord) {

	    int bookId = borrowRecord.getBook().getBookId();

	    Book book = bookRepository.findById(bookId)
	            .orElseThrow(() -> new RuntimeException("Book not found"));

	    boolean alreadyBorrowed =
	            borrowRecordRepository.existsByUserUserIdAndBookBookIdAndStatus(
	                    borrowRecord.getUser().getUserId(),
	                    bookId,
	                    BorrowStatus.BORROWED
	            );

	    if(alreadyBorrowed) {
	        throw new RuntimeException("You have already borrowed this book.");
	    }
	    
	    if(book.getAvailableQuantity() <= 0) {
	        throw new RuntimeException("Book is not available");
	    }

	    // Reduce available quantity
	    book.setAvailableQuantity(book.getAvailableQuantity() - 1);

	    bookRepository.save(book);


	    // Set borrow details
	    borrowRecord.setBook(book);

	    borrowRecord.setBorrowDate(
	            Date.valueOf(LocalDate.now())
	    );

	    borrowRecord.setDueDate(
	            Date.valueOf(LocalDate.now().plusDays(14))
	    );

	    borrowRecord.setStatus(BorrowStatus.BORROWED);

	    borrowRecord.setFineAmount(0);


	    return borrowRecordRepository.save(borrowRecord);
	}

	@Override
	public BorrowRecord returnBook(int borrowId) {

	    BorrowRecord record = borrowRecordRepository.findById(borrowId)
	            .orElseThrow(() -> new RuntimeException("Borrow record not found"));


	    Book book = record.getBook();

	    // Increase quantity back
	    book.setAvailableQuantity(
	            book.getAvailableQuantity() + 1
	    );

	    bookRepository.save(book);


	    record.setReturnDate(
	            Date.valueOf(LocalDate.now())
	    );

	    record.setStatus(BorrowStatus.RETURNED);


	    return borrowRecordRepository.save(record);
	}
	
	@Override
	public List<BorrowRecord> getBorrowHistory(int userId) {

	    return borrowRecordRepository.findByUserUserId(userId);

	}
	
	@Override
	public List<BorrowRecord> viewAllBorrowRecords() {

	    return borrowRecordRepository.findAll();

	}

	@Override
	public Reservation reserveBook(Reservation reservation) {

	    Book book = bookRepository.findById(
	            reservation.getBook().getBookId())
	            .orElseThrow(() -> new RuntimeException("Book not found"));

	    if (book.getAvailableQuantity() > 0) {
	        throw new RuntimeException(
	                "Book is available. Reservation is not allowed.");
	    }

	    reservationRepository
	            .findByUserUserIdAndBookBookIdAndStatus(
	                    reservation.getUser().getUserId(),
	                    book.getBookId(),
	                    ReservationStatus.PENDING)
	            .ifPresent(r -> {
	                throw new RuntimeException(
	                        "You have already reserved this book.");
	            });

	    reservation.setBook(book);
	    reservation.setReservationDate(
	            new Timestamp(System.currentTimeMillis()));
	    reservation.setStatus(ReservationStatus.PENDING);

	    return reservationRepository.save(reservation);
	}
	
	@Override
	public List<Reservation> getReservationsByUser(int userId) {
	    return reservationRepository.findByUserUserId(userId);
	}
	
	@Override
	public Reservation cancelReservation(int reservationId) {

	    Reservation reservation = reservationRepository.findById(reservationId)
	            .orElseThrow(() -> new RuntimeException("Reservation not found"));

	    if (reservation.getStatus() != ReservationStatus.PENDING) {
	        throw new RuntimeException("Only pending reservations can be cancelled.");
	    }

	    reservation.setStatus(ReservationStatus.CANCELLED);

	    return reservationRepository.save(reservation);
	}
	
	@Override
	public List<Reservation> getAllReservations() {
	    return reservationRepository.findAll();
	}

	@Override
	public Category addCategory(Category category) {
		return categoryRepository.save(category);
	}

	@Override
	public Category updateCategory(Category category) {
		return categoryRepository.save(category);
	}

	@Override
	public void deleteCategory(int categoryId) {
		categoryRepository.deleteById(categoryId);
	}

	@Override
	public Category viewCategoryById(int categoryId) {
	    return categoryRepository.findById(categoryId)
	            .orElseThrow(() ->
	                    new CategoryNotFoundException(
	                            "Category with ID " + categoryId + " not found"));
	}

	@Override
	public List<Category> viewAllCategories() {
		return categoryRepository.findAll();
	}

}