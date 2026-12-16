DROP DATABASE IF EXISTS dormio;
CREATE DATABASE dormio;
USE dormio;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    gender VARCHAR(20),
    nationality VARCHAR(50),
    university_name VARCHAR(100),
    passport_number VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE properties (
    property_id INT AUTO_INCREMENT PRIMARY KEY,
    property_name VARCHAR(100) NOT NULL,
    room_type VARCHAR(20) NOT NULL,
    bedroom INT NOT NULL,
    bathroom INT NOT NULL,
    city VARCHAR(50) NOT NULL,
    location VARCHAR(150) NOT NULL,
    university_nearby VARCHAR(150),
    price DECIMAL(10,2) NOT NULL,
    sqft INT,
    furnished BOOLEAN DEFAULT TRUE,
    available BOOLEAN DEFAULT TRUE,
    description TEXT,
    amenities TEXT,
    transport_info VARCHAR(255),
    images_url VARCHAR(255),
    broker_name VARCHAR(100),
    broker_phone VARCHAR(30),
    broker_email VARCHAR(100),
    date_added DATE
);

CREATE TABLE bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    property_id INT NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    roommate_option VARCHAR(20) DEFAULT 'solo',
    roommate_count INT DEFAULT 0,
    booking_status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (property_id) REFERENCES properties(property_id),

    CHECK (check_out > check_in),
    CHECK (roommate_count BETWEEN 0 AND 3)
);

CREATE TABLE enquiries (
    enquiry_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    subject VARCHAR(100),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE roommate_preference (
    roommate_pref_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE NOT NULL,
    preferred_gender VARCHAR(20),
    smoking_preference VARCHAR(20),
    sleep_schedule VARCHAR(50),
    cleanliness_level VARCHAR(50),
    budget_range VARCHAR(50),
    preferred_location VARCHAR(100),

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);
INSERT INTO properties
(property_name, room_type, bedroom, bathroom, city, location,
 university_nearby, price, sqft, furnished, available, description,
 amenities, transport_info, images_url, broker_name, broker_phone,
 broker_email, date_added)
VALUES
(
 'Marina Loft Studio', 'studio', 0, 1, 'Dubai',
 'Dubai Knowledge Park', 'University of Wollongong in Dubai',
 2400, 340, TRUE, TRUE,
 'A bright compact studio with a desk, blackout blinds and kitchenette.',
 'High-speed Wi-Fi, Air conditioning, Shared laundry room, 24/7 security, Rooftop study lounge',
 '12 minutes to Dubai Internet City Metro',
 'assets/images/marina.png',
 'Layla Haddad', '+971 50 123 4567', 'layla@dormio.example',
 '2026-05-28'
),
(
 'Khalifa Twin Room', 'shared', 1, 1, 'Abu Dhabi',
 'Masdar City', 'Khalifa University',
 1650, 260, TRUE, TRUE,
 'A furnished twin room designed for students sharing accommodation.',
 'Air conditioning, Built-in wardrobes, Shared kitchen, Bicycle storage',
 'Free shuttle to Khalifa University',
 'assets/images/masdarcity.png',
 'Omar Suleiman', '+971 50 234 5678', 'omar@dormio.example',
 '2026-06-02'
),
(
 'Knowledge Park One-Bed', '1br', 1, 1, 'Dubai',
 'Al Sufouh', 'University of Wollongong in Dubai',
 3200, 520, TRUE, TRUE,
 'A one-bedroom apartment with a separate living area.',
 'Private balcony, Full kitchen, Washing machine, Covered parking, Gym access',
 '15 minutes to UOWD by tram',
 'assets/images/knowledgepark.png',
 'Layla Haddad', '+971 50 123 4567', 'layla@dormio.example',
 '2026-06-09'
),
(
 'Reem Island Studio', 'studio', 0, 1, 'Abu Dhabi',
 'Al Reem Island', 'New York University Abu Dhabi',
 2900, 380, TRUE, FALSE,
 'A waterfront studio with floor-to-ceiling windows.',
 'Sea view, Smart thermostat, Gym access, Pool access, Concierge',
 'Campus shuttle available',
 'assets/images/reemisland.png',
 'Fatima Al Marzooqi', '+971 50 345 6789',
 'fatima@dormio.example', '2026-05-15'
),
(
 'Internet City Two-Bed', '2br', 2, 2, 'Dubai',
 'Dubai Internet City', 'University of Wollongong in Dubai',
 4800, 760, FALSE, TRUE,
 'An unfurnished two-bedroom apartment suitable for students sharing.',
 'Two bathrooms, Built-in wardrobes, Covered parking, Pet friendly',
 'Six-minute walk to Dubai Internet City Metro',
 'assets/images/dubaiinternet.png',
 'Omar Suleiman', '+971 50 234 5678', 'omar@dormio.example',
 '2026-06-12'
),
(
 'Saadiyat Shared Suite', 'shared', 1, 1, 'Abu Dhabi',
 'Saadiyat Island', 'New York University Abu Dhabi',
 1900, 300, TRUE, TRUE,
 'A shared student suite close to the NYU Abu Dhabi campus.',
 'Beach access, Shared lounge, Weekly housekeeping, Study pods',
 'Five-minute walk to NYU Abu Dhabi',
 'assets/images/saadiyatisland.png',
 'Fatima Al Marzooqi', '+971 50 345 6789',
 'fatima@dormio.example', '2026-06-14'
);


USE dormio;
--SELECT * FROM properties; <- This code will give all the listed properties.
--SELECT * FROM users; <- This code will give the  users from BOOK NOW and Register.
-- SELECT * FROM enquiries; <- This code will give the registered enquires from the FAQ. 
--SELECT * FROM bookings; <- This code will give the registered bookings.








