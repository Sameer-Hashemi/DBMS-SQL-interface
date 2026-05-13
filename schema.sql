-- Phase 1: Database Schema for Food Ordering System
-- Run this in XAMPP (phpMyAdmin or MySQL CLI)

CREATE DATABASE IF NOT EXISTS food_delivery;
USE food_delivery;

-- 1. Users Table (Customers)
CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    delivery_address TEXT,
    loyalty_points INT DEFAULT 0,
    is_premium BOOLEAN DEFAULT FALSE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Restaurants Table
CREATE TABLE Restaurants (
    restaurant_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    cuisine_type VARCHAR(50),
    address TEXT NOT NULL,
    contact_number VARCHAR(20),
    owner_name VARCHAR(100),
    rating DECIMAL(3,2) DEFAULT 0.00,
    delivery_time_mins INT DEFAULT 30,
    opening_time TIME,
    closing_time TIME,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Menu Items Table
CREATE TABLE Menu_Items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    restaurant_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    price DECIMAL(10,2) NOT NULL,
    calories INT,
    is_vegetarian BOOLEAN DEFAULT FALSE,
    image_url VARCHAR(255),
    is_available BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (restaurant_id) REFERENCES Restaurants(restaurant_id) ON DELETE CASCADE
);

-- 4. Orders Table
CREATE TABLE Orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    restaurant_id INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    discount_amount DECIMAL(5,2) DEFAULT 0.00,
    payment_method ENUM('cash', 'card', 'wallet') DEFAULT 'cash',
    status ENUM('pending', 'accepted', 'preparing', 'out_for_delivery', 'delivered', 'cancelled') DEFAULT 'pending',
    order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estimated_delivery_time TIMESTAMP NULL,
    delivery_notes TEXT,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (restaurant_id) REFERENCES Restaurants(restaurant_id)
);

-- 5. Order Items Table (Many-to-Many resolution between Orders and Menu_Items)
CREATE TABLE Order_Items (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    discount_applied DECIMAL(5,2) DEFAULT 0.00,
    special_instructions VARCHAR(255),
    is_prepared BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES Menu_Items(item_id)
);

-- Note: In a real scenario, you'd add indexes to foreign keys to speed up JOINs.
CREATE INDEX idx_menu_restaurant ON Menu_Items(restaurant_id);
CREATE INDEX idx_orders_user ON Orders(user_id);
CREATE INDEX idx_orders_restaurant ON Orders(restaurant_id);

-- Sample Data Insertion
INSERT INTO Users (name, email, password_hash, phone, delivery_address, loyalty_points, is_premium) VALUES 
('Alice Smith', 'alice@example.com', 'hash', '555-0100', '123 Maple St', 120, TRUE),
('Bob Jones', 'bob@example.com', 'hash', '555-0101', '456 Oak Ave', 45, FALSE),
('Charlie Day', 'charlie@example.com', 'hash', '555-0102', '789 Pine Rd', 0, FALSE),
('Diana Prince', 'diana@example.com', 'hash', '555-0103', '101 Island Dr', 500, TRUE),
('Evan Wright', 'evan@example.com', 'hash', '555-0104', '202 Forest Ln', 10, FALSE),
('Fiona Glenanne', 'fiona@example.com', 'hash', '555-0105', '303 Spy Way', 200, TRUE),
('George Carlin', 'george@example.com', 'hash', '555-0106', '404 Comedy Blvd', 0, FALSE),
('Hannah Abbott', 'hannah@example.com', 'hash', '555-0107', '505 Magic St', 50, FALSE),
('Ian Malcolm', 'ian@example.com', 'hash', '555-0108', '606 Chaos Rd', 300, TRUE),
('Julia Child', 'julia@example.com', 'hash', '555-0109', '707 Chef Ave', 150, TRUE),
('Kevin Bacon', 'kevin@example.com', 'hash', '555-0110', '808 Actor Ln', 20, FALSE),
('Laura Palmer', 'laura@example.com', 'hash', '555-0111', '909 Twin Peaks', 80, FALSE),
('Michael Scott', 'michael@example.com', 'hash', '555-0112', '111 Paper St', 60, FALSE),
('Nina Sayers', 'nina@example.com', 'hash', '555-0113', '222 Ballet Rd', 110, TRUE),
('Oscar Martinez', 'oscar@example.com', 'hash', '555-0114', '333 Smart Ave', 30, FALSE),
('Pam Beesly', 'pam@example.com', 'hash', '555-0115', '444 Art Ln', 90, FALSE),
('Quentin Tarantino', 'quentin@example.com', 'hash', '555-0116', '555 Film St', 400, TRUE),
('Rachel Green', 'rachel@example.com', 'hash', '555-0117', '666 Fashion Blvd', 70, FALSE),
('Steve Rogers', 'steve@example.com', 'hash', '555-0118', '777 Shield Way', 250, TRUE),
('Tony Stark', 'tony@example.com', 'hash', '555-0119', '888 Tech Ave', 1000, TRUE),
('Uma Thurman', 'uma@example.com', 'hash', '555-0120', '999 Kill Bill Rd', 50, FALSE),
('Victor Stone', 'victor@example.com', 'hash', '555-0121', '1010 Cyborg Blvd', 250, TRUE),
('Wanda Maximoff', 'wanda@example.com', 'hash', '555-0122', '1111 Hex Ave', 150, TRUE),
('Xena Warrior', 'xena@example.com', 'hash', '555-0123', '1212 Battle Cry St', 400, TRUE),
('Yoda Jedi', 'yoda@example.com', 'hash', '555-0124', '1313 Dagobah Way', 1000, TRUE),
('Zack Morris', 'zack@example.com', 'hash', '555-0125', '1414 Bayside Ln', 0, FALSE),
('Amy Pond', 'amy@example.com', 'hash', '555-0126', '1515 Tardis St', 80, FALSE),
('Bruce Wayne', 'bruce@example.com', 'hash', '555-0127', '1616 Gotham Way', 5000, TRUE),
('Clark Kent', 'clark@example.com', 'hash', '555-0128', '1717 Metropolis Blvd', 120, FALSE),
('Dana Scully', 'dana@example.com', 'hash', '555-0129', '1818 Truth Ln', 90, FALSE);

INSERT INTO Restaurants (name, description, cuisine_type, address, contact_number, owner_name, rating, delivery_time_mins, opening_time, closing_time) VALUES 
('Burger Palace', 'Best burgers in town', 'American', '123 Main St', '555-0200', 'John Doe', 4.5, 25, '10:00:00', '22:00:00'),
('Sushi Zen', 'Fresh Japanese', 'Japanese', '456 Oak Ave', '555-0201', 'Jane Smith', 4.8, 40, '11:00:00', '23:00:00'),
('Pizza Roma', 'Wood-fired pizza', 'Italian', '789 Pine Rd', '555-0202', 'Mario Bros', 4.3, 35, '12:00:00', '23:30:00'),
('Taco Fiesta', 'Authentic tacos', 'Mexican', '101 Salsa St', '555-0203', 'Carlos Ray', 4.6, 20, '10:30:00', '21:00:00'),
('Curry House', 'Spicy curries', 'Indian', '202 Masala Dr', '555-0204', 'Raj Patel', 4.7, 45, '11:30:00', '22:30:00'),
('Pho Sho', 'Excellent noodles', 'Vietnamese', '303 Broth Ln', '555-0205', 'Kim Nguyen', 4.4, 30, '11:00:00', '21:00:00'),
('Steak Out', 'Premium steaks', 'American', '404 Meat St', '555-0206', 'Ron Swanson', 4.9, 50, '17:00:00', '23:00:00'),
('Vegan Bites', 'Plant-based goodness', 'Vegan', '505 Green Way', '555-0207', 'Pamela Isley', 4.2, 25, '08:00:00', '20:00:00'),
('Dragon Kitchen', 'Dim sum & more', 'Chinese', '606 Wok Blvd', '555-0208', 'Wei Chen', 4.5, 35, '11:00:00', '22:00:00'),
('El Camino', 'Burritos & Bowls', 'Mexican', '707 Auto View', '555-0209', 'Jesse Pinkman', 4.1, 25, '11:00:00', '02:00:00'),
('Pasta Bella', 'Fresh handmade pasta', 'Italian', '808 Noodle Rd', '555-0210', 'Luigi Bros', 4.6, 40, '12:00:00', '22:00:00'),
('Kebab Station', 'Late night kebabs', 'Middle Eastern', '909 Night St', '555-0211', 'Ali Hassan', 4.0, 20, '18:00:00', '04:00:00'),
('Thai Orchid', 'Pad thai experts', 'Thai', '111 Spice Ave', '555-0212', 'Siriporn', 4.8, 35, '11:30:00', '22:00:00'),
('Grease Pit', 'Diner classics', 'American', '222 Oil Blvd', '555-0213', 'Danny Zuko', 3.8, 15, '00:00:00', '23:59:59'),
('Sea Spray', 'Fresh seafood', 'Seafood', '333 Ocean Dr', '555-0214', 'Arthur Curry', 4.7, 45, '16:00:00', '23:00:00'),
('Bento Box', 'Quick sushi boxes', 'Japanese', '444 Quick Ln', '555-0215', 'Kenji Sato', 4.3, 20, '10:00:00', '19:00:00'),
('Gyro Hero', 'Greek street food', 'Greek', '555 Olive Way', '555-0216', 'Nick Portokalos', 4.5, 25, '11:00:00', '21:00:00'),
('Waffle House', 'Breakfast all day', 'Breakfast', '666 Syrup St', '555-0217', 'Leslie Knope', 4.4, 30, '06:00:00', '14:00:00'),
('Salsa Tango', 'Tapas & Drinks', 'Spanish', '777 Dance Ave', '555-0218', 'Elena Rodriguez', 4.6, 40, '17:00:00', '00:00:00'),
('Fried Comfort', 'Southern chicken', 'American', '888 Cornbread Rd', '555-0219', 'Colonel S', 4.2, 35, '10:30:00', '22:00:00'),
('Gourmet Burger', 'Upscale burgers', 'American', '1919 Main St', '555-0220', 'Gordon R', 4.8, 30, '11:00:00', '22:00:00'),
('Sushi Master', 'Omakase experience', 'Japanese', '2020 Sakura Ln', '555-0221', 'Jiro Ono', 4.9, 45, '12:00:00', '21:00:00'),
('Luigi Pizza', 'NY style slices', 'Italian', '2121 Broadway', '555-0222', 'Luigi P', 4.1, 20, '10:00:00', '23:00:00'),
('Taco Express', 'Fast Mexican food', 'Mexican', '2222 Spicy Blvd', '555-0223', 'Maria C', 4.0, 15, '09:00:00', '22:00:00'),
('Spice Route', 'Northern Indian', 'Indian', '2323 Curry Way', '555-0224', 'Anil K', 4.4, 40, '11:30:00', '22:30:00'),
('Saigon Noodle', 'Authentic Pho', 'Vietnamese', '2424 Rice St', '555-0225', 'Le Tran', 4.6, 25, '10:00:00', '21:00:00'),
('Grill House', 'BBQ and steaks', 'American', '2525 Smoke Rd', '555-0226', 'Billy Bob', 4.3, 35, '16:00:00', '22:00:00'),
('Healthy Greens', 'Salads and wraps', 'Healthy', '2626 Leaf Ln', '555-0227', 'Emma W', 4.5, 20, '10:00:00', '20:00:00'),
('Peking Duck', 'Traditional Chinese', 'Chinese', '2727 Lantern St', '555-0228', 'Mr. Chow', 4.7, 45, '11:00:00', '22:00:00'),
('Arepa Grill', 'Venezuelan street food', 'Latin', '2828 Corn Area', '555-0229', 'Jose F', 4.8, 25, '11:00:00', '21:00:00');

INSERT INTO Menu_Items (restaurant_id, name, description, category, price, calories, is_vegetarian, image_url) VALUES
(1, 'Classic Cheeseburger', 'Angus beef patty', 'Main', 8.99, 850, FALSE, 'burger.jpg'),
(1, 'French Fries', 'Crispy golden', 'Sides', 3.49, 400, TRUE, 'fries.jpg'),
(2, 'Spicy Tuna Roll', 'Tuna, spicy mayo', 'Main', 12.00, 350, FALSE, 'sushi.jpg'),
(2, 'Miso Soup', 'Traditional soup', 'Sides', 4.00, 80, TRUE, 'miso.jpg'),
(3, 'Margherita Pizza', 'Tomato, mozzarella', 'Main', 14.50, 900, TRUE, 'pizza.jpg'),
(4, 'Beef Tacos', '3 soft tacos', 'Main', 9.50, 600, FALSE, 'tacos.jpg'),
(5, 'Chicken Tikka', 'Spicy curry', 'Main', 15.00, 750, FALSE, 'tikka.jpg'),
(5, 'Garlic Naan', 'Fresh baked', 'Sides', 3.50, 200, TRUE, 'naan.jpg'),
(6, 'Beef Pho', 'Noodle soup', 'Main', 13.00, 500, FALSE, 'pho.jpg'),
(7, 'Ribeye Steak', '12oz grilled', 'Main', 28.00, 950, FALSE, 'steak.jpg'),
(8, 'Beyond Burger', 'Plant patty', 'Main', 11.50, 650, TRUE, 'beyond.jpg'),
(9, 'Pork Dumplings', '6 pieces', 'Appetizer', 8.00, 400, FALSE, 'dumplings.jpg'),
(10, 'Super Burrito', 'Everything inside', 'Main', 10.00, 850, FALSE, 'burrito.jpg'),
(11, 'Carbonara', 'Bacon & egg pasta', 'Main', 16.00, 900, FALSE, 'carbonara.jpg'),
(12, 'Chicken Doner', 'Wrapped in flatbread', 'Main', 8.50, 700, FALSE, 'doner.jpg'),
(13, 'Pad Thai', 'Noodles with peanuts', 'Main', 12.50, 600, TRUE, 'padthai.jpg'),
(14, 'Milkshake', 'Vanilla or Chocolate', 'Dessert', 5.00, 500, TRUE, 'shake.jpg'),
(15, 'Fish and Chips', 'Cod and fries', 'Main', 18.00, 850, FALSE, 'fishchips.jpg'),
(16, 'Salmon Box', 'Sushi combo', 'Main', 14.00, 500, FALSE, 'salmonbox.jpg'),
(17, 'Lamb Gyro', 'Tzatziki & onions', 'Main', 9.00, 650, FALSE, 'gyro.jpg'),
(18, 'Pecan Waffles', 'With maple syrup', 'Main', 10.50, 800, TRUE, 'waffles.jpg'),
(19, 'Patatas Bravas', 'Spicy potatoes', 'Tapas', 7.00, 450, TRUE, 'patatas.jpg'),
(20, 'Bucket of Chicken', '8 pieces', 'Main', 22.00, 2000, FALSE, 'chicken.jpg'),
(21, 'Truffle Burger', 'With truffle mayo', 'Main', 16.00, 950, FALSE, 'truffle.jpg'),
(22, 'Omakase Set', 'Chef selection', 'Main', 45.00, 600, FALSE, 'omakase.jpg'),
(23, 'Pepperoni Slice', 'Large NY slice', 'Main', 4.50, 450, FALSE, 'slice.jpg'),
(24, 'Nachos Supremo', 'Loaded nachos', 'Appetizer', 8.50, 800, TRUE, 'nachos.jpg'),
(25, 'Samosa Chaat', 'Street food classic', 'Appetizer', 6.00, 350, TRUE, 'samosa.jpg'),
(26, 'Spring Rolls', 'Crispy rolls', 'Appetizer', 5.00, 300, TRUE, 'springrolls.jpg'),
(27, 'BBQ Ribs', 'Half rack', 'Main', 19.50, 1100, FALSE, 'ribs.jpg'),
(28, 'Kale Salad', 'With quinoa', 'Main', 11.00, 400, TRUE, 'salad.jpg'),
(29, 'Peking Duck Half', 'With pancakes', 'Main', 25.00, 900, FALSE, 'duck.jpg'),
(30, 'Pabellon Arepa', 'Beef and plantain', 'Main', 8.50, 600, FALSE, 'arepa.jpg');

INSERT INTO Orders (user_id, restaurant_id, total_amount, discount_amount, payment_method, status, estimated_delivery_time, delivery_notes) VALUES
(1, 1, 13.49, 0.00, 'card', 'delivered', '2023-10-05 13:00:00', 'Leave at door'),
(2, 2, 25.00, 2.00, 'cash', 'preparing', '2023-10-06 18:40:00', ''),
(3, 3, 14.50, 0.00, 'wallet', 'pending', '2023-10-07 19:30:00', 'Call on arrival'),
(4, 4, 19.00, 0.00, 'card', 'out_for_delivery', '2023-10-08 12:45:00', ''),
(5, 5, 33.50, 5.00, 'card', 'delivered', '2023-10-09 20:00:00', 'Extra spicy'),
(6, 6, 26.00, 0.00, 'cash', 'cancelled', NULL, 'Changed mind'),
(7, 7, 56.00, 0.00, 'card', 'accepted', '2023-10-11 18:30:00', ''),
(8, 8, 11.50, 0.00, 'wallet', 'delivered', '2023-10-12 13:15:00', 'Side door'),
(9, 9, 16.00, 0.00, 'card', 'out_for_delivery', '2023-10-13 19:45:00', ''),
(10, 10, 20.00, 0.00, 'cash', 'preparing', '2023-10-14 01:30:00', 'Do not ring bell'),
(11, 11, 32.00, 0.00, 'card', 'delivered', '2023-10-15 20:10:00', ''),
(12, 12, 17.00, 0.00, 'cash', 'delivered', '2023-10-16 23:50:00', ''),
(13, 13, 25.00, 0.00, 'wallet', 'pending', '2023-10-17 19:20:00', ''),
(14, 14, 10.00, 0.00, 'card', 'delivered', '2023-10-18 15:00:00', ''),
(15, 15, 36.00, 0.00, 'card', 'out_for_delivery', '2023-10-19 18:40:00', ''),
(16, 16, 28.00, 0.00, 'wallet', 'preparing', '2023-10-20 12:30:00', 'Provide chopsticks'),
(17, 17, 18.00, 0.00, 'cash', 'delivered', '2023-10-21 21:00:00', ''),
(18, 18, 21.00, 0.00, 'card', 'accepted', '2023-10-22 09:30:00', 'Extra syrup'),
(19, 19, 14.00, 0.00, 'card', 'delivered', '2023-10-23 20:45:00', ''),
(20, 20, 44.00, 0.00, 'cash', 'pending', '2023-10-24 18:15:00', ''),
(21, 21, 16.00, 0.00, 'card', 'delivered', '2023-10-25 13:00:00', 'Front desk'),
(22, 22, 45.00, 0.00, 'card', 'preparing', '2023-10-26 19:00:00', 'Allergies: shellfish'),
(23, 23, 9.00, 0.00, 'cash', 'pending', '2023-10-27 12:30:00', ''),
(24, 24, 17.00, 0.00, 'wallet', 'accepted', '2023-10-28 14:00:00', 'Extra napkins'),
(25, 25, 12.00, 0.00, 'card', 'delivered', '2023-10-29 18:30:00', ''),
(26, 26, 10.00, 0.00, 'cash', 'cancelled', NULL, 'Restaurant closed'),
(27, 27, 39.00, 0.00, 'card', 'out_for_delivery', '2023-10-30 20:00:00', 'Call when near'),
(28, 28, 22.00, 0.00, 'wallet', 'delivered', '2023-10-31 12:45:00', ''),
(29, 29, 25.00, 0.00, 'card', 'accepted', '2023-11-01 19:15:00', ''),
(30, 30, 17.00, 0.00, 'card', 'pending', '2023-11-02 20:30:00', 'Buzz 101');

INSERT INTO Order_Items (order_id, item_id, quantity, unit_price, subtotal, discount_applied, special_instructions, is_prepared) VALUES
(1, 1, 1, 8.99, 8.99, 0.00, 'No onions', TRUE),
(1, 2, 1, 4.50, 4.50, 0.00, 'Extra cheese', TRUE),
(2, 3, 2, 12.00, 24.00, 0.00, '', FALSE),
(3, 5, 1, 14.50, 14.50, 0.00, '', FALSE),
(4, 6, 2, 9.50, 19.00, 0.00, 'Mild salsa', TRUE),
(5, 7, 2, 15.00, 30.00, 0.00, 'Extra rice', TRUE),
(5, 8, 1, 3.50, 3.50, 0.00, '', TRUE),
(6, 9, 2, 13.00, 26.00, 0.00, '', FALSE),
(7, 10, 2, 28.00, 56.00, 0.00, 'Medium rare', FALSE),
(8, 11, 1, 11.50, 11.50, 0.00, 'No tomato', TRUE),
(9, 12, 2, 8.00, 16.00, 0.00, '', TRUE),
(10, 13, 2, 10.00, 20.00, 0.00, 'Extra guac', FALSE),
(11, 14, 2, 16.00, 32.00, 0.00, '', TRUE),
(12, 15, 2, 8.50, 17.00, 0.00, 'No garlic sauce', TRUE),
(13, 16, 2, 12.50, 25.00, 0.00, 'Extra peanuts', FALSE),
(14, 17, 2, 5.00, 10.00, 0.00, 'Chocolate', TRUE),
(15, 18, 2, 18.00, 36.00, 0.00, 'Extra tartar sauce', TRUE),
(16, 19, 2, 14.00, 28.00, 0.00, '', FALSE),
(17, 20, 2, 9.00, 18.00, 0.00, 'Extra onion', TRUE),
(18, 21, 2, 10.50, 21.00, 0.00, '', FALSE),
(19, 22, 1, 7.00, 7.00, 0.00, '', TRUE),
(20, 23, 1, 22.00, 22.00, 0.00, '', FALSE),
(21, 24, 1, 16.00, 16.00, 0.00, '', TRUE),
(22, 25, 1, 45.00, 45.00, 0.00, 'No shellfish', FALSE),
(23, 26, 2, 4.50, 9.00, 0.00, '', FALSE),
(24, 27, 2, 8.50, 17.00, 0.00, 'Extra cheese', FALSE),
(25, 28, 2, 6.00, 12.00, 0.00, '', TRUE),
(26, 29, 2, 5.00, 10.00, 0.00, '', FALSE),
(27, 30, 2, 19.50, 39.00, 0.00, 'Extra BBQ sauce', FALSE),
(28, 31, 2, 11.00, 22.00, 0.00, '', TRUE),
(29, 32, 1, 25.00, 25.00, 0.00, '', FALSE),
(30, 33, 2, 8.50, 17.00, 0.00, 'Extra hot sauce', FALSE);
