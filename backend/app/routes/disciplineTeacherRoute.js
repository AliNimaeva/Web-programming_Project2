module.exports = app => {
    const disciplineTeacher = require('../controller/disciplineTeacherController.js');

    // список назначений
    app.get('/api/listTeacherDiscipline', disciplineTeacher.findAll);

    // добавление назначения
    app.post('/api/addTeacherDiscipline', disciplineTeacher.create);

    // удаление назначения
    app.post('/api/deleteTeacherDiscipline/teacherId=:teacher_id/disciplineId=:discipline_id', disciplineTeacher.delete);

};