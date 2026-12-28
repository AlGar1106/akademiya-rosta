export function todayString(date = new Date()) {
 return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}
export function isFutureDate(value, today = todayString()) {
 if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
 const [y, m, d] = value.split('-').map(Number);
 const date = new Date(y, m - 1, d);
 return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d && value >= today;
}
export function validateTrial(values, programs, today = todayString()) {
 const errors = {};
 if (values.parent.trim().length < 2) errors.parent = 'Введите имя родителя: от 2 символов.';
 if (!/^\+?\d{10,15}$/.test(values.phone.trim())) errors.phone = 'Введите 10–15 цифр, можно с плюсом в начале.';
 if (values.child.trim().length < 2) errors.child = 'Введите имя ребёнка: от 2 символов.';
 if (!Number.isInteger(Number(values.age)) || Number(values.age) < 5 || Number(values.age) > 18 || !values.age) errors.age = 'Укажите возраст от 5 до 18 лет.';
 const program = programs.find(p => p.id === values.program);
 if (!program) errors.program = 'Выберите направление.';
 else if (values.age && !errors.age && (Number(values.age) < program.minAge || Number(values.age) > program.maxAge)) errors.program = `Для этого учебного направления указан возраст ${program.minAge}–${program.maxAge} лет. Выберите другое или задайте вопрос центру.`;
 if (!isFutureDate(values.date, today)) errors.date = 'Выберите дату не раньше сегодняшнего дня.';
 if (!['Утро', 'День', 'Вечер'].includes(values.period)) errors.period = 'Выберите удобное время.';
 if (values.comment.trim().length > 500) errors.comment = 'Не более 500 символов.';
 if (!values.consent) errors.consent = 'Для продолжения нужно согласие.';
 return errors;
}
export function validateQuestion(values) {
 const errors = {};
 if (values.name.trim().length < 2) errors.name = 'Введите имя: от 2 символов.';
 if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(values.email.trim())) errors.email = 'Проверьте адрес электронной почты.';
 if (!['Занятия', 'Расписание', 'Организационный вопрос', 'Другое'].includes(values.topic)) errors.topic = 'Выберите тему вопроса.';
 if (values.message.trim().length < 10 || values.message.trim().length > 1000) errors.message = 'Напишите от 10 до 1000 символов.';
 if (!values.consent) errors.consent = 'Для продолжения нужно согласие.';
 return errors;
}
export function filterPrograms(items, age, category = 'Все направления', query = '') {
 return items.filter(p => (!age || (Number(age) >= p.minAge && Number(age) <= p.maxAge)) && (category === 'Все направления' || p.category === category) && (p.title + ' ' + p.description).toLowerCase().includes(query.trim().toLowerCase()));
}
