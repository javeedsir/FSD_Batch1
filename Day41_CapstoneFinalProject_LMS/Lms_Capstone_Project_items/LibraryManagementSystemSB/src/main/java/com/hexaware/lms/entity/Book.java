package com.hexaware.lms.entity;

import jakarta.persistence.*;
import java.util.List;

import java.sql.Date;

@Entity
@Table(name = "books")
public class Book {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "book_id")
	private int bookId;
	
	@Column(name = "title")
	private String title;
	
	@Column(name = "author")
	private String author;
	
	@Column(name = "isbn")
	private String isbn;
	
	@Column(name = "publisher_name")
	private String publisherName;
	
	@Column(name = "publication_date")
	private Date publicationDate;
	
	@Column(name = "edition")
	private String edition;
	
	@Column(name = "language")
	private String language;
	
	@Column(name = "number_of_pages")
	private int numberOfPages;
	
	@Column(name = "cost")
	private double cost;
	
	@Column(name = "description")
	private String description;
	
	@Column(name = "available_quantity")
	private int availableQuantity;
	
	@ManyToOne
	@JoinColumn(name="category_id")
	private Category category;
	
	@OneToMany(mappedBy="book")
	private List<BorrowRecord> borrowRecords;
	
	@OneToMany(mappedBy="book")
	private List<Reservation> reservations;
	
	public Book() {}

	public Book(int bookId, String title, String author, String isbn, String publisherName, Date publicationDate,
			String edition, String language, int numberOfPages, double cost, String description, int availableQuantity,
			Category category) {
		super();
		this.bookId = bookId;
		this.title = title;
		this.author = author;
		this.isbn = isbn;
		this.publisherName = publisherName;
		this.publicationDate = publicationDate;
		this.edition = edition;
		this.language = language;
		this.numberOfPages = numberOfPages;
		this.cost = cost;
		this.description = description;
		this.availableQuantity = availableQuantity;
		this.category = category;
	}

	public int getBookId() {
		return bookId;
	}

	public void setBookId(int bookId) {
		this.bookId = bookId;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getAuthor() {
		return author;
	}

	public void setAuthor(String author) {
		this.author = author;
	}

	public String getIsbn() {
		return isbn;
	}

	public void setIsbn(String isbn) {
		this.isbn = isbn;
	}

	public String getPublisherName() {
		return publisherName;
	}

	public void setPublisherName(String publisherName) {
		this.publisherName = publisherName;
	}

	public Date getPublicationDate() {
		return publicationDate;
	}

	public void setPublicationDate(Date publicationDate) {
		this.publicationDate = publicationDate;
	}

	public String getEdition() {
		return edition;
	}

	public void setEdition(String edition) {
		this.edition = edition;
	}

	public String getLanguage() {
		return language;
	}

	public void setLanguage(String language) {
		this.language = language;
	}

	public int getNumberOfPages() {
		return numberOfPages;
	}

	public void setNumberOfPages(int numberOfPages) {
		this.numberOfPages = numberOfPages;
	}

	public double getCost() {
		return cost;
	}

	public void setCost(double cost) {
		this.cost = cost;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public int getAvailableQuantity() {
		return availableQuantity;
	}

	public void setAvailableQuantity(int availableQuantity) {
		this.availableQuantity = availableQuantity;
	}

	public Category getCategory() {
		return category;
	}

	public void setCategory(Category category) {
		this.category = category;
	}

	@Override
	public String toString() {
		return "Book [bookId=" + bookId + ", title=" + title + ", author=" + author + ", isbn=" + isbn
				+ ", publisherName=" + publisherName + ", publicationDate=" + publicationDate + ", edition=" + edition
				+ ", language=" + language + ", numberOfPages=" + numberOfPages + ", cost=" + cost + ", description="
				+ description + ", availableQuantity=" + availableQuantity + ", categoryId=" + category + "]";
	}		
}