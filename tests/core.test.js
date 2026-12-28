import test from 'node:test';
import assert from 'node:assert/strict';
import { programs, schedule } from '../src/data.js';
import { filterPrograms, isFutureDate, validateTrial, validateQuestion } from '../src/validation.js';
const today='2026-12-28';
const trial={parent:'Анна',phone:'+79000323227',child:'Миша',age:'8',program:'math',date:'2026-12-30',period:'Вечер',comment:'',consent:true};
test('Каталог содержит уникальные программы; расписание ссылается на них',()=>{
 assert.equal(new Set(programs.map(p=>p.id)).size,programs.length);
 for(const row of schedule)assert(programs.some(p=>p.id===row.programId));
});
test('Поиск и возрастной фильтр каталога',()=>{
 assert(filterPrograms(programs,'8').every(p=>p.minAge<=8&&p.maxAge>=8));
 assert.equal(filterPrograms(programs,'','Все направления','  КИТАЙСКИЙ ').length,1);
 assert.equal(filterPrograms(programs,'5','Языки').length,0);
 assert(filterPrograms(programs,'','Технологии').every(p=>p.category==='Технологии'));
});
test('Корректная запись принимается',()=>assert.deepEqual(validateTrial(trial,programs,today),{}));
test('Проверяются обязательные поля, телефон, возраст и согласие',()=>{
 for(const [field,value] of [['parent',' '],['phone','123'],['child','А'],['age','4'],['age','19'],['age','8.5'],['program','unknown'],['period','Ночь'],['comment','x'.repeat(501)],['consent',false]])assert(validateTrial({...trial,[field]:value},programs,today)[field],field);
});
test('Возраст должен подходить выбранному направлению',()=>assert(validateTrial({...trial,age:'5',program:'robotics'},programs,today).program));
test('Прошедшая и несуществующая дата отклоняются',()=>{
 assert(!isFutureDate('2026-12-27',today));assert(!isFutureDate('2027-02-31',today));assert(isFutureDate(today,today));
 assert(validateTrial({...trial,date:'2026-12-27'},programs,today).date);
});
test('Форма вопроса принимает корректные данные и отклоняет ошибочные',()=>{
 const good={name:'Анна',email:'anna@example.com',topic:'Занятия',message:'Хочу узнать о занятиях для ребёнка.',consent:true};
 assert.deepEqual(validateQuestion(good),{});
 for(const [field,value] of [['name',' '],['email','bad@'],['topic',''],['message','коротко'],['consent',false]])assert(validateQuestion({...good,[field]:value})[field]);
});
