// app/controller/disciplineController.js
var db = require('../config/db.config.js');
var Discipline = db.discipline; // название модели смотреть в init-models.js
var globalFunctions = require('../config/global.functions.js');

// Получение списка всех учебных дисциплин
exports.findAll = (req, res) => {
    db.sequelize.query(
        `SELECT * FROM disciplines ORDER BY name ASC`, {
        type: db.sequelize.QueryTypes.SELECT
    })
        .then(objects => {
            globalFunctions.sendResult(res, objects);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Получение дисциплины по ID
exports.findById = (req, res) => {
    Discipline.findByPk(req.params.id)
        .then(object => {
            globalFunctions.sendResult(res, object);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Добавление учебной дисциплины
exports.create = (req, res) => {
    Discipline.create({
        name: req.body.name,
        code: req.body.code,
        hours: req.body.hours,
        semester: req.body.semester,
        is_exam: req.body.is_exam || true
    }).then(object => {
        globalFunctions.sendResult(res, object);
    }).catch(err => {
        globalFunctions.sendError(res, err);
    });
};

// Обновление данных учебной дисциплины
exports.update = (req, res) => {
    Discipline.update({
        name: req.body.name,
        code: req.body.code,
        hours: req.body.hours,
        semester: req.body.semester,
        is_exam: req.body.is_exam
    },
    {
        where: {
            id: req.params.id
        }
    }).then(object => {
        globalFunctions.sendResult(res, object);
    }).catch(err => {
        globalFunctions.sendError(res, err);
    });
};

// Удаление учебной дисциплины
exports.delete = (req, res) => {
    Discipline.destroy({
        where: {
            id: req.params.id
        }
    }).then(() => {
        globalFunctions.sendResult(res, 'Дисциплина удалена');
    }).catch(err => {
        globalFunctions.sendError(res, err);
    });
};