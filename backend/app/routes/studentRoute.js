// app/routes/studentRoute.js
module.exports = (app) => {
    const student = require('../controller/studentController.js');
    
    // Получение списка студентов
    app.get('/api/listStudents', student.findAll);
    
    // Получение студента по ID
    app.get('/api/student/:id', student.findById);
    
    // Добавление студента
    app.post('/api/addStudent', student.create);
    
    // Обновление студента
    app.post('/api/updateStudent/:id', student.update);
    
    // Удаление студента
    app.post('/api/deleteStudent/:id', student.delete);
    
    // Получение студентов по группе
    app.get('/api/studentsByStudentGroup/studentGroupId=:student_group_id', student.findByGroup);
};