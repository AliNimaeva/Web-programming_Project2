var db = require('../config/db.config.js');
var DisciplineTeacher = db.discipline_teacher; // Используем модель
var globalFunctions = require('../config/global.functions.js');

// Получение информации о том, какие учебные дисциплины ведут преподаватели
exports.findAll = (req, res) => {
    DisciplineTeacher.findAll({
        order: [['academic_year', 'DESC'], ['semester', 'ASC']]
    })
        .then(objects => {
            globalFunctions.sendResult(res, objects);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Назначение преподавателю учебной дисциплины
exports.create = (req, res) => {
    // Сначала проверяем, существует ли уже такое назначение
    DisciplineTeacher.findOne({
        where: {
            teacher_id: req.body.teacher_id,
            discipline_id: req.body.discipline_id,
            academic_year: req.body.academic_year,
            semester: req.body.semester
        }
    })
        .then(existing => {
            if (existing) {
                globalFunctions.sendResult(res, { message: 'Такое назначение уже существует' }, 400);
                return;
            }

            // Создаем новое назначение
            return DisciplineTeacher.create({
                teacher_id: req.body.teacher_id,
                discipline_id: req.body.discipline_id,
                academic_year: req.body.academic_year,
                semester: req.body.semester
            });
        })
        .then(object => {
            if (object) {
                globalFunctions.sendResult(res, object);
            }
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Удаление информации о назначении преподавателю учебной дисциплины
exports.delete = (req, res) => {
    DisciplineTeacher.destroy({
        where: {
            teacher_id: req.params.teacher_id,
            discipline_id: req.params.discipline_id
        }
    })
        .then(() => {
            globalFunctions.sendResult(res, 'Назначение дисциплины удалено');
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};