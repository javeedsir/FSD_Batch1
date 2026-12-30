package com.hexaware.lms.entity;

import jakarta.persistence.*;

import java.sql.Date;

@Entity
@Table(name = "borrow_records")
public class BorrowRecord {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "borrow_id")
	private int borrowId;
	
	@ManyToOne
	@JoinColumn(name = "user_id")
	private User user;
	
	@ManyToOne
	@JoinColumn(name = "book_id")
	private Book book;
	
	@Column(name = "borrow_date")
	private Date borrowDate;
	
	@Column(name = "due_date")
	private Date dueDate;
	
	@Column(name = "return_date")
	private Date returnDate;
	
	@Column(name = "fine_amount")
	private double fineAmount;
	
	@Enumerated(EnumType.STRING)
	@Column(name = "status")
	private BorrowStatus status;
		
	public BorrowRecord() {}
	
	public BorrowRecord(int borrowId, User user, Book book, Date borrowDate, Date dueDate, Date returnDate,
			double fineAmount, BorrowStatus status) {
		super();
		this.borrowId = borrowId;
		this.user = user;
		this.book = book;
		this.borrowDate = borrowDate;
		this.dueDate = dueDate;
		this.returnDate = returnDate;
		this.fineAmount = fineAmount;
		this.status = status;
	}
	public int getBorrowId() {
		return borrowId;
	}
	public void setBorrowId(int borrowId) {
		this.borrowId = borrowId;
	}
	public User getUser() {
		return user;
	}
	public void setUser(User user) {
		this.user = user;
	}
	public Book getBook() {
		return book;
	}
	public void setBook(Book book) {
		this.book = book;
	}
	public Date getBorrowDate() {
		return borrowDate;
	}
	public void setBorrowDate(Date borrowDate) {
		this.borrowDate = borrowDate;
	}
	public Date getDueDate() {
		return dueDate;
	}
	public void setDueDate(Date dueDate) {
		this.dueDate = dueDate;
	}
	public Date getReturnDate() {
		return returnDate;
	}
	public void setReturnDate(Date returnDate) {
		this.returnDate = returnDate;
	}
	public double getFineAmount() {
		return fineAmount;
	}
	public void setFineAmount(double fineAmount) {
		this.fineAmount = fineAmount;
	}
	public BorrowStatus getStatus() {
		return status;
	}
	public void setStatus(BorrowStatus status) {
		this.status = status;
	}
	@Override
	public String toString() {
		return "BorrowRecord [borrowId=" + borrowId + ", userId=" + user + ", bookId=" + book + ", borrowDate="
				+ borrowDate + ", dueDate=" + dueDate + ", returnDate=" + returnDate + ", fineAmount=" + fineAmount
				+ ", status=" + status + "]";
	}
	
	
}
