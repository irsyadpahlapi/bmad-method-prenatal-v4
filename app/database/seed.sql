-- Seed data untuk food items (makanan Indonesia)
INSERT INTO food_items (name, name_en, calories, protein, fat, carbs, vitamins_json, category, portion_size) VALUES
-- Karbohidrat / Grains
('Nasi Putih', 'White Rice', 130, 2.7, 0.3, 28.0, '{"vitamin_b1": 0.02, "vitamin_b3": 0.4}', 'grains', '100g'),
('Roti Gandum', 'Whole Wheat Bread', 247, 13.0, 3.4, 41.0, '{"vitamin_b1": 0.4, "vitamin_b2": 0.2, "iron": 3.6}', 'grains', '100g'),
('Kentang', 'Potato', 77, 2.0, 0.1, 17.0, '{"vitamin_c": 20, "vitamin_b6": 0.3}', 'grains', '100g'),
('Ubi Jalar', 'Sweet Potato', 86, 1.6, 0.1, 20.0, '{"vitamin_a": 14187, "vitamin_c": 2.4}', 'grains', '100g'),

-- Protein Hewani / Animal Protein
('Ayam Tanpa Kulit', 'Skinless Chicken', 165, 31.0, 3.6, 0.0, '{"vitamin_b3": 10.0, "vitamin_b6": 0.5}', 'protein', '100g'),
('Ikan Salmon', 'Salmon', 208, 20.0, 13.0, 0.0, '{"vitamin_d": 570, "vitamin_b12": 3.2, "omega_3": 2260}', 'protein', '100g'),
('Telur Ayam', 'Chicken Egg', 155, 13.0, 11.0, 1.1, '{"vitamin_a": 540, "vitamin_d": 82, "vitamin_b12": 0.9}', 'protein', '1 butir (50g)'),
('Daging Sapi Tanpa Lemak', 'Lean Beef', 250, 26.0, 15.0, 0.0, '{"iron": 2.6, "zinc": 6.0, "vitamin_b12": 2.4}', 'protein', '100g'),
('Ikan Tuna', 'Tuna', 132, 28.0, 1.3, 0.0, '{"vitamin_d": 50, "vitamin_b12": 2.2}', 'protein', '100g'),

-- Protein Nabati / Plant Protein
('Tempe', 'Tempeh', 193, 20.0, 11.0, 7.6, '{"calcium": 155, "iron": 2.7}', 'protein', '100g'),
('Tahu', 'Tofu', 76, 8.0, 4.8, 1.9, '{"calcium": 350, "iron": 5.4}', 'protein', '100g'),
('Kacang Merah', 'Red Beans', 127, 8.7, 0.5, 22.8, '{"folate": 130, "iron": 2.9}', 'protein', '100g'),
('Kacang Hijau', 'Mung Beans', 105, 7.0, 0.4, 19.0, '{"folate": 159, "vitamin_b1": 0.2}', 'protein', '100g'),

-- Sayuran / Vegetables
('Bayam', 'Spinach', 23, 2.9, 0.4, 3.6, '{"vitamin_a": 9377, "vitamin_c": 28, "iron": 2.7, "folate": 194}', 'vegetables', '100g'),
('Brokoli', 'Broccoli', 34, 2.8, 0.4, 7.0, '{"vitamin_c": 89, "vitamin_k": 101, "folate": 63}', 'vegetables', '100g'),
('Wortel', 'Carrot', 41, 0.9, 0.2, 10.0, '{"vitamin_a": 16706, "vitamin_k": 13}', 'vegetables', '100g'),
('Tomat', 'Tomato', 18, 0.9, 0.2, 3.9, '{"vitamin_c": 14, "vitamin_a": 833}', 'vegetables', '100g'),
('Kacang Panjang', 'Long Beans', 47, 2.8, 0.4, 8.0, '{"vitamin_c": 19, "folate": 62}', 'vegetables', '100g'),

-- Buah-buahan / Fruits
('Pisang', 'Banana', 89, 1.1, 0.3, 23.0, '{"vitamin_c": 8.7, "vitamin_b6": 0.4, "potassium": 358}', 'fruits', '100g (1 buah)'),
('Jeruk', 'Orange', 47, 0.9, 0.1, 12.0, '{"vitamin_c": 53, "folate": 30}', 'fruits', '100g (1 buah)'),
('Pepaya', 'Papaya', 43, 0.5, 0.3, 11.0, '{"vitamin_c": 62, "vitamin_a": 950}', 'fruits', '100g'),
('Apel', 'Apple', 52, 0.3, 0.2, 14.0, '{"vitamin_c": 4.6}', 'fruits', '100g (1 buah)'),
('Alpukat', 'Avocado', 160, 2.0, 15.0, 9.0, '{"vitamin_k": 21, "folate": 81, "vitamin_e": 2.1}', 'fruits', '100g'),
('Mangga', 'Mango', 60, 0.8, 0.4, 15.0, '{"vitamin_c": 36, "vitamin_a": 1082}', 'fruits', '100g'),

-- Susu & Produk Susu / Dairy
('Susu Sapi', 'Cow Milk', 61, 3.2, 3.3, 4.8, '{"calcium": 113, "vitamin_d": 50, "vitamin_b12": 0.5}', 'dairy', '100ml'),
('Yogurt Plain', 'Plain Yogurt', 59, 3.5, 0.4, 4.7, '{"calcium": 121, "vitamin_b12": 0.4}', 'dairy', '100g'),
('Keju Cheddar', 'Cheddar Cheese', 402, 25.0, 33.0, 1.3, '{"calcium": 721, "vitamin_a": 1242}', 'dairy', '100g'),

-- Kacang-kacangan & Biji / Nuts & Seeds
('Kacang Almond', 'Almonds', 579, 21.0, 50.0, 22.0, '{"vitamin_e": 25, "calcium": 269}', 'nuts', '100g'),
('Kacang Tanah', 'Peanuts', 567, 26.0, 49.0, 16.0, '{"vitamin_e": 8.3, "folate": 240}', 'nuts', '100g'),

-- Minyak & Lemak Sehat / Healthy Fats
('Minyak Zaitun', 'Olive Oil', 884, 0.0, 100.0, 0.0, '{"vitamin_e": 14, "vitamin_k": 60}', 'fats', '100ml');
