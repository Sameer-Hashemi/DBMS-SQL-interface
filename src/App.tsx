import React, { useState, useRef, useEffect } from 'react';
import { Database, Play, AlertCircle, Table as TableIcon, Terminal, CheckCircle2, Server, Key, LayoutTemplate, Link, Clock, Download, Eraser, Loader2, AlignLeft, MousePointer2 } from 'lucide-react';
import { format } from 'sql-formatter';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import alasql from 'alasql';
import 'prismjs/components/prism-sql';
import 'prismjs/themes/prism-tomorrow.css';

const mockSchema = {
  Users: [
    { name: 'user_id', type: 'INT', key: 'PK' },
    { name: 'name', type: 'VARCHAR(100)', key: '' },
    { name: 'email', type: 'VARCHAR(100)', key: 'UNI' },
    { name: 'password_hash', type: 'VARCHAR(255)', key: '' },
    { name: 'phone', type: 'VARCHAR(20)', key: '' },
    { name: 'delivery_address', type: 'TEXT', key: '' },
    { name: 'loyalty_points', type: 'INT', key: '' },
    { name: 'is_premium', type: 'BOOLEAN', key: '' },
    { name: 'last_login', type: 'TIMESTAMP', key: '' },
    { name: 'created_at', type: 'TIMESTAMP', key: '' }
  ],
  Restaurants: [
    { name: 'restaurant_id', type: 'INT', key: 'PK' },
    { name: 'name', type: 'VARCHAR(100)', key: '' },
    { name: 'description', type: 'TEXT', key: '' },
    { name: 'cuisine_type', type: 'VARCHAR(50)', key: '' },
    { name: 'address', type: 'TEXT', key: '' },
    { name: 'contact_number', type: 'VARCHAR(20)', key: '' },
    { name: 'owner_name', type: 'VARCHAR(100)', key: '' },
    { name: 'rating', type: 'DECIMAL(3,2)', key: '' },
    { name: 'delivery_time_mins', type: 'INT', key: '' },
    { name: 'opening_time', type: 'TIME', key: '' },
    { name: 'closing_time', type: 'TIME', key: '' },
    { name: 'is_active', type: 'BOOLEAN', key: '' },
    { name: 'created_at', type: 'TIMESTAMP', key: '' }
  ],
  Menu_Items: [
    { name: 'item_id', type: 'INT', key: 'PK' },
    { name: 'restaurant_id', type: 'INT', key: 'FK' },
    { name: 'name', type: 'VARCHAR(100)', key: '' },
    { name: 'description', type: 'TEXT', key: '' },
    { name: 'category', type: 'VARCHAR(50)', key: '' },
    { name: 'price', type: 'DECIMAL(10,2)', key: '' },
    { name: 'calories', type: 'INT', key: '' },
    { name: 'is_vegetarian', type: 'BOOLEAN', key: '' },
    { name: 'image_url', type: 'VARCHAR(255)', key: '' },
    { name: 'is_available', type: 'BOOLEAN', key: '' }
  ],
  Orders: [
    { name: 'order_id', type: 'INT', key: 'PK' },
    { name: 'user_id', type: 'INT', key: 'FK' },
    { name: 'restaurant_id', type: 'INT', key: 'FK' },
    { name: 'total_amount', type: 'DECIMAL(10,2)', key: '' },
    { name: 'discount_amount', type: 'DECIMAL(5,2)', key: '' },
    { name: 'payment_method', type: 'ENUM', key: '' },
    { name: 'status', type: 'ENUM', key: '' },
    { name: 'order_time', type: 'TIMESTAMP', key: '' },
    { name: 'estimated_delivery_time', type: 'TIMESTAMP', key: '' },
    { name: 'delivery_notes', type: 'TEXT', key: '' }
  ],
  Order_Items: [
    { name: 'order_item_id', type: 'INT', key: 'PK' },
    { name: 'order_id', type: 'INT', key: 'FK' },
    { name: 'item_id', type: 'INT', key: 'FK' },
    { name: 'quantity', type: 'INT', key: '' },
    { name: 'unit_price', type: 'DECIMAL(10,2)', key: '' },
    { name: 'subtotal', type: 'DECIMAL(10,2)', key: '' },
    { name: 'discount_applied', type: 'DECIMAL(5,2)', key: '' },
    { name: 'special_instructions', type: 'VARCHAR(255)', key: '' },
    { name: 'is_prepared', type: 'BOOLEAN', key: '' }
  ]
};

const mockData: Record<string, any[]> = {
  Users: [
    { user_id: 1, name: 'Alice Smith', email: 'alice@example.com', password_hash: 'hash', phone: '555-0100', delivery_address: '123 Maple St', loyalty_points: 120, is_premium: 1, last_login: '2023-10-06 09:00:00', created_at: '2023-10-01 10:00:00' },
    { user_id: 2, name: 'Bob Jones', email: 'bob@example.com', password_hash: 'hash', phone: '555-0101', delivery_address: '456 Oak Ave', loyalty_points: 45, is_premium: 0, last_login: '2023-10-06 17:30:00', created_at: '2023-10-02 11:30:00' },
    { user_id: 3, name: 'Charlie Day', email: 'charlie@example.com', password_hash: 'hash', phone: '555-0102', delivery_address: '789 Pine Rd', loyalty_points: 0, is_premium: 0, last_login: '2023-10-03 14:15:00', created_at: '2023-10-03 14:15:00' },
    { user_id: 4, name: 'Diana Prince', email: 'diana@example.com', password_hash: 'hash', phone: '555-0103', delivery_address: '101 Island Dr', loyalty_points: 500, is_premium: 1, last_login: '2023-10-07 10:00:00', created_at: '2023-09-15 08:00:00' },
    { user_id: 5, name: 'Evan Wright', email: 'evan@example.com', password_hash: 'hash', phone: '555-0104', delivery_address: '202 Forest Ln', loyalty_points: 10, is_premium: 0, last_login: '2023-10-05 12:00:00', created_at: '2023-10-04 11:00:00' },
    { user_id: 6, name: 'Fiona Glenanne', email: 'fiona@example.com', password_hash: 'hash', phone: '555-0105', delivery_address: '303 Spy Way', loyalty_points: 200, is_premium: 1, last_login: '2023-10-07 14:00:00', created_at: '2023-08-20 09:30:00' },
    { user_id: 7, name: 'George Carlin', email: 'george@example.com', password_hash: 'hash', phone: '555-0106', delivery_address: '404 Comedy Blvd', loyalty_points: 0, is_premium: 0, last_login: '2023-10-01 18:00:00', created_at: '2023-10-01 17:00:00' },
    { user_id: 8, name: 'Hannah Abbott', email: 'hannah@example.com', password_hash: 'hash', phone: '555-0107', delivery_address: '505 Magic St', loyalty_points: 50, is_premium: 0, last_login: '2023-10-06 20:00:00', created_at: '2023-09-25 15:45:00' },
    { user_id: 9, name: 'Ian Malcolm', email: 'ian@example.com', password_hash: 'hash', phone: '555-0108', delivery_address: '606 Chaos Rd', loyalty_points: 300, is_premium: 1, last_login: '2023-10-07 08:30:00', created_at: '2023-07-10 10:15:00' },
    { user_id: 10, name: 'Julia Child', email: 'julia@example.com', password_hash: 'hash', phone: '555-0109', delivery_address: '707 Chef Ave', loyalty_points: 150, is_premium: 1, last_login: '2023-10-05 19:20:00', created_at: '2023-08-05 14:00:00' },
    { user_id: 11, name: 'Kevin Bacon', email: 'kevin@example.com', password_hash: 'hash', phone: '555-0110', delivery_address: '808 Actor Ln', loyalty_points: 20, is_premium: 0, last_login: '2023-10-04 16:10:00', created_at: '2023-10-02 09:50:00' },
    { user_id: 12, name: 'Laura Palmer', email: 'laura@example.com', password_hash: 'hash', phone: '555-0111', delivery_address: '909 Twin Peaks', loyalty_points: 80, is_premium: 0, last_login: '2023-10-07 07:45:00', created_at: '2023-09-12 11:20:00' },
    { user_id: 13, name: 'Michael Scott', email: 'michael@example.com', password_hash: 'hash', phone: '555-0112', delivery_address: '111 Paper St', loyalty_points: 60, is_premium: 0, last_login: '2023-10-06 13:15:00', created_at: '2023-09-18 08:45:00' },
    { user_id: 14, name: 'Nina Sayers', email: 'nina@example.com', password_hash: 'hash', phone: '555-0113', delivery_address: '222 Ballet Rd', loyalty_points: 110, is_premium: 1, last_login: '2023-10-07 21:00:00', created_at: '2023-08-28 16:30:00' },
    { user_id: 15, name: 'Oscar Martinez', email: 'oscar@example.com', password_hash: 'hash', phone: '555-0114', delivery_address: '333 Smart Ave', loyalty_points: 30, is_premium: 0, last_login: '2023-10-05 11:40:00', created_at: '2023-10-01 10:10:00' },
    { user_id: 16, name: 'Pam Beesly', email: 'pam@example.com', password_hash: 'hash', phone: '555-0115', delivery_address: '444 Art Ln', loyalty_points: 90, is_premium: 0, last_login: '2023-10-06 15:50:00', created_at: '2023-09-05 09:05:00' },
    { user_id: 17, name: 'Quentin Tarantino', email: 'quentin@example.com', password_hash: 'hash', phone: '555-0116', delivery_address: '555 Film St', loyalty_points: 400, is_premium: 1, last_login: '2023-10-07 23:15:00', created_at: '2023-06-15 20:00:00' },
    { user_id: 18, name: 'Rachel Green', email: 'rachel@example.com', password_hash: 'hash', phone: '555-0117', delivery_address: '666 Fashion Blvd', loyalty_points: 70, is_premium: 0, last_login: '2023-10-06 18:30:00', created_at: '2023-09-22 13:20:00' },
    { user_id: 19, name: 'Steve Rogers', email: 'steve@example.com', password_hash: 'hash', phone: '555-0118', delivery_address: '777 Shield Way', loyalty_points: 250, is_premium: 1, last_login: '2023-10-07 06:00:00', created_at: '2023-05-01 07:00:00' },
    { user_id: 20, name: 'Tony Stark', email: 'tony@example.com', password_hash: 'hash', phone: '555-0119', delivery_address: '888 Tech Ave', loyalty_points: 1000, is_premium: 1, last_login: '2023-10-07 10:30:00', created_at: '2023-01-10 12:00:00' },
    { user_id: 21, name: 'Uma Thurman', email: 'uma@example.com', password_hash: 'hash', phone: '555-0120', delivery_address: '999 Kill Bill Rd', loyalty_points: 50, is_premium: 0, last_login: '2023-11-01 10:00:00', created_at: '2023-10-10 10:00:00' },
    { user_id: 22, name: 'Victor Stone', email: 'victor@example.com', password_hash: 'hash', phone: '555-0121', delivery_address: '1010 Cyborg Blvd', loyalty_points: 250, is_premium: 1, last_login: '2023-11-02 11:00:00', created_at: '2023-10-11 10:00:00' },
    { user_id: 23, name: 'Wanda Maximoff', email: 'wanda@example.com', password_hash: 'hash', phone: '555-0122', delivery_address: '1111 Hex Ave', loyalty_points: 150, is_premium: 1, last_login: '2023-11-03 12:00:00', created_at: '2023-10-12 10:00:00' },
    { user_id: 24, name: 'Xena Warrior', email: 'xena@example.com', password_hash: 'hash', phone: '555-0123', delivery_address: '1212 Battle Cry St', loyalty_points: 400, is_premium: 1, last_login: '2023-11-04 13:00:00', created_at: '2023-10-13 10:00:00' },
    { user_id: 25, name: 'Yoda Jedi', email: 'yoda@example.com', password_hash: 'hash', phone: '555-0124', delivery_address: '1313 Dagobah Way', loyalty_points: 1000, is_premium: 1, last_login: '2023-11-05 14:00:00', created_at: '2023-10-14 10:00:00' },
    { user_id: 26, name: 'Zack Morris', email: 'zack@example.com', password_hash: 'hash', phone: '555-0125', delivery_address: '1414 Bayside Ln', loyalty_points: 0, is_premium: 0, last_login: '2023-11-06 15:00:00', created_at: '2023-10-15 10:00:00' },
    { user_id: 27, name: 'Amy Pond', email: 'amy@example.com', password_hash: 'hash', phone: '555-0126', delivery_address: '1515 Tardis St', loyalty_points: 80, is_premium: 0, last_login: '2023-11-07 16:00:00', created_at: '2023-10-16 10:00:00' },
    { user_id: 28, name: 'Bruce Wayne', email: 'bruce@example.com', password_hash: 'hash', phone: '555-0127', delivery_address: '1616 Gotham Way', loyalty_points: 5000, is_premium: 1, last_login: '2023-11-08 17:00:00', created_at: '2023-10-17 10:00:00' },
    { user_id: 29, name: 'Clark Kent', email: 'clark@example.com', password_hash: 'hash', phone: '555-0128', delivery_address: '1717 Metropolis Blvd', loyalty_points: 120, is_premium: 0, last_login: '2023-11-09 18:00:00', created_at: '2023-10-18 10:00:00' },
    { user_id: 30, name: 'Dana Scully', email: 'dana@example.com', password_hash: 'hash', phone: '555-0129', delivery_address: '1818 Truth Ln', loyalty_points: 90, is_premium: 0, last_login: '2023-11-10 19:00:00', created_at: '2023-10-19 10:00:00' }
  ],
  Restaurants: [
    { restaurant_id: 1, name: 'Burger Palace', description: 'Best burgers', cuisine_type: 'American', address: '123 Main St', contact_number: '555-0200', owner_name: 'John Doe', rating: 4.5, delivery_time_mins: 25, opening_time: '10:00:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-09-01 08:00:00' },
    { restaurant_id: 2, name: 'Sushi Zen', description: 'Authentic sushi', cuisine_type: 'Japanese', address: '456 Center St', contact_number: '555-0201', owner_name: 'Jane Smith', rating: 4.8, delivery_time_mins: 40, opening_time: '11:00:00', closing_time: '23:00:00', is_active: 1, created_at: '2023-09-05 09:15:00' },
    { restaurant_id: 3, name: 'Pizza Roma', description: 'Italian pizza', cuisine_type: 'Italian', address: '789 East Blvd', contact_number: '555-0202', owner_name: 'Mario Bros', rating: 4.3, delivery_time_mins: 35, opening_time: '12:00:00', closing_time: '23:30:00', is_active: 1, created_at: '2023-09-10 10:00:00' },
    { restaurant_id: 4, name: 'Taco Fiesta', description: 'Authentic tacos', cuisine_type: 'Mexican', address: '101 Salsa St', contact_number: '555-0203', owner_name: 'Carlos Ray', rating: 4.6, delivery_time_mins: 20, opening_time: '10:30:00', closing_time: '21:00:00', is_active: 1, created_at: '2023-09-11 10:00:00' },
    { restaurant_id: 5, name: 'Curry House', description: 'Spicy curries', cuisine_type: 'Indian', address: '202 Masala Dr', contact_number: '555-0204', owner_name: 'Raj Patel', rating: 4.7, delivery_time_mins: 45, opening_time: '11:30:00', closing_time: '22:30:00', is_active: 1, created_at: '2023-09-12 10:00:00' },
    { restaurant_id: 6, name: 'Pho Sho', description: 'Excellent noodles', cuisine_type: 'Vietnamese', address: '303 Broth Ln', contact_number: '555-0205', owner_name: 'Kim Nguyen', rating: 4.4, delivery_time_mins: 30, opening_time: '11:00:00', closing_time: '21:00:00', is_active: 1, created_at: '2023-09-13 10:00:00' },
    { restaurant_id: 7, name: 'Steak Out', description: 'Premium steaks', cuisine_type: 'American', address: '404 Meat St', contact_number: '555-0206', owner_name: 'Ron Swanson', rating: 4.9, delivery_time_mins: 50, opening_time: '17:00:00', closing_time: '23:00:00', is_active: 1, created_at: '2023-09-14 10:00:00' },
    { restaurant_id: 8, name: 'Vegan Bites', description: 'Plant-based goodness', cuisine_type: 'Vegan', address: '505 Green Way', contact_number: '555-0207', owner_name: 'Pamela Isley', rating: 4.2, delivery_time_mins: 25, opening_time: '08:00:00', closing_time: '20:00:00', is_active: 1, created_at: '2023-09-15 10:00:00' },
    { restaurant_id: 9, name: 'Dragon Kitchen', description: 'Dim sum & more', cuisine_type: 'Chinese', address: '606 Wok Blvd', contact_number: '555-0208', owner_name: 'Wei Chen', rating: 4.5, delivery_time_mins: 35, opening_time: '11:00:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-09-16 10:00:00' },
    { restaurant_id: 10, name: 'El Camino', description: 'Burritos & Bowls', cuisine_type: 'Mexican', address: '707 Auto View', contact_number: '555-0209', owner_name: 'Jesse Pinkman', rating: 4.1, delivery_time_mins: 25, opening_time: '11:00:00', closing_time: '02:00:00', is_active: 1, created_at: '2023-09-17 10:00:00' },
    { restaurant_id: 11, name: 'Pasta Bella', description: 'Fresh handmade pasta', cuisine_type: 'Italian', address: '808 Noodle Rd', contact_number: '555-0210', owner_name: 'Luigi Bros', rating: 4.6, delivery_time_mins: 40, opening_time: '12:00:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-09-18 10:00:00' },
    { restaurant_id: 12, name: 'Kebab Station', description: 'Late night kebabs', cuisine_type: 'Middle Eastern', address: '909 Night St', contact_number: '555-0211', owner_name: 'Ali Hassan', rating: 4.0, delivery_time_mins: 20, opening_time: '18:00:00', closing_time: '04:00:00', is_active: 1, created_at: '2023-09-19 10:00:00' },
    { restaurant_id: 13, name: 'Thai Orchid', description: 'Pad thai experts', cuisine_type: 'Thai', address: '111 Spice Ave', contact_number: '555-0212', owner_name: 'Siriporn', rating: 4.8, delivery_time_mins: 35, opening_time: '11:30:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-09-20 10:00:00' },
    { restaurant_id: 14, name: 'Grease Pit', description: 'Diner classics', cuisine_type: 'American', address: '222 Oil Blvd', contact_number: '555-0213', owner_name: 'Danny Zuko', rating: 3.8, delivery_time_mins: 15, opening_time: '00:00:00', closing_time: '23:59:59', is_active: 1, created_at: '2023-09-21 10:00:00' },
    { restaurant_id: 15, name: 'Sea Spray', description: 'Fresh seafood', cuisine_type: 'Seafood', address: '333 Ocean Dr', contact_number: '555-0214', owner_name: 'Arthur Curry', rating: 4.7, delivery_time_mins: 45, opening_time: '16:00:00', closing_time: '23:00:00', is_active: 1, created_at: '2023-09-22 10:00:00' },
    { restaurant_id: 16, name: 'Bento Box', description: 'Quick sushi boxes', cuisine_type: 'Japanese', address: '444 Quick Ln', contact_number: '555-0215', owner_name: 'Kenji Sato', rating: 4.3, delivery_time_mins: 20, opening_time: '10:00:00', closing_time: '19:00:00', is_active: 1, created_at: '2023-09-23 10:00:00' },
    { restaurant_id: 17, name: 'Gyro Hero', description: 'Greek street food', cuisine_type: 'Greek', address: '555 Olive Way', contact_number: '555-0216', owner_name: 'Nick Portokalos', rating: 4.5, delivery_time_mins: 25, opening_time: '11:00:00', closing_time: '21:00:00', is_active: 1, created_at: '2023-09-24 10:00:00' },
    { restaurant_id: 18, name: 'Waffle House', description: 'Breakfast all day', cuisine_type: 'Breakfast', address: '666 Syrup St', contact_number: '555-0217', owner_name: 'Leslie Knope', rating: 4.4, delivery_time_mins: 30, opening_time: '06:00:00', closing_time: '14:00:00', is_active: 1, created_at: '2023-09-25 10:00:00' },
    { restaurant_id: 19, name: 'Salsa Tango', description: 'Tapas & Drinks', cuisine_type: 'Spanish', address: '777 Dance Ave', contact_number: '555-0218', owner_name: 'Elena Rodriguez', rating: 4.6, delivery_time_mins: 40, opening_time: '17:00:00', closing_time: '00:00:00', is_active: 1, created_at: '2023-09-26 10:00:00' },
    { restaurant_id: 20, name: 'Fried Comfort', description: 'Southern chicken', cuisine_type: 'American', address: '888 Cornbread Rd', contact_number: '555-0219', owner_name: 'Colonel S', rating: 4.2, delivery_time_mins: 35, opening_time: '10:30:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-09-27 10:00:00' },
    { restaurant_id: 21, name: 'Gourmet Burger', description: 'Upscale burgers', cuisine_type: 'American', address: '1919 Main St', contact_number: '555-0220', owner_name: 'Gordon R', rating: 4.8, delivery_time_mins: 30, opening_time: '11:00:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-09-28 10:00:00' },
    { restaurant_id: 22, name: 'Sushi Master', description: 'Omakase experience', cuisine_type: 'Japanese', address: '2020 Sakura Ln', contact_number: '555-0221', owner_name: 'Jiro Ono', rating: 4.9, delivery_time_mins: 45, opening_time: '12:00:00', closing_time: '21:00:00', is_active: 1, created_at: '2023-09-29 10:00:00' },
    { restaurant_id: 23, name: 'Luigi Pizza', description: 'NY style slices', cuisine_type: 'Italian', address: '2121 Broadway', contact_number: '555-0222', owner_name: 'Luigi P', rating: 4.1, delivery_time_mins: 20, opening_time: '10:00:00', closing_time: '23:00:00', is_active: 1, created_at: '2023-09-30 10:00:00' },
    { restaurant_id: 24, name: 'Taco Express', description: 'Fast Mexican food', cuisine_type: 'Mexican', address: '2222 Spicy Blvd', contact_number: '555-0223', owner_name: 'Maria C', rating: 4.0, delivery_time_mins: 15, opening_time: '09:00:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-10-01 10:00:00' },
    { restaurant_id: 25, name: 'Spice Route', description: 'Northern Indian', cuisine_type: 'Indian', address: '2323 Curry Way', contact_number: '555-0224', owner_name: 'Anil K', rating: 4.4, delivery_time_mins: 40, opening_time: '11:30:00', closing_time: '22:30:00', is_active: 1, created_at: '2023-10-02 10:00:00' },
    { restaurant_id: 26, name: 'Saigon Noodle', description: 'Authentic Pho', cuisine_type: 'Vietnamese', address: '2424 Rice St', contact_number: '555-0225', owner_name: 'Le Tran', rating: 4.6, delivery_time_mins: 25, opening_time: '10:00:00', closing_time: '21:00:00', is_active: 1, created_at: '2023-10-03 10:00:00' },
    { restaurant_id: 27, name: 'Grill House', description: 'BBQ and steaks', cuisine_type: 'American', address: '2525 Smoke Rd', contact_number: '555-0226', owner_name: 'Billy Bob', rating: 4.3, delivery_time_mins: 35, opening_time: '16:00:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-10-04 10:00:00' },
    { restaurant_id: 28, name: 'Healthy Greens', description: 'Salads and wraps', cuisine_type: 'Healthy', address: '2626 Leaf Ln', contact_number: '555-0227', owner_name: 'Emma W', rating: 4.5, delivery_time_mins: 20, opening_time: '10:00:00', closing_time: '20:00:00', is_active: 1, created_at: '2023-10-05 10:00:00' },
    { restaurant_id: 29, name: 'Peking Duck', description: 'Traditional Chinese', cuisine_type: 'Chinese', address: '2727 Lantern St', contact_number: '555-0228', owner_name: 'Mr. Chow', rating: 4.7, delivery_time_mins: 45, opening_time: '11:00:00', closing_time: '22:00:00', is_active: 1, created_at: '2023-10-06 10:00:00' },
    { restaurant_id: 30, name: 'Arepa Grill', description: 'Venezuelan street food', cuisine_type: 'Latin', address: '2828 Corn Area', contact_number: '555-0229', owner_name: 'Jose F', rating: 4.8, delivery_time_mins: 25, opening_time: '11:00:00', closing_time: '21:00:00', is_active: 1, created_at: '2023-10-07 10:00:00' }
  ],
  Menu_Items: [
    { item_id: 1, restaurant_id: 1, name: 'Classic Burger', description: 'Beef patty, lettuce, tomato', category: 'Main', price: 8.99, calories: 850, is_vegetarian: 0, image_url: 'burger.jpg', is_available: 1 },
    { item_id: 2, restaurant_id: 1, name: 'Cheese Fries', description: 'Fries with melted cheese', category: 'Sides', price: 4.50, calories: 400, is_vegetarian: 1, image_url: 'fries.jpg', is_available: 1 },
    { item_id: 3, restaurant_id: 2, name: 'Spicy Tuna Roll', description: 'Tuna, spicy mayo', category: 'Main', price: 12.50, calories: 350, is_vegetarian: 0, image_url: 'tuna.jpg', is_available: 1 },
    { item_id: 4, restaurant_id: 2, name: 'Miso Soup', description: 'Traditional soup', category: 'Sides', price: 4.00, calories: 80, is_vegetarian: 1, image_url: 'miso.jpg', is_available: 1 },
    { item_id: 5, restaurant_id: 3, name: 'Margherita Pizza', description: 'Tomato, mozzarella', category: 'Main', price: 14.50, calories: 900, is_vegetarian: 1, image_url: 'pizza.jpg', is_available: 1 },
    { item_id: 6, restaurant_id: 4, name: 'Beef Tacos', description: '3 soft tacos', category: 'Main', price: 9.50, calories: 600, is_vegetarian: 0, image_url: 'tacos.jpg', is_available: 1 },
    { item_id: 7, restaurant_id: 5, name: 'Chicken Tikka', description: 'Spicy curry', category: 'Main', price: 15.00, calories: 750, is_vegetarian: 0, image_url: 'tikka.jpg', is_available: 1 },
    { item_id: 8, restaurant_id: 5, name: 'Garlic Naan', description: 'Fresh baked', category: 'Sides', price: 3.50, calories: 200, is_vegetarian: 1, image_url: 'naan.jpg', is_available: 1 },
    { item_id: 9, restaurant_id: 6, name: 'Beef Pho', description: 'Noodle soup', category: 'Main', price: 13.00, calories: 500, is_vegetarian: 0, image_url: 'pho.jpg', is_available: 1 },
    { item_id: 10, restaurant_id: 7, name: 'Ribeye Steak', description: '12oz grilled', category: 'Main', price: 28.00, calories: 950, is_vegetarian: 0, image_url: 'steak.jpg', is_available: 1 },
    { item_id: 11, restaurant_id: 8, name: 'Beyond Burger', description: 'Plant patty', category: 'Main', price: 11.50, calories: 650, is_vegetarian: 1, image_url: 'beyond.jpg', is_available: 1 },
    { item_id: 12, restaurant_id: 9, name: 'Pork Dumplings', description: '6 pieces', category: 'Appetizer', price: 8.00, calories: 400, is_vegetarian: 0, image_url: 'dumplings.jpg', is_available: 1 },
    { item_id: 13, restaurant_id: 10, name: 'Super Burrito', description: 'Everything inside', category: 'Main', price: 10.00, calories: 850, is_vegetarian: 0, image_url: 'burrito.jpg', is_available: 1 },
    { item_id: 14, restaurant_id: 11, name: 'Carbonara', description: 'Bacon & egg pasta', category: 'Main', price: 16.00, calories: 900, is_vegetarian: 0, image_url: 'carbonara.jpg', is_available: 1 },
    { item_id: 15, restaurant_id: 12, name: 'Chicken Doner', description: 'Wrapped in flatbread', category: 'Main', price: 8.50, calories: 700, is_vegetarian: 0, image_url: 'doner.jpg', is_available: 1 },
    { item_id: 16, restaurant_id: 13, name: 'Pad Thai', description: 'Noodles with peanuts', category: 'Main', price: 12.50, calories: 600, is_vegetarian: 1, image_url: 'padthai.jpg', is_available: 1 },
    { item_id: 17, restaurant_id: 14, name: 'Milkshake', description: 'Vanilla or Chocolate', category: 'Dessert', price: 5.00, calories: 500, is_vegetarian: 1, image_url: 'shake.jpg', is_available: 1 },
    { item_id: 18, restaurant_id: 15, name: 'Fish and Chips', description: 'Cod and fries', category: 'Main', price: 18.00, calories: 850, is_vegetarian: 0, image_url: 'fishchips.jpg', is_available: 1 },
    { item_id: 19, restaurant_id: 16, name: 'Salmon Box', description: 'Sushi combo', category: 'Main', price: 14.00, calories: 500, is_vegetarian: 0, image_url: 'salmonbox.jpg', is_available: 1 },
    { item_id: 20, restaurant_id: 17, name: 'Lamb Gyro', description: 'Tzatziki & onions', category: 'Main', price: 9.00, calories: 650, is_vegetarian: 0, image_url: 'gyro.jpg', is_available: 1 },
    { item_id: 21, restaurant_id: 18, name: 'Pecan Waffles', description: 'With maple syrup', category: 'Main', price: 10.50, calories: 800, is_vegetarian: 1, image_url: 'waffles.jpg', is_available: 1 },
    { item_id: 22, restaurant_id: 19, name: 'Patatas Bravas', description: 'Spicy potatoes', category: 'Tapas', price: 7.00, calories: 450, is_vegetarian: 1, image_url: 'patatas.jpg', is_available: 1 },
    { item_id: 23, restaurant_id: 20, name: 'Bucket of Chicken', description: '8 pieces', category: 'Main', price: 22.00, calories: 2000, is_vegetarian: 0, image_url: 'chicken.jpg', is_available: 1 },
    { item_id: 24, restaurant_id: 21, name: 'Truffle Burger', description: 'With truffle mayo', category: 'Main', price: 16.00, calories: 950, is_vegetarian: 0, image_url: 'truffle.jpg', is_available: 1 },
    { item_id: 25, restaurant_id: 22, name: 'Omakase Set', description: 'Chef selection', category: 'Main', price: 45.00, calories: 600, is_vegetarian: 0, image_url: 'omakase.jpg', is_available: 1 },
    { item_id: 26, restaurant_id: 23, name: 'Pepperoni Slice', description: 'Large NY slice', category: 'Main', price: 4.50, calories: 450, is_vegetarian: 0, image_url: 'slice.jpg', is_available: 1 },
    { item_id: 27, restaurant_id: 24, name: 'Nachos Supremo', description: 'Loaded nachos', category: 'Appetizer', price: 8.50, calories: 800, is_vegetarian: 1, image_url: 'nachos.jpg', is_available: 1 },
    { item_id: 28, restaurant_id: 25, name: 'Samosa Chaat', description: 'Street food classic', category: 'Appetizer', price: 6.00, calories: 350, is_vegetarian: 1, image_url: 'samosa.jpg', is_available: 1 },
    { item_id: 29, restaurant_id: 26, name: 'Spring Rolls', description: 'Crispy rolls', category: 'Appetizer', price: 5.00, calories: 300, is_vegetarian: 1, image_url: 'springrolls.jpg', is_available: 1 },
    { item_id: 30, restaurant_id: 27, name: 'BBQ Ribs', description: 'Half rack', category: 'Main', price: 19.50, calories: 1100, is_vegetarian: 0, image_url: 'ribs.jpg', is_available: 1 },
    { item_id: 31, restaurant_id: 28, name: 'Kale Salad', description: 'With quinoa', category: 'Main', price: 11.00, calories: 400, is_vegetarian: 1, image_url: 'salad.jpg', is_available: 1 },
    { item_id: 32, restaurant_id: 29, name: 'Peking Duck Half', description: 'With pancakes', category: 'Main', price: 25.00, calories: 900, is_vegetarian: 0, image_url: 'duck.jpg', is_available: 1 },
    { item_id: 33, restaurant_id: 30, name: 'Pabellon Arepa', description: 'Beef and plantain', category: 'Main', price: 8.50, calories: 600, is_vegetarian: 0, image_url: 'arepa.jpg', is_available: 1 }
  ],
  Orders: [
    { order_id: 1, user_id: 1, restaurant_id: 1, total_amount: 13.49, discount_amount: 0.00, payment_method: 'card', status: 'delivered', order_time: '2023-10-05 12:30:00', estimated_delivery_time: '2023-10-05 13:00:00', delivery_notes: 'Leave at door' },
    { order_id: 2, user_id: 2, restaurant_id: 2, total_amount: 25.00, discount_amount: 2.00, payment_method: 'cash', status: 'preparing', order_time: '2023-10-06 18:00:00', estimated_delivery_time: '2023-10-06 18:40:00', delivery_notes: '' },
    { order_id: 3, user_id: 3, restaurant_id: 3, total_amount: 14.50, discount_amount: 0.00, payment_method: 'wallet', status: 'pending', order_time: '2023-10-07 19:30:00', estimated_delivery_time: '2023-10-07 20:00:00', delivery_notes: 'Call on arrival' },
    { order_id: 4, user_id: 4, restaurant_id: 4, total_amount: 19.00, discount_amount: 0.00, payment_method: 'card', status: 'out_for_delivery', order_time: '2023-10-08 12:45:00', estimated_delivery_time: '2023-10-08 13:10:00', delivery_notes: '' },
    { order_id: 5, user_id: 5, restaurant_id: 5, total_amount: 33.50, discount_amount: 5.00, payment_method: 'card', status: 'delivered', order_time: '2023-10-09 20:00:00', estimated_delivery_time: '2023-10-09 20:45:00', delivery_notes: 'Extra spicy' },
    { order_id: 6, user_id: 6, restaurant_id: 6, total_amount: 26.00, discount_amount: 0.00, payment_method: 'cash', status: 'cancelled', order_time: '2023-10-10 14:00:00', estimated_delivery_time: '2023-10-10 14:30:00', delivery_notes: 'Changed mind' },
    { order_id: 7, user_id: 7, restaurant_id: 7, total_amount: 56.00, discount_amount: 0.00, payment_method: 'card', status: 'accepted', order_time: '2023-10-11 18:30:00', estimated_delivery_time: '2023-10-11 19:20:00', delivery_notes: '' },
    { order_id: 8, user_id: 8, restaurant_id: 8, total_amount: 11.50, discount_amount: 0.00, payment_method: 'wallet', status: 'delivered', order_time: '2023-10-12 13:15:00', estimated_delivery_time: '2023-10-12 13:40:00', delivery_notes: 'Side door' },
    { order_id: 9, user_id: 9, restaurant_id: 9, total_amount: 16.00, discount_amount: 0.00, payment_method: 'card', status: 'out_for_delivery', order_time: '2023-10-13 19:45:00', estimated_delivery_time: '2023-10-13 20:20:00', delivery_notes: '' },
    { order_id: 10, user_id: 10, restaurant_id: 10, total_amount: 20.00, discount_amount: 0.00, payment_method: 'cash', status: 'preparing', order_time: '2023-10-14 01:30:00', estimated_delivery_time: '2023-10-14 01:55:00', delivery_notes: 'Do not ring bell' },
    { order_id: 11, user_id: 11, restaurant_id: 11, total_amount: 32.00, discount_amount: 0.00, payment_method: 'card', status: 'delivered', order_time: '2023-10-15 20:10:00', estimated_delivery_time: '2023-10-15 20:50:00', delivery_notes: '' },
    { order_id: 12, user_id: 12, restaurant_id: 12, total_amount: 17.00, discount_amount: 0.00, payment_method: 'cash', status: 'delivered', order_time: '2023-10-16 23:50:00', estimated_delivery_time: '2023-10-17 00:10:00', delivery_notes: '' },
    { order_id: 13, user_id: 13, restaurant_id: 13, total_amount: 25.00, discount_amount: 0.00, payment_method: 'wallet', status: 'pending', order_time: '2023-10-17 19:20:00', estimated_delivery_time: '2023-10-17 19:55:00', delivery_notes: '' },
    { order_id: 14, user_id: 14, restaurant_id: 14, total_amount: 10.00, discount_amount: 0.00, payment_method: 'card', status: 'delivered', order_time: '2023-10-18 15:00:00', estimated_delivery_time: '2023-10-18 15:15:00', delivery_notes: '' },
    { order_id: 15, user_id: 15, restaurant_id: 15, total_amount: 36.00, discount_amount: 0.00, payment_method: 'card', status: 'out_for_delivery', order_time: '2023-10-19 18:40:00', estimated_delivery_time: '2023-10-19 19:25:00', delivery_notes: '' },
    { order_id: 16, user_id: 16, restaurant_id: 16, total_amount: 28.00, discount_amount: 0.00, payment_method: 'wallet', status: 'preparing', order_time: '2023-10-20 12:30:00', estimated_delivery_time: '2023-10-20 12:50:00', delivery_notes: 'Provide chopsticks' },
    { order_id: 17, user_id: 17, restaurant_id: 17, total_amount: 18.00, discount_amount: 0.00, payment_method: 'cash', status: 'delivered', order_time: '2023-10-21 21:00:00', estimated_delivery_time: '2023-10-21 21:25:00', delivery_notes: '' },
    { order_id: 18, user_id: 18, restaurant_id: 18, total_amount: 21.00, discount_amount: 0.00, payment_method: 'card', status: 'accepted', order_time: '2023-10-22 09:30:00', estimated_delivery_time: '2023-10-22 10:00:00', delivery_notes: 'Extra syrup' },
    { order_id: 19, user_id: 19, restaurant_id: 19, total_amount: 14.00, discount_amount: 0.00, payment_method: 'card', status: 'delivered', order_time: '2023-10-23 20:45:00', estimated_delivery_time: '2023-10-23 21:25:00', delivery_notes: '' },
    { order_id: 20, user_id: 20, restaurant_id: 20, total_amount: 44.00, discount_amount: 0.00, payment_method: 'cash', status: 'pending', order_time: '2023-10-24 18:15:00', estimated_delivery_time: '2023-10-24 18:50:00', delivery_notes: '' },
    { order_id: 21, user_id: 21, restaurant_id: 21, total_amount: 16.00, discount_amount: 0.00, payment_method: 'card', status: 'delivered', order_time: '2023-10-25 13:00:00', estimated_delivery_time: '2023-10-25 13:30:00', delivery_notes: 'Front desk' },
    { order_id: 22, user_id: 22, restaurant_id: 22, total_amount: 45.00, discount_amount: 0.00, payment_method: 'card', status: 'preparing', order_time: '2023-10-26 19:00:00', estimated_delivery_time: '2023-10-26 19:40:00', delivery_notes: 'Allergies: shellfish' },
    { order_id: 23, user_id: 23, restaurant_id: 23, total_amount: 9.00, discount_amount: 0.00, payment_method: 'cash', status: 'pending', order_time: '2023-10-27 12:30:00', estimated_delivery_time: '2023-10-27 13:00:00', delivery_notes: '' },
    { order_id: 24, user_id: 24, restaurant_id: 24, total_amount: 17.00, discount_amount: 0.00, payment_method: 'wallet', status: 'accepted', order_time: '2023-10-28 14:00:00', estimated_delivery_time: '2023-10-28 14:30:00', delivery_notes: 'Extra napkins' },
    { order_id: 25, user_id: 25, restaurant_id: 25, total_amount: 12.00, discount_amount: 0.00, payment_method: 'card', status: 'delivered', order_time: '2023-10-29 18:30:00', estimated_delivery_time: '2023-10-29 19:00:00', delivery_notes: '' },
    { order_id: 26, user_id: 26, restaurant_id: 26, total_amount: 10.00, discount_amount: 0.00, payment_method: 'cash', status: 'cancelled', order_time: '2023-10-30 19:00:00', estimated_delivery_time: '2023-10-30 19:00:00', delivery_notes: 'Restaurant closed' },
    { order_id: 27, user_id: 27, restaurant_id: 27, total_amount: 39.00, discount_amount: 0.00, payment_method: 'card', status: 'out_for_delivery', order_time: '2023-10-31 20:00:00', estimated_delivery_time: '2023-10-31 20:45:00', delivery_notes: 'Call when near' },
    { order_id: 28, user_id: 28, restaurant_id: 28, total_amount: 22.00, discount_amount: 0.00, payment_method: 'wallet', status: 'delivered', order_time: '2023-11-01 12:45:00', estimated_delivery_time: '2023-11-01 13:10:00', delivery_notes: '' },
    { order_id: 29, user_id: 29, restaurant_id: 29, total_amount: 25.00, discount_amount: 0.00, payment_method: 'card', status: 'accepted', order_time: '2023-11-02 19:15:00', estimated_delivery_time: '2023-11-02 19:40:00', delivery_notes: '' },
    { order_id: 30, user_id: 30, restaurant_id: 30, total_amount: 17.00, discount_amount: 0.00, payment_method: 'card', status: 'pending', order_time: '2023-11-03 20:30:00', estimated_delivery_time: '2023-11-03 21:00:00', delivery_notes: 'Buzz 101' }
  ],
  Order_Items: [
    { order_item_id: 1, order_id: 1, item_id: 1, quantity: 1, unit_price: 8.99, subtotal: 8.99, discount_applied: 0.00, special_instructions: 'No onions', is_prepared: 1 },
    { order_item_id: 2, order_id: 1, item_id: 2, quantity: 1, unit_price: 4.50, subtotal: 4.50, discount_applied: 0.00, special_instructions: 'Extra cheese', is_prepared: 1 },
    { order_item_id: 3, order_id: 2, item_id: 3, quantity: 2, unit_price: 12.00, subtotal: 24.00, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 4, order_id: 3, item_id: 5, quantity: 1, unit_price: 14.50, subtotal: 14.50, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 5, order_id: 4, item_id: 6, quantity: 2, unit_price: 9.50, subtotal: 19.00, discount_applied: 0.00, special_instructions: 'Mild salsa', is_prepared: 1 },
    { order_item_id: 6, order_id: 5, item_id: 7, quantity: 2, unit_price: 15.00, subtotal: 30.00, discount_applied: 0.00, special_instructions: 'Extra rice', is_prepared: 1 },
    { order_item_id: 7, order_id: 5, item_id: 8, quantity: 1, unit_price: 3.50, subtotal: 3.50, discount_applied: 0.00, special_instructions: '', is_prepared: 1 },
    { order_item_id: 8, order_id: 6, item_id: 9, quantity: 2, unit_price: 13.00, subtotal: 26.00, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 9, order_id: 7, item_id: 10, quantity: 2, unit_price: 28.00, subtotal: 56.00, discount_applied: 0.00, special_instructions: 'Medium rare', is_prepared: 0 },
    { order_item_id: 10, order_id: 8, item_id: 11, quantity: 1, unit_price: 11.50, subtotal: 11.50, discount_applied: 0.00, special_instructions: 'No tomato', is_prepared: 1 },
    { order_item_id: 11, order_id: 9, item_id: 12, quantity: 2, unit_price: 8.00, subtotal: 16.00, discount_applied: 0.00, special_instructions: '', is_prepared: 1 },
    { order_item_id: 12, order_id: 10, item_id: 13, quantity: 2, unit_price: 10.00, subtotal: 20.00, discount_applied: 0.00, special_instructions: 'Extra guac', is_prepared: 0 },
    { order_item_id: 13, order_id: 11, item_id: 14, quantity: 2, unit_price: 16.00, subtotal: 32.00, discount_applied: 0.00, special_instructions: '', is_prepared: 1 },
    { order_item_id: 14, order_id: 12, item_id: 15, quantity: 2, unit_price: 8.50, subtotal: 17.00, discount_applied: 0.00, special_instructions: 'No garlic sauce', is_prepared: 1 },
    { order_item_id: 15, order_id: 13, item_id: 16, quantity: 2, unit_price: 12.50, subtotal: 25.00, discount_applied: 0.00, special_instructions: 'Extra peanuts', is_prepared: 0 },
    { order_item_id: 16, order_id: 14, item_id: 17, quantity: 2, unit_price: 5.00, subtotal: 10.00, discount_applied: 0.00, special_instructions: 'Chocolate', is_prepared: 1 },
    { order_item_id: 17, order_id: 15, item_id: 18, quantity: 2, unit_price: 18.00, subtotal: 36.00, discount_applied: 0.00, special_instructions: 'Extra tartar sauce', is_prepared: 1 },
    { order_item_id: 18, order_id: 16, item_id: 19, quantity: 2, unit_price: 14.00, subtotal: 28.00, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 19, order_id: 17, item_id: 20, quantity: 2, unit_price: 9.00, subtotal: 18.00, discount_applied: 0.00, special_instructions: 'Extra onion', is_prepared: 1 },
    { order_item_id: 20, order_id: 18, item_id: 21, quantity: 2, unit_price: 10.50, subtotal: 21.00, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 21, order_id: 19, item_id: 22, quantity: 1, unit_price: 7.00, subtotal: 7.00, discount_applied: 0.00, special_instructions: '', is_prepared: 1 },
    { order_item_id: 22, order_id: 20, item_id: 23, quantity: 1, unit_price: 22.00, subtotal: 22.00, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 23, order_id: 21, item_id: 24, quantity: 1, unit_price: 16.00, subtotal: 16.00, discount_applied: 0.00, special_instructions: '', is_prepared: 1 },
    { order_item_id: 24, order_id: 22, item_id: 25, quantity: 1, unit_price: 45.00, subtotal: 45.00, discount_applied: 0.00, special_instructions: 'No shellfish', is_prepared: 0 },
    { order_item_id: 25, order_id: 23, item_id: 26, quantity: 2, unit_price: 4.50, subtotal: 9.00, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 26, order_id: 24, item_id: 27, quantity: 2, unit_price: 8.50, subtotal: 17.00, discount_applied: 0.00, special_instructions: 'Extra cheese', is_prepared: 0 },
    { order_item_id: 27, order_id: 25, item_id: 28, quantity: 2, unit_price: 6.00, subtotal: 12.00, discount_applied: 0.00, special_instructions: '', is_prepared: 1 },
    { order_item_id: 28, order_id: 26, item_id: 29, quantity: 2, unit_price: 5.00, subtotal: 10.00, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 29, order_id: 27, item_id: 30, quantity: 2, unit_price: 19.50, subtotal: 39.00, discount_applied: 0.00, special_instructions: 'Extra BBQ sauce', is_prepared: 0 },
    { order_item_id: 30, order_id: 28, item_id: 31, quantity: 2, unit_price: 11.00, subtotal: 22.00, discount_applied: 0.00, special_instructions: '', is_prepared: 1 },
    { order_item_id: 31, order_id: 29, item_id: 32, quantity: 1, unit_price: 25.00, subtotal: 25.00, discount_applied: 0.00, special_instructions: '', is_prepared: 0 },
    { order_item_id: 32, order_id: 30, item_id: 33, quantity: 2, unit_price: 8.50, subtotal: 17.00, discount_applied: 0.00, special_instructions: 'Extra hot sauce', is_prepared: 0 }
  ]
};

export default function App() {
  const [query, setQuery] = useState('SELECT * FROM Users;');
  const [results, setResults] = useState<{ columns: string[], rows: any[][] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTable, setActiveTable] = useState<string>('Users');
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeSidebarTab, setActiveSidebarTab] = useState<'schema' | 'history'>('schema');
  const [queryHistory, setQueryHistory] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  
  useEffect(() => {
    // Initialize alasql tables with mockData once
    Object.keys(mockSchema).forEach(tableName => {
      alasql(`DROP TABLE IF EXISTS ${tableName}`);
      alasql(`CREATE TABLE ${tableName}`);
      alasql.tables[tableName].data = mockData[tableName];
    });
  }, []);

  const handleFormat = () => {
    try {
      const formatted = format(query, { language: 'mysql', tabWidth: 2, keywordCase: 'upper' });
      setQuery(formatted);
    } catch (err: any) {
      setError("Format error: " + err.message);
    }
  };

  const insertTextAtCursor = (textToInsert: string) => {
    const textarea = document.querySelector('textarea');
    if (!textarea) {
      // Fallback
      setQuery(prev => prev + ' ' + textToInsert);
      return;
    }
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newQuery = query.substring(0, start) + textToInsert + query.substring(end);
    setQuery(newQuery);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + textToInsert.length, start + textToInsert.length);
    }, 0);
  };

  const gatherCompletions = (currentWord: string) => {
    const keywords = ['SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'ON', 'AS', 'AND', 'OR', 'NOT', 'NULL', 'IS', 'ORDER', 'BY', 'GROUP', 'HAVING', 'LIMIT', 'OFFSET'];
    const tables = Object.keys(mockSchema);
    const columns = Object.values(mockSchema).flatMap(cols => cols.map(c => c.name));
    const all = Array.from(new Set([...keywords, ...tables, ...columns]));
    
    if (!currentWord.trim()) return [];
    
    const lowerWord = currentWord.toLowerCase();
    return all.filter(w => w.toLowerCase().startsWith(lowerWord) && w.toLowerCase() !== lowerWord).slice(0, 5);
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    const textarea = document.querySelector('textarea');
    if (textarea) {
      const pos = textarea.selectionStart;
      const textBeforeCursor = val.substring(0, pos);
      const match = textBeforeCursor.match(/[a-zA-Z0-9_]+$/);
      if (match) {
        setSuggestions(gatherCompletions(match[0]));
      } else {
        setSuggestions([]);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab' && suggestions.length > 0) {
      e.preventDefault();
      const textarea = document.querySelector('textarea');
      if (!textarea) return;
      const pos = textarea.selectionStart;
      const textBeforeCursor = query.substring(0, pos);
      const match = textBeforeCursor.match(/[a-zA-Z0-9_]+$/);
      if (match) {
        const replaceLen = match[0].length;
        const insertText = suggestions[0];
        const newQuery = query.substring(0, pos - replaceLen) + insertText + query.substring(pos);
        setQuery(newQuery);
        setSuggestions([]);
        setTimeout(() => {
          textarea.focus();
          textarea.setSelectionRange(pos - replaceLen + insertText.length, pos - replaceLen + insertText.length);
        }, 0);
      }
    }
  };


  const downloadCSV = () => {
    if (!results) return;
    const csvContent = [
      results.columns.join(','),
      ...results.rows.map(e => e.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'query_results.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const addToHistory = (sql: string) => {
    const trimmed = sql.trim();
    if (trimmed) {
      setQueryHistory(prev => {
        const next = prev.filter(q => q !== trimmed);
        return [trimmed, ...next].slice(0, 50);
      });
    }
  };

  const handleRunQuery = async () => {
    setError(null);
    setResults(null);
    
    if (!query.trim()) {
      setError("Please enter a SQL query.");
      return;
    }

    setIsExecuting(true);

    // Interactive Mock Logic for Demo Purposes within AI Studio Sandbox
    setTimeout(() => {
      let hasError = false;
      try {
        const data = alasql(query);
        if (Array.isArray(data)) {
          if (data.length > 0) {
            const columns = Object.keys(data[0]);
            const rows = data.map((r: any) => Object.values(r));
            setResults({ columns, rows });
          } else {
             if(query.trim().toUpperCase().startsWith('SELECT')) {
                setResults({ columns: ['Message'], rows: [['Success: 0 rows returned']] });
             } else {
                setResults({ columns: ['Status'], rows: [['Query executed successfully. (Mock mode active - session data modified)'] ]});
             }
          }
        } else {
          // Some queries might not return an array
          setResults({ columns: ['Status'], rows: [['Query executed successfully.']] });
        }
      } catch (err: any) {
        hasError = true;
        setError("Error: " + err.message);
      }
      setIsExecuting(false);
      if (!hasError && query.trim().length > 0) {
        addToHistory(query);
      }
    }, 400); // simulate network delay
  };

  return (
    <div className="h-screen w-full bg-bg text-white flex flex-col font-sans overflow-hidden selection:bg-accent/30 selection:text-white">
      {/* Header */}
      <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-card/80 backdrop-blur-xl z-20 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-indigo-700 text-white flex items-center justify-center shadow-lg shadow-accent/20">
            <Database size={16} strokeWidth={2.5} />
          </div>
          <span className="font-semibold tracking-tight text-zinc-100">DBMS Client</span>
          <div className="h-4 w-px bg-border mx-2"></div>
          <div className="flex items-center gap-2 px-2 py-1 bg-accent/10 border border-accent/20 rounded-md">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
            <span className="text-xs font-medium text-accent">Food Ordering App</span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Schema Viewer & History */}
        <div className="w-72 border-r border-border bg-bg flex flex-col flex-shrink-0 overflow-y-hidden relative group/sidebar">
          {/* Sidebar Tabs */}
          <div className="flex w-full border-b border-border bg-card/50">
            <button 
              onClick={() => setActiveSidebarTab('schema')}
              className={`flex-1 p-3 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${activeSidebarTab === 'schema' ? 'text-accent border-b-2 border-accent bg-accent/5' : 'text-text-dim hover:text-gray-300'}`}
            >
              <LayoutTemplate size={14} /> Schema
            </button>
            <button 
              onClick={() => setActiveSidebarTab('history')}
              className={`flex-1 p-3 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${activeSidebarTab === 'history' ? 'text-accent border-b-2 border-accent bg-accent/5' : 'text-text-dim hover:text-gray-300'}`}
            >
              <Clock size={14} /> History
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {activeSidebarTab === 'schema' ? (
              <div className="p-4 space-y-4">
                {Object.entries(mockSchema).map(([tableName, columns]) => (
                  <div key={tableName} className="rounded-lg border border-border bg-card overflow-hidden">
                    <button 
                      onClick={() => setActiveTable(tableName)}
                      className={`w-full flex items-center justify-between p-3 text-sm font-medium transition-colors ${activeTable === tableName ? 'bg-accent/10 border-b border-accent/20 text-accent' : 'hover:bg-border/50 text-gray-300'}`}
                    >
                      <div className="flex items-center gap-2">
                        <TableIcon size={16} className={activeTable === tableName ? 'text-accent' : 'text-text-dim'} />
                        {tableName}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-bg px-2 py-0.5 rounded text-text-dim">{columns.length} cols</span>
                        <div 
                          onClick={(e) => { e.stopPropagation(); insertTextAtCursor(tableName); }}
                          className="px-2 py-0.5 rounded bg-accent/20 text-accent opacity-0 group-hover/sidebar:opacity-100 transition-opacity hover:bg-accent/40"
                          title="Insert Table Name"
                        >
                          <MousePointer2 size={12} />
                        </div>
                      </div>
                    </button>
                    {activeTable === tableName && (
                      <div className="bg-card p-2 flex flex-col gap-1 border-t border-border">
                        {columns.map((col, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs px-2 py-1.5 rounded hover:bg-border/30 group/col relative">
                            <div className="flex items-center gap-2">
                              {col.key === 'PK' ? <Key size={12} className="text-yellow-500" /> : col.key === 'FK' ? <Link size={12} className="text-blue-400" /> : <div className="w-3" />}
                              <span className="font-mono text-zinc-300">{col.name}</span>
                            </div>
                            <span className="font-mono text-text-dim text-[10px] pr-6">{col.type}</span>
                            <button
                              onClick={() => insertTextAtCursor(col.name)}
                              className="absolute right-2 opacity-0 group-hover/col:opacity-100 text-accent hover:text-blue-400 p-1"
                              title="Insert Column"
                            >
                              <MousePointer2 size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {queryHistory.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Clock size={32} strokeWidth={1} className="text-text-dim/30 mb-3" />
                    <p className="text-sm text-text-dim/60 font-medium tracking-wide">No queries yet</p>
                    <p className="text-[11px] text-text-dim/40 mt-1">Run a query to see it here</p>
                  </div>
                ) : (
                  queryHistory.map((histItem, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setQuery(histItem)}
                      className="group/hist p-3 bg-card border border-border rounded-lg text-xs font-mono text-zinc-400 hover:text-zinc-200 hover:border-accent/40 hover:bg-accent/5 cursor-pointer transition-all shadow-sm max-h-24 overflow-hidden relative"
                    >
                      <div className="overflow-hidden overflow-ellipsis whitespace-pre break-all h-full opacity-80 group-hover/hist:opacity-100 transition-opacity">
                        {histItem}
                      </div>
                      <div className="absolute top-2 right-2 opacity-0 group-hover/hist:opacity-100 bg-card/80 p-1 rounded text-accent backdrop-blur-sm">
                        <Play size={12} fill="currentColor" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Center/Right Panel: Query Editor & Results */}
        <div className="flex-1 flex flex-col overflow-hidden bg-bg bg-dot-pattern relative">
          
          {/* Query Editor */}
          <div className="h-1/2 min-h-[300px] border-b border-border flex flex-col p-6 flex-shrink-0 bg-bg/60 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                  <Terminal size={16} /> SQL Query Editor
                </h2>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleFormat}
                    className="text-text-dim hover:text-accent p-1.5 rounded transition-colors"
                    title="Format SQL"
                  >
                    <AlignLeft size={16} />
                  </button>
                  <button 
                    onClick={() => setQuery('')}
                    className="text-text-dim hover:text-red-400 p-1.5 rounded transition-colors"
                    title="Clear Editor"
                  >
                    <Eraser size={16} />
                  </button>
                </div>
              </div>
              <button 
                onClick={handleRunQuery}
                disabled={isExecuting}
                className={`px-5 py-2 rounded-lg text-sm font-semibold tracking-wide flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${isExecuting ? 'bg-zinc-800 text-zinc-400' : 'bg-accent hover:bg-indigo-500 text-white shadow-lg shadow-accent/25 hover:shadow-accent/40'}`}
              >
                {isExecuting ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} fill="currentColor" />}
                Run Query
              </button>
            </div>
            <div className="flex-1 bg-card group focus-within:ring-1 focus-within:ring-accent/50 border border-border focus-within:border-accent/40 rounded-xl shadow-inner relative flex flex-col transition-all">
              <div className="absolute top-0 left-0 w-12 h-full bg-[#1e1e24] border-r border-border/50 select-none pointer-events-none z-0 rounded-l-xl overflow-hidden">
                <div className="w-full h-full overflow-hidden">
                  <div className="flex flex-col items-end pr-3 pt-4 pb-6 min-h-full">
                    {query.split('\n').map((_, i) => (
                      <div key={i} className="text-text-dim/40 text-[13px] font-mono h-5 leading-[20px]">{i + 1}</div>
                    ))}
                  </div>
                </div>
              </div>

              {suggestions.length > 0 && (
                <div className="absolute top-0 left-16 mt-2 z-50 bg-card border border-border rounded shadow-xl py-1 px-1 flex gap-1">
                  {suggestions.map((s, i) => (
                    <button
                      key={s}
                      onMouseDown={(e) => {
                        e.preventDefault(); // Stop blur
                        const textarea = document.querySelector('textarea');
                        if (!textarea) return;
                        const pos = textarea.selectionStart;
                        const textBeforeCursor = query.substring(0, pos);
                        const match = textBeforeCursor.match(/[a-zA-Z0-9_]+$/);
                        if (match) {
                            const replaceLen = match[0].length;
                            const insertText = s + ' ';
                            const newQuery = query.substring(0, pos - replaceLen) + insertText + query.substring(pos);
                            setQuery(newQuery);
                            setSuggestions([]);
                            setTimeout(() => {
                              textarea.focus();
                              textarea.setSelectionRange(pos - replaceLen + insertText.length, pos - replaceLen + insertText.length);
                            }, 0);
                        }
                      }}
                      className={`text-xs font-mono px-2 py-1 rounded transition-colors ${i === 0 ? 'bg-accent text-white' : 'hover:bg-border/50 text-zinc-300'}`}
                    >
                      {s} {i === 0 && <span className="text-white/50 text-[10px] ml-1">Tab</span>}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex-1 ml-12 overflow-auto" onScroll={(e) => {
                const target = e.target as HTMLDivElement;
                const numbers = target.previousElementSibling?.firstElementChild;
                if (numbers) numbers.scrollTop = target.scrollTop;
              }}>
                <Editor
                  value={query}
                  onValueChange={handleQueryChange}
                  highlight={code => Prism.highlight(code, Prism.languages.sql, 'sql')}
                  padding={16}
                  onKeyDown={handleKeyDown}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 13,
                    minHeight: '100%',
                    backgroundColor: 'transparent',
                    lineHeight: '20px',
                  }}
                  className="text-gray-200 resize-none outline-none z-10 w-full"
                  textareaClassName="focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="flex-1 flex flex-col p-6 overflow-hidden bg-bg/80 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                <TableIcon size={16} /> Query Results
              </h2>
              {results && results.rows.length > 0 && (
                <button 
                  onClick={downloadCSV}
                  className="flex items-center gap-2 bg-card hover:bg-border px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-zinc-300 hover:text-white transition-colors shadow-sm"
                >
                  <Download size={14} /> Export CSV
                </button>
              )}
            </div>
            
            <div className="flex-1 border border-border bg-card rounded-xl shadow-2xl relative overflow-hidden flex flex-col">
              {error ? (
                <div className="flex items-start gap-4 p-8 text-red-400 bg-red-400/5 h-full">
                  <AlertCircle size={24} className="flex-shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <h3 className="font-semibold text-red-500 mb-2 text-base">Execution Error</h3>
                    <p className="font-mono text-[13px] leading-relaxed text-red-400/90 whitespace-pre-wrap">{error}</p>
                  </div>
                </div>
              ) : results ? (
                <div className="overflow-auto flex-1 w-full relative group custom-scrollbar bg-card">
                  <table className="w-full text-left text-sm text-gray-300 min-w-max border-collapse">
                    <thead className="text-[11px] uppercase tracking-wider bg-zinc-900 border-b border-border/70 text-text-dim sticky top-0 z-10 shadow-sm">
                      <tr>
                        {results.columns.map((col, idx) => (
                          <th key={idx} className="px-6 py-3 font-semibold font-sans border-r border-border/20 last:border-r-0 whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {results.rows.map((row, rowIdx) => (
                        <tr key={rowIdx} className="border-b border-border/30 hover:bg-white/[0.03] even:bg-white/[0.01] transition-colors group/row">
                          {row.map((cell, cellIdx) => (
                            <td key={cellIdx} className="px-6 py-3 font-mono text-[13px] text-zinc-400 border-r border-border/20 last:border-r-0 max-w-sm truncate" title={String(cell)}>
                              {cell === null ? <span className="text-zinc-600 italic">NULL</span> : String(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {results.rows.length === 0 && (
                     <div className="w-full h-full flex flex-col items-center justify-center text-text-dim gap-4 m-auto inset-0 absolute pointer-events-none">
                       <CheckCircle2 size={32} className="text-zinc-700" />
                       <span className="text-sm font-medium">Query executed successfully, 0 rows returned.</span>
                     </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-text-dim/40 gap-6">
                  <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-border flex items-center justify-center shadow-inner">
                    <TableIcon size={32} strokeWidth={1.5} className="text-zinc-700" />
                  </div>
                  <p className="text-sm font-medium">Results will appear here</p>
                </div>
              )}
              
              {results && !error && (
                <div className="px-5 py-2.5 border-t border-border bg-zinc-900/50 text-[11px] uppercase tracking-wider text-text-dim flex justify-between items-center flex-shrink-0">
                  <span className="font-semibold text-zinc-400">{results.rows.length} rows</span>
                  <span className="flex items-center gap-1.5 text-success font-medium"><CheckCircle2 size={14} /> Query OK</span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
