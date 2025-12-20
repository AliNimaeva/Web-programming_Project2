var db = require('../config/db.config.js');
var Group = db.group; // название модели смотреть в init-models.js
var globalFunctions = require('../config/global.functions.js');

// Получение всех пользователей
exports.findAll = (req, res) => {
    db.sequelize.query(
        `SELECT * FROM groups`, { // запрос SQL
        type: db.sequelize.QueryTypes.SELECT
    })
        .then(objects => {
            globalFunctions.sendResult(res, objects);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        })
};

// Добавление студенческой группы
exports.create = (req, res) => {
    Group.create({
        name: req.body.name,
        year_of_admission: req.body.year_of_admission,
        faculty: req.body.faculty,
        specialty: req.body.specialty
    }).then(object => {
        globalFunctions.sendResult(res, object);
    }).catch(err => {
        globalFunctions.sendError(res, err);
    })
};

// Обновление данных студенческой группы по id
exports.update = (req, res) => {
    Group.update({
        name: req.body.name,
        year_of_admission: req.body.year_of_admission,
        faculty: req.body.faculty,
        specialty: req.body.specialty
    },
        {
            where: {
                id: req.params.id
            }
        }
    ).then(object => {
        globalFunctions.sendResult(res, object);
    }).catch(err => {
        globalFunctions.sendError(res, err);
    })
};

// Удаление студенческой группы по id
exports.delete = (req, res) => {
    Group.destroy({
        where: {
            id: req.params.id
        }
    }).then(() => {
        globalFunctions.sendResult(res, 'Группа удалена');
    }).catch(err => {
        globalFunctions.sendError(res, err);
    });
};

// Получение данных студенческой группы по id
exports.findById = (req, res) => {
    Group.findByPk(req.params.id)
        .then(object => {
            globalFunctions.sendResult(res, object);
        })
        .catch(err => {
            globalFunctions.sendError(res, err);
        })
};


