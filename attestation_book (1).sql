-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Хост: 127.0.0.1
-- Время создания: Дек 20 2025 г., 09:38
-- Версия сервера: 10.4.32-MariaDB
-- Версия PHP: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- База данных: `attestation_book`
--

-- --------------------------------------------------------

--
-- Структура таблицы `attestation_book`
--

CREATE TABLE `attestation_book` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `discipline_id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `attestation_type_id` int(11) NOT NULL,
  `grade` int(11) DEFAULT NULL,
  `passed` tinyint(1) DEFAULT NULL,
  `date_of_pass` date DEFAULT NULL,
  `academic_year` int(11) NOT NULL,
  `semester` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Структура таблицы `attestation_types`
--

CREATE TABLE `attestation_types` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `short_name` varchar(10) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Структура таблицы `disciplines`
--

CREATE TABLE `disciplines` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `code` varchar(20) NOT NULL,
  `hours` int(11) NOT NULL,
  `semester` int(11) NOT NULL,
  `is_exam` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `disciplines`
--

INSERT INTO `disciplines` (`id`, `name`, `code`, `hours`, `semester`, `is_exam`, `createdAt`, `updatedAt`) VALUES
(1, 'Математическая логика', 'MATH101', 120, 1, 1, '2025-12-20 15:12:54', '2025-12-20 15:12:54'),
(2, 'Веб-рограммирование', 'CS201', 90, 2, 1, '2025-12-20 15:12:54', '2025-12-20 15:12:54'),
(3, 'История', 'HIST101', 60, 1, 0, '2025-12-20 15:12:54', '2025-12-20 15:12:54'),
(4, 'Теория систем', 'THSY201', 150, 3, 1, '2025-12-20 15:12:54', '2025-12-20 15:12:54');

-- --------------------------------------------------------

--
-- Структура таблицы `discipline_teacher`
--

CREATE TABLE `discipline_teacher` (
  `id` int(11) NOT NULL,
  `discipline_id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `academic_year` int(11) NOT NULL,
  `semester` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `discipline_teacher`
--

INSERT INTO `discipline_teacher` (`id`, `discipline_id`, `teacher_id`, `academic_year`, `semester`, `createdAt`, `updatedAt`) VALUES
(1, 1, 1, 2024, 1, '2025-12-20 16:30:30', '2025-12-20 16:30:30'),
(2, 2, 1, 2024, 2, '2025-12-20 16:30:30', '2025-12-20 16:30:30'),
(3, 2, 2, 2024, 1, '2025-12-20 16:30:30', '2025-12-20 16:30:30'),
(4, 3, 3, 2024, 1, '2025-12-20 16:30:30', '2025-12-20 16:30:30'),
(5, 4, 1, 2024, 1, '2025-12-20 16:30:30', '2025-12-20 16:30:30'),
(6, 4, 4, 2024, 2, '2025-12-20 16:30:30', '2025-12-20 16:30:30');

-- --------------------------------------------------------

--
-- Структура таблицы `groups`
--

CREATE TABLE `groups` (
  `id` int(11) NOT NULL,
  `name` varchar(20) NOT NULL,
  `year_of_admission` int(11) NOT NULL,
  `faculty` varchar(100) NOT NULL,
  `specialty` varchar(150) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `groups`
--

INSERT INTO `groups` (`id`, `name`, `year_of_admission`, `faculty`, `specialty`, `createdAt`, `updatedAt`) VALUES
(1, 'ПИ-20-1', 2020, 'Прикладная информатика', 'Проектирование информационных систем и технологий', '2025-12-20 13:10:11', '2025-12-20 13:10:11'),
(2, 'ПИ-20-2', 2020, 'Прикладная информатика', 'Проектирование информационных систем и технологий', '2025-12-20 13:10:11', '2025-12-20 13:10:11'),
(3, 'ФИ-21-1', 2021, 'Фундоментальная информатика', 'Информационные системы и технологии', '2025-12-20 13:10:11', '2025-12-20 13:10:11'),
(4, 'ФИ-22-1', 2022, 'Фундоментальная информатика', 'Информационные системы и технологии', '2025-12-20 13:10:11', '2025-12-20 13:10:11');

-- --------------------------------------------------------

--
-- Структура таблицы `students`
--

CREATE TABLE `students` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `last_name` varchar(50) DEFAULT NULL,
  `first_name` varchar(50) DEFAULT NULL,
  `middle_name` varchar(50) DEFAULT NULL,
  `group_id` int(11) NOT NULL,
  `student_id_number` varchar(20) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `students`
--

INSERT INTO `students` (`id`, `user_id`, `last_name`, `first_name`, `middle_name`, `group_id`, `student_id_number`, `createdAt`, `updatedAt`) VALUES
(5, 1, 'Иванов', 'Иван', 'Иванович', 1, 'ЗК-2020001', '2025-12-20 14:12:12', '2025-12-20 14:12:12'),
(6, 2, 'Петрова', 'Мария', 'Сергеевна', 1, 'ЗК-2020002', '2025-12-20 14:12:12', '2025-12-20 14:12:12'),
(7, 3, 'Сидоров', 'Алексей', 'Петрович', 2, 'ЗК-2020101', '2025-12-20 14:12:12', '2025-12-20 14:12:12'),
(8, 4, 'Козлова', 'Екатерина', 'Александровна', 2, 'ЗК-2020102', '2025-12-20 14:12:12', '2025-12-20 14:12:12'),
(9, 5, 'Смирнов', 'Дмитрий', 'Владимирович', 3, 'ЗК-2021001', '2025-12-20 14:12:12', '2025-12-20 14:12:12'),
(10, 6, 'Волкова', 'Анна', 'Михайловна', 3, 'ЗК-2021002', '2025-12-20 14:12:12', '2025-12-20 14:12:12');

-- --------------------------------------------------------

--
-- Структура таблицы `teachers`
--

CREATE TABLE `teachers` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `fio` varchar(100) NOT NULL,
  `academic_degree` varchar(100) DEFAULT NULL,
  `position` varchar(100) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `teachers`
--

INSERT INTO `teachers` (`id`, `user_id`, `fio`, `academic_degree`, `position`, `createdAt`, `updatedAt`) VALUES
(1, 1, 'Громов Александр Викторович', 'Доктор технических наук', 'Профессор кафедры кибернетики', '2025-12-20 15:30:56', '2025-12-20 15:30:56'),
(2, 2, 'Соколова Ирина Михайловна', 'Кандидат физико-математических наук', 'Доцент кафедры высшей математики', '2025-12-20 15:30:56', '2025-12-20 15:30:56'),
(3, 3, 'Белов Максим Олегович', 'Доктор экономических наук', 'Заведующий кафедрой финансов', '2025-12-20 15:30:56', '2025-12-20 15:30:56'),
(4, 4, 'Воронина Ольга Сергеевна', 'Кандидат исторических наук', 'Старший преподаватель кафедры истории', '2025-12-20 15:30:56', '2025-12-20 15:30:56');

-- --------------------------------------------------------

--
-- Структура таблицы `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(150) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `createdAt`, `updatedAt`) VALUES
(1, 'admin', 'admin123', '2025-12-20 12:25:06', '2025-12-20 12:25:06'),
(2, 'student1', 'pass123', '2025-12-20 12:25:06', '2025-12-20 12:25:06'),
(3, 'student2', 'pass456', '2025-12-20 12:25:06', '2025-12-20 12:25:06'),
(4, 'teacher1', 'teach123', '2025-12-20 12:25:06', '2025-12-20 12:25:06'),
(5, 'ivanov_i', 'student123', '2025-12-20 14:08:38', '2025-12-20 14:08:38'),
(6, 'petrova_m', 'student456', '2025-12-20 14:08:38', '2025-12-20 14:08:38'),
(7, 'sidorov_a', 'student789', '2025-12-20 14:08:38', '2025-12-20 14:08:38'),
(8, 'kozlov_e', 'student101', '2025-12-20 14:08:38', '2025-12-20 14:08:38'),
(9, 'smirnov_d', 'student112', '2025-12-20 14:08:38', '2025-12-20 14:08:38'),
(10, 'volkov_a', 'student131', '2025-12-20 14:08:38', '2025-12-20 14:08:38'),
(11, 'gromov.alex', '$2a$10$gromovpass123', '2025-12-20 15:30:56', '2025-12-20 15:30:56'),
(12, 'sokolova.irina', '$2a$10$sokolovapass456', '2025-12-20 15:30:56', '2025-12-20 15:30:56'),
(13, 'belov.maxim', '$2a$10$belovpass789', '2025-12-20 15:30:56', '2025-12-20 15:30:56'),
(14, 'voronina.olga', '$2a$10$voroninapass012', '2025-12-20 15:30:56', '2025-12-20 15:30:56'),
(15, 'zaitsev.andrey', '$2a$10$zaitsevpass345', '2025-12-20 15:30:56', '2025-12-20 15:30:56');

--
-- Индексы сохранённых таблиц
--

--
-- Индексы таблицы `attestation_book`
--
ALTER TABLE `attestation_book`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_id` (`student_id`),
  ADD KEY `discipline_id` (`discipline_id`),
  ADD KEY `teacher_id` (`teacher_id`),
  ADD KEY `attestation_type_id` (`attestation_type_id`);

--
-- Индексы таблицы `attestation_types`
--
ALTER TABLE `attestation_types`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Индексы таблицы `disciplines`
--
ALTER TABLE `disciplines`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`);

--
-- Индексы таблицы `discipline_teacher`
--
ALTER TABLE `discipline_teacher`
  ADD PRIMARY KEY (`id`),
  ADD KEY `discipline_id` (`discipline_id`),
  ADD KEY `teacher_id` (`teacher_id`);

--
-- Индексы таблицы `groups`
--
ALTER TABLE `groups`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Индексы таблицы `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `student_id_number` (`student_id_number`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `group_id` (`group_id`);

--
-- Индексы таблицы `teachers`
--
ALTER TABLE `teachers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Индексы таблицы `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT для сохранённых таблиц
--

--
-- AUTO_INCREMENT для таблицы `attestation_book`
--
ALTER TABLE `attestation_book`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT для таблицы `attestation_types`
--
ALTER TABLE `attestation_types`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT для таблицы `disciplines`
--
ALTER TABLE `disciplines`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT для таблицы `discipline_teacher`
--
ALTER TABLE `discipline_teacher`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT для таблицы `groups`
--
ALTER TABLE `groups`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT для таблицы `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT для таблицы `teachers`
--
ALTER TABLE `teachers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT для таблицы `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- Ограничения внешнего ключа сохраненных таблиц
--

--
-- Ограничения внешнего ключа таблицы `attestation_book`
--
ALTER TABLE `attestation_book`
  ADD CONSTRAINT `attestation_book_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `attestation_book_ibfk_2` FOREIGN KEY (`discipline_id`) REFERENCES `disciplines` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `attestation_book_ibfk_3` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `attestation_book_ibfk_4` FOREIGN KEY (`attestation_type_id`) REFERENCES `attestation_types` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ограничения внешнего ключа таблицы `discipline_teacher`
--
ALTER TABLE `discipline_teacher`
  ADD CONSTRAINT `discipline_teacher_ibfk_1` FOREIGN KEY (`discipline_id`) REFERENCES `disciplines` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `discipline_teacher_ibfk_2` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ограничения внешнего ключа таблицы `students`
--
ALTER TABLE `students`
  ADD CONSTRAINT `students_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `students_ibfk_2` FOREIGN KEY (`group_id`) REFERENCES `groups` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ограничения внешнего ключа таблицы `teachers`
--
ALTER TABLE `teachers`
  ADD CONSTRAINT `teachers_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
