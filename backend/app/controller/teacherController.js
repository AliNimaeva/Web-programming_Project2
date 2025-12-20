var db = require('../config/db.config.js');
var Teacher = db.teacher;
var globalFunctions = require('../config/global.functions.js');

// Получение списка всех преподавателей
exports.findAll = (req, res) => {
    db.sequelize.query(
        `SELECT * FROM teachers`, {
        type: db.sequelize.QueryTypes.SELECT
    })
        .then(objects => {
            globalFunctions.sendResult(res, objects);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Добавление преподавателя
exports.create = (req, res) => {
    Teacher.create({
        user_id: req.body.user_id,
        fio: req.body.fio,
        academic_degree: req.body.academic_degree,
        position: req.body.position
    })
        .then(object => {
            globalFunctions.sendResult(res, object);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Обновление данных преподавателя по id
exports.update = (req, res) => {
    Teacher.update({
        user_id: req.body.user_id,
        fio: req.body.fio,
        academic_degree: req.body.academic_degree,
        position: req.body.position
    },
        {
            where: {
                id: req.params.id
            }
        })
        .then(object => {
            globalFunctions.sendResult(res, object);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Удаление преподавателя по id
exports.delete = (req, res) => {
    Teacher.destroy({
        where: {
            id: req.params.id
        }
    })
        .then(() => {
            globalFunctions.sendResult(res, 'Преподаватель удален');
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Получение преподавателя по ID
exports.findById = (req, res) => {
    Teacher.findByPk(req.params.id)
        .then(object => {
            globalFunctions.sendResult(res, object);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};