// app/routes/disciplineRoute.js
module.exports = (app) => {
    const discipline = require('../controller/disciplineController.js');

    // Получение списка учебных дисциплин
    app.get('/api/listDisciplines', discipline.findAll);

    // Получение дисциплины по ID
    app.get('/api/discipline/:id', discipline.findById);

    // Добавление учебной дисциплины
    app.post('/api/addDiscipline', discipline.create);

    // Обновление учебной дисциплины
    app.post('/api/updateDiscipline/:id', discipline.update);

    // Удаление учебной дисциплины
    app.post('/api/deleteDiscipline/:id', discipline.delete);
};