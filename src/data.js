export const center = {
 name: 'Академия Роста', city: 'Верхняя Пышма', address: 'ул. Калинина, 33',
 phone: '+7 (900) 032-32-27', phoneHref: '+79000323227', email: 'vip.galishina@mail.ru',
};

export const programs = [
 { id: 'math', title: 'Математика', category: 'Школьные предметы', minAge: 7, maxAge: 16, icon: 'math', color: 'peach', subtitle: 'Сложное становится понятным', description: 'Разбираемся в темах, учимся рассуждать и решать задачи. Постепенно переходим от «не понимаю» к самостоятельному решению.', skills: ['Логическое мышление', 'Решение задач', 'Уверенность на уроках'], format: 'Группа или индивидуально', duration: '45–60 минут', interest: 'thinking' },
 { id: 'robotics', title: 'Робототехника', category: 'Технологии', minAge: 6, maxAge: 12, icon: 'robot', color: 'lavender', subtitle: 'Собрать. Запустить. Удивиться.', description: 'Знакомимся с механизмами, собираем модели и учимся задавать им команды. Идея превращается в работающий проект прямо на занятии.', skills: ['Конструирование', 'Алгоритмы', 'Работа над проектом'], format: 'Небольшая группа', duration: '60 минут', interest: 'building' },
 { id: 'digital', title: 'Цифровые технологии', category: 'Технологии', minAge: 8, maxAge: 14, icon: 'code', color: 'mint', subtitle: 'Быть автором, а не только игроком', description: 'Создаём игры и цифровые проекты. Учимся работать с алгоритмами, пробовать разные решения и объяснять, как устроена собственная программа.', skills: ['Основы программирования', 'Создание игр', 'Цифровое творчество'], format: 'Небольшая группа', duration: '60 минут', interest: 'games' },
 { id: 'chinese', title: 'Китайский язык', category: 'Языки', minAge: 7, maxAge: 14, icon: 'language', color: 'yellow', subtitle: 'Новое слово — новое открытие', description: 'Учимся слышать тоны, читать первые иероглифы и говорить о знакомых вещах. Новые слова закрепляем в диалогах, играх и небольших текстах.', skills: ['Произношение', 'Первые диалоги', 'Чтение иероглифов'], format: 'Группа или индивидуально', duration: '45 минут', interest: 'languages' },
 { id: 'preschool', title: 'Подготовка к школе', category: 'Подготовка', minAge: 5, maxAge: 6, icon: 'book', color: 'rose', subtitle: 'Первый шаг с интересом', description: 'Тренируем внимание, речь и логику. Знакомимся с буквами и числами через понятные задания и постепенно привыкаем учиться.', skills: ['Внимание и память', 'Счёт и речь', 'Готовность к занятиям'], format: 'Небольшая группа', duration: '45 минут', interest: 'school' },
 { id: 'exams', title: 'Подготовка к ОГЭ и ЕГЭ', category: 'Школьные предметы', minAge: 14, maxAge: 18, icon: 'check', color: 'blue', subtitle: 'Понятный план подготовки', description: 'Находим пробелы в математике, разбираем типы экзаменационных задач и учимся проверять свои решения. Двигаемся от базовых тем к сложным.', skills: ['Экзаменационные задачи', 'Системная подготовка', 'Самопроверка'], format: 'Группа или индивидуально', duration: '60 минут', interest: 'thinking' },
];

// Пример расписания для демонстрации интерфейса. Это не действующая сетка центра.
export const schedule = [
 { id: 's1', day: 'Понедельник', time: '16:00', programId: 'math', age: '7–10 лет', minAge: 7, maxAge: 10 },
 { id: 's2', day: 'Понедельник', time: '17:15', programId: 'robotics', age: '6–9 лет', minAge: 6, maxAge: 9 },
 { id: 's3', day: 'Вторник', time: '16:00', programId: 'chinese', age: '7–10 лет', minAge: 7, maxAge: 10 },
 { id: 's4', day: 'Вторник', time: '17:15', programId: 'digital', age: '8–11 лет', minAge: 8, maxAge: 11 },
 { id: 's5', day: 'Среда', time: '15:00', programId: 'preschool', age: '5–6 лет', minAge: 5, maxAge: 6 },
 { id: 's6', day: 'Среда', time: '17:00', programId: 'math', age: '11–14 лет', minAge: 11, maxAge: 14 },
 { id: 's7', day: 'Четверг', time: '16:00', programId: 'robotics', age: '9–12 лет', minAge: 9, maxAge: 12 },
 { id: 's8', day: 'Четверг', time: '17:15', programId: 'chinese', age: '11–14 лет', minAge: 11, maxAge: 14 },
 { id: 's9', day: 'Пятница', time: '16:00', programId: 'digital', age: '11–14 лет', minAge: 11, maxAge: 14 },
 { id: 's10', day: 'Пятница', time: '17:15', programId: 'exams', age: '14–18 лет', minAge: 14, maxAge: 18 },
 { id: 's11', day: 'Суббота', time: '10:00', programId: 'preschool', age: '5–6 лет', minAge: 5, maxAge: 6 },
 { id: 's12', day: 'Суббота', time: '11:15', programId: 'robotics', age: '6–9 лет', minAge: 6, maxAge: 9 },
];
export const weekdays = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
export const interests = [
 { id: 'all', label: 'Пока не знаем' }, { id: 'thinking', label: 'Решать и рассуждать' },
 { id: 'building', label: 'Собирать и мастерить' }, { id: 'games', label: 'Игры и компьютеры' },
 { id: 'languages', label: 'Языки и общение' }, { id: 'school', label: 'Готовиться к школе' },
];
