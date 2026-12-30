package com.hexaware.lms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.hexaware.lms.entity.Book;

public interface BookRepository extends JpaRepository<Book, Integer>{

}
