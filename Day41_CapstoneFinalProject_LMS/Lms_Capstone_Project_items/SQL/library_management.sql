CREATE DATABASE library_management;

USE library_management;
SHOW TABLES;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    gender VARCHAR(10),
    phone_number VARCHAR(15),
    address VARCHAR(255),
    profile_image VARCHAR(255),
    role ENUM('ADMIN','USER') DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) UNIQUE NOT NULL,
    description VARCHAR(255)
);

CREATE TABLE books (
    book_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    author VARCHAR(100) NOT NULL,
    isbn VARCHAR(20) UNIQUE NOT NULL,
    publisher_name VARCHAR(100),
    publication_date DATE,
    edition VARCHAR(20),
    language VARCHAR(50),
    number_of_pages INT,
    cost DECIMAL(10,2),
    description TEXT,
    available_quantity INT DEFAULT 1,

    category_id INT,

    CONSTRAINT fk_book_category
    FOREIGN KEY(category_id)
    REFERENCES categories(category_id)
);

CREATE TABLE borrow_records (
    borrow_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,
    book_id INT NOT NULL,

    borrow_date DATE NOT NULL,
    due_date DATE NOT NULL,
    return_date DATE,

    fine_amount DECIMAL(10,2) DEFAULT 0,

    status ENUM('BORROWED','RETURNED','LOST')
    DEFAULT 'BORROWED',

    CONSTRAINT fk_borrow_user
    FOREIGN KEY(user_id)
    REFERENCES users(user_id),

    CONSTRAINT fk_borrow_book
    FOREIGN KEY(book_id)
    REFERENCES books(book_id)
);

CREATE TABLE reservations (
    reservation_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,
    book_id INT NOT NULL,

    reservation_date DATE NOT NULL,

    status ENUM('PENDING','FULFILLED','CANCELLED')
    DEFAULT 'PENDING',

    CONSTRAINT fk_reservation_user
    FOREIGN KEY(user_id)
    REFERENCES users(user_id),

    CONSTRAINT fk_reservation_book
    FOREIGN KEY(book_id)
    REFERENCES books(book_id)
);

SHOW tables;

INSERT INTO users
(full_name,email,password,gender,phone_number,address,role)
VALUES
('Library Admin',
'admin@library.com',
'admin123',
'Male',
'9876543210',
'Chennai',
'ADMIN');

INSERT INTO users
(full_name,email,password,gender,phone_number,address,role)
VALUES
('Irene Silviya',
'irene@gmail.com',
'user123',
'Female',
'9876543211',
'Chennai',
'USER'),

('Justin',
'justin@gmail.com',
'user123',
'Male',
'9876543212',
'Chennai',
'USER');

INSERT INTO categories(category_name,description)
VALUES
('Nonfiction','Nonfiction books'),
('Fiction','Fiction books'),
('Fantasy','Fantasy books'),
('Thriller', 'Thriller books')
 ('Technology' , 'Technology books');

INSERT INTO books
(title, author, isbn, publisher_name, publication_date,
edition, language, number_of_pages, cost,
description, available_quantity, category_id)
VALUES

('The Psychology of Money',
'Morgan Housel',
'9789390166268',
'Jaico Publishing',
'2020-09-08',
'1st',
'English',
256,
399.00,
'Lessons on wealth, greed and happiness.',
5,
1),

('Powerless',
'Lauren Roberts',
'9781398529487',
'Simon and Schuster',
'2023-07-06',
'1st',
'English',
528,
599.00,
'A forbidden romance and deadly trials in the kingdom of Ilya.',
4,
2),

('The Cruel Prince',
'Holly Black',
'9780316310277',
'Little Brown Books',
'2018-01-02',
'1st',
'English',
384,
499.00,
'Jude Duarte navigates the dangerous world of Faerie and Prince Cardan.',
3,
3),

('Verity',
'Colleen Hoover',
'9781538724736',
'Grand Central Publishing',
'2018-12-07',
'1st',
'English',
336,
450.00,
'Psychological thriller involving secrets and disturbing truths.',
2,
4);

SELECT * FROM users;
SELECT * FROM categories;
SELECT * FROM books;
SELECT * FROM borrow_records;
SELECT * FROM reservations;


UPDATE books
SET available_quantity = 0
WHERE book_id = 2;
UPDATE books
SET available_quantity = 5 where book_id in (1,2,3,4);
delete from reservations where user_id=3 and book_id=5;

delete from reservations where reservation_id in (1,2,3,4,5,6,7,8);
SELECT user_id,
       full_name,
       role,
       LENGTH(role),
       HEX(role)
FROM users;

SELECT user_id, full_name, email, role
FROM users;

INSERT INTO books VALUES ('Fourth Wing','Rebecca Yarros','123456789','Westside Publishing','2022-08-09','2nd','English',469,599.00,'A dangerous war college with dragons',2,5);

SELECT b.book_id,
       b.title,
       b.author,
       c.category_name
FROM books b
JOIN categories c
ON b.category_id = c.category_id;

select email, password from users;

SELECT *
FROM books
WHERE available_quantity > 0;

SELECT c.category_name,
       COUNT(b.book_id) AS total_books
FROM categories c
LEFT JOIN books b
ON c.category_id = b.category_id
GROUP BY c.category_name;

SELECT u.full_name,
       b.title,
       br.borrow_date,
       br.due_date,
       br.return_date,
       br.fine_amount
FROM borrow_records br
JOIN users u
ON br.user_id = u.user_id
JOIN books b
ON br.book_id = b.book_id;

DESC users;
DESC categories;
DESC books;
DESC borrow_records;
DESC reservations;

INSERT INTO borrow_records
(user_id, book_id, borrow_date, due_date, return_date, fine_amount, status)
VALUES
(2, 2, '2026-06-10', '2026-06-20', NULL, 0, 'BORROWED'),
(3, 3, '2026-06-05', '2026-06-15', '2026-06-17', 10, 'RETURNED');

SELECT
u.full_name,
b.title,
br.borrow_date,
br.due_date,
br.return_date,
br.fine_amount,
br.status
FROM borrow_records br
JOIN users u
ON br.user_id = u.user_id
JOIN books b
ON br.book_id = b.book_id;

INSERT INTO reservations
(user_id, book_id, reservation_date, status)
VALUES
(3, 2, CURDATE(), 'PENDING');

SELECT
u.full_name,
b.title,
r.reservation_date,
r.status
FROM reservations r
JOIN users u
ON r.user_id = u.user_id
JOIN books b
ON r.book_id = b.book_id;

SELECT *
FROM books
WHERE available_quantity > 0;

SELECT
b.title,
c.category_name
FROM books b
JOIN categories c
ON b.category_id = c.category_id;

SELECT
u.full_name,
COUNT(br.borrow_id) total_books
FROM users u
LEFT JOIN borrow_records br
ON u.user_id = br.user_id
GROUP BY u.user_id;

SELECT
u.full_name,
SUM(br.fine_amount) total_fine
FROM users u
JOIN borrow_records br
ON u.user_id = br.user_id
GROUP BY u.user_id;

DELIMITER $$

CREATE PROCEDURE borrowBook(
IN p_user_id INT,
IN p_book_id INT
)
BEGIN

DECLARE qty INT;

SELECT available_quantity
INTO qty
FROM books
WHERE book_id = p_book_id;

IF qty > 0 THEN

INSERT INTO borrow_records(
user_id,
book_id,
borrow_date,
due_date,
fine_amount,
status
)
VALUES(
p_user_id,
p_book_id,
CURDATE(),
DATE_ADD(CURDATE(),INTERVAL 10 DAY),
0,
'BORROWED'
);

UPDATE books
SET available_quantity = available_quantity - 1
WHERE book_id = p_book_id;

ELSE

SIGNAL SQLSTATE '45000'
SET MESSAGE_TEXT='Book not available';

END IF;

END$$

DELIMITER ;

CALL borrowBook(2,2);
SELECT * FROM borrow_records;

SELECT title, available_quantity
FROM books;

DELIMITER $$

CREATE PROCEDURE returnBook(
IN p_borrow_id INT
)
BEGIN

DECLARE days_late INT;
DECLARE fine DECIMAL(10,2);
DECLARE b_id INT;

SELECT book_id
INTO b_id
FROM borrow_records
WHERE borrow_id = p_borrow_id;

SET days_late = DATEDIFF(CURDATE(),
(
SELECT due_date
FROM borrow_records
WHERE borrow_id = p_borrow_id
));

IF days_late < 0 THEN
SET days_late = 0;
END IF;

SET fine = days_late * 5;

UPDATE borrow_records
SET
return_date = CURDATE(),
fine_amount = fine,
status = 'RETURNED'
WHERE borrow_id = p_borrow_id;

UPDATE books
SET available_quantity = available_quantity + 1
WHERE book_id = b_id;

END$$

DELIMITER ;

CALL returnBook(1);
SELECT *
FROM borrow_records;

DELIMITER $$

CREATE TRIGGER prevent_category_delete
BEFORE DELETE
ON categories
FOR EACH ROW
BEGIN

IF EXISTS(
SELECT *
FROM books
WHERE category_id = OLD.category_id
)
THEN
SIGNAL SQLSTATE '45000'
SET MESSAGE_TEXT='Cannot delete category containing books';

END IF;

END$$

DELIMITER ;

DELETE FROM categories
WHERE category_id = 3;

DELIMITER $$

CREATE FUNCTION calculateFine(
p_due_date DATE,
p_return_date DATE
)
RETURNS DECIMAL(10,2)

DETERMINISTIC

BEGIN

DECLARE days_late INT;
DECLARE fine DECIMAL(10,2);

SET days_late = DATEDIFF(p_return_date,p_due_date);

IF days_late < 0 THEN
SET days_late = 0;
END IF;

SET fine = days_late * 5;

RETURN fine;

END$$

DELIMITER ;

SELECT calculateFine('2026-06-20','2026-06-23');

SELECT
borrow_id,
book_id,
calculateFine(due_date,CURDATE()) AS current_fine
FROM borrow_records;

SELECT
b.title,
b.author,
c.category_name
FROM books b
JOIN categories c
ON b.category_id=c.category_id;

SELECT
u.full_name,
b.title,
br.borrow_date,
br.due_date,
br.return_date,
br.fine_amount,
br.status
FROM borrow_records br
JOIN users u
ON br.user_id=u.user_id
JOIN books b
ON br.book_id=b.book_id;

SELECT
u.full_name,
b.title,
r.reservation_date,
r.status
FROM reservations r
JOIN users u
ON r.user_id=u.user_id
JOIN books b
ON r.book_id=b.book_id;

SELECT SUM(fine_amount)
AS total_fine
FROM borrow_records;

SELECT
u.full_name,
SUM(br.fine_amount) AS total_fine
FROM users u
JOIN borrow_records br
ON u.user_id=br.user_id
GROUP BY u.user_id;

DESC books;
DESC borrow_records;
DESC categories;
DESC reservations;
DESC users;