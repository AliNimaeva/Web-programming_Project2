module.exports = (app) => {
    const teacher = require('../controller/teacherController.js');
    // Получение списка преподавателей
    app.get('/api/listTeachers', teacher.findAll);

    // Получение преподавателя по ID
    app.get('/api/teacher/:id', teacher.findById);

    // Добавление преподавателя
    app.post('/api/addTeacher', teacher.create);

    // Обновление преподавателя
    app.post('/api/updateTeacher/:id', teacher.update);

    // Удаление преподавателя
    app.post('/api/deleteTeacher/:id', teacher.delete);
};