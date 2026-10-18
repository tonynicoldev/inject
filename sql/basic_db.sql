CREATE DATABASE IF NOT EXISTS basic;
use basic;
DROP TABLE IF EXISTS `names`;
CREATE TABLE `names` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(45) NOT NULL,
  `last_name` varchar(45) NOT NULL,
  `age` int NOT NULL,
  PRIMARY KEY (`id`)
);

INSERT INTO names (first_name, last_name, age) VALUES
('Alice', 'Turner', 29),
('Michael', 'Hughes', 41),
('Sophie', 'Reed', 33),
('Daniel', 'Carter', 52),
('Emily', 'Shaw', 27),
('Thomas', 'Barker', 38),
('Laura', 'Fletcher', 45),
('James', 'Walton', 31),
('Chloe', 'Stevens', 22),
('Robert', 'Khan', 56);
