package com.hexaware.lms.service;

import java.util.List;

import com.hexaware.lms.entity.*;

public interface ILibraryService {

    // Book Operations
    Book addBook(Book book);
    Book updateBook(Book book);
    void deleteBook(int bookId);
    Book viewBookById(int bookId);
    List<Book> viewAllBooks();

    // User Operations
    User addUser(User user);
    User viewUserById(int userId);
    List<User> viewAllUsers();
    User updateUser(User user);
    void deleteUser(int userId);

    // Borrow Operations
    BorrowRecord borrowBook(BorrowRecord borrowRecord);
    BorrowRecord returnBook(int borrowId);
    List<BorrowRecord> getBorrowHistory(int userId);
	List<BorrowRecord> viewAllBorrowRecords();
    
    // Reservation Operations
    Reservation reserveBook(Reservation reservation);
    List<Reservation> getReservationsByUser(int userId);
    Reservation cancelReservation(int reservationId);
	List<Reservation> getAllReservations();
    
 // Category Operations
    Category addCategory(Category category);
    Category updateCategory(Category category);
    void deleteCategory(int categoryId);
    Category viewCategoryById(int categoryId);
    List<Category> viewAllCategories();
}