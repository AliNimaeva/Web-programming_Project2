// app/controller/studentController.js
var db = require('../config/db.config.js');
var Student = db.student; // название модели смотреть в init-models.js
var globalFunctions = require('../config/global.functions.js');

// Получение списка всех студентов
exports.findAll = (req, res) => {
    db.sequelize.query(
        `SELECT students.*, groups.name as group_name 
         FROM students 
         LEFT JOIN groups ON students.group_id = groups.id 
         ORDER BY students.last_name, students.first_name ASC`, {
        type: db.sequelize.QueryTypes.SELECT
    })
        .then(objects => {
            globalFunctions.sendResult(res, objects);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Получение студента по ID
exports.findById = (req, res) => {
    db.sequelize.query(
        `SELECT students.*, groups.name as group_name, groups.faculty, groups.specialty
         FROM students 
         LEFT JOIN groups ON students.group_id = groups.id 
         WHERE students.id = :id`,
        {
            replacements: { id: req.params.id },
            type: db.sequelize.QueryTypes.SELECT
        }
    )
        .then(objects => {
            if (objects.length > 0) {
                globalFunctions.sendResult(res, objects[0]);
            } else {
                globalFunctions.sendResult(res, {});
            }
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};

// Добавление студента
exports.create = (req, res) => {
    Student.create({
        user_id: req.body.user_id,
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        middle_name: req.body.middle_name,
        group_id: req.body.group_id,
        student_id_number: req.body.student_id_number
    }).then(object => {
        globalFunctions.sendResult(res, object);
    }).catch(err => {
        globalFunctions.sendError(res, err);
    });
};

// Обновление данных студента
exports.update = (req, res) => {
    Student.update({
        user_id: req.body.user_id,
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        middle_name: req.body.middle_name,
        group_id: req.body.group_id,
        student_id_number: req.body.student_id_number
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

// Удаление студента
exports.delete = (req, res) => {
    Student.destroy({
        where: {
            id: req.params.id
        }
    }).then(() => {
        globalFunctions.sendResult(res, 'Студент удален');
    }).catch(err => {
        globalFunctions.sendError(res, err);
    });
};

// Получение студентов по группе
exports.findByGroup = (req, res) => {
    db.sequelize.query(
        `SELECT students.*, groups.name as group_name 
         FROM students 
         LEFT JOIN groups ON students.group_id = groups.id 
         WHERE students.group_id = :group_id 
         ORDER BY students.last_name, students.first_name ASC`,
        {
            replacements: { group_id: req.params.student_group_id },
            type: db.sequelize.QueryTypes.SELECT
        }
    )
        .then(objects => {
            globalFunctions.sendResult(res, objects);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        });
};