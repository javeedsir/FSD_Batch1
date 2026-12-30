package com.hexaware.lms.entity;

import java.sql.Timestamp;
import jakarta.persistence.*;

@Entity
@Table(name = "reservations")
public class Reservation {
	
	public Reservation() {}
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "reservation_id")
	private int reservationId;
	
	@Column(name = "reservation_date")
	private Timestamp reservationDate;
	
	@Enumerated(EnumType.STRING)
	@Column(name = "status")
	private ReservationStatus status;
	
	@ManyToOne
	@JoinColumn(name="user_id")
	private User user;
	
	@ManyToOne
	@JoinColumn(name="book_id")
	private Book book;
	
	public Reservation(int reservationId, User user, Book book, Timestamp reservationDate, ReservationStatus status) {
		super();
		this.reservationId = reservationId;
		this.user = user;
		this.book = book;
		this.reservationDate = reservationDate;
		this.status = status;
	}
	public int getReservationId() {
		return reservationId;
	}
	public void setReservationId(int reservationId) {
		this.reservationId = reservationId;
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
	public Timestamp getReservationDate() {
		return reservationDate;
	}
	public void setReservationDate(Timestamp reservationDate) {
		this.reservationDate = reservationDate;
	}
	public ReservationStatus getStatus() {
		return status;
	}
	public void setStatus(ReservationStatus status) {
		this.status = status;
	}
	@Override
	public String toString() {
		return "Reservation [reservationId=" + reservationId + ", userId=" + user + ", bookId=" + book
				+ ", reservationDate=" + reservationDate + ", status=" + status + "]";
	}
	
	
}
