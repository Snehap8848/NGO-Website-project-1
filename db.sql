CREATE DATABASE ngo_database;

USE ngo_database;

CREATE TABLE members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(15)
);

INSERT VALUES INTO members(
    1001, "Saru", "bhoglesarveshsaru@gmail.com", 8291590240
);