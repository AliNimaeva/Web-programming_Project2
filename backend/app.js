var express = require('express');
var app = express();
var bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

var db = require('./app/config/db.config.js'); // подключение настроек базы данных

db.sequelize.sync({ force: false }); // force обозначает автоматическое создание таблиц в базе данных при запуске проекта

app.listen(3000);

var user = require('./app/routes/userRoute.js');
user(app);

var studentGroup = require('./app/routes/studentGroupRoute.js');
studentGroup(app);

var studentRoute = require('./app/routes/studentRoute.js');
studentRoute(app);

var discipline = require('./app/routes/disciplineRoute.js');
discipline(app);

var teacherRoute = require('./app/routes/teacherRoute.js');
teacherRoute(app);

var disciplineTeacher = require('./app/routes/disciplineTeacherRoute.js');
disciplineTeacher(app);