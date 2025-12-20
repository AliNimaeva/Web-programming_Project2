var DataTypes = require("sequelize").DataTypes;
var _attestation_book = require("./attestation_books");
var _attestation_type = require("./attestation_types");
var _discipline = require("./disciplines");
var _discipline_teacher = require("./discipline_teacher");
var _group = require("./groups");
var _student = require("./students");
var _teacher = require("./teachers");
var _user = require("./users");

function initModels(sequelize) {
  var user = _user(sequelize, DataTypes);
  var group = _group(sequelize, DataTypes);
  var student = _student(sequelize, DataTypes);
  var teacher = _teacher(sequelize, DataTypes);
  var discipline = _discipline(sequelize, DataTypes);
  var discipline_teacher = _discipline_teacher(sequelize, DataTypes);
  var attestation_type = _attestation_type(sequelize, DataTypes);
  var attestation_book = _attestation_book(sequelize, DataTypes);

  attestation_type.hasMany(attestation_book, { foreignKey: "attestation_type_id", onDelete: "CASCADE" });
  discipline.hasMany(attestation_book, { foreignKey: "discipline_id", onDelete: "CASCADE" });
  discipline.hasMany(discipline_teacher, { foreignKey: "discipline_id", onDelete: "CASCADE" });
  group.hasMany(student, { foreignKey: "group_id", onDelete: "CASCADE" });
  student.hasMany(attestation_book, { foreignKey: "student_id", onDelete: "CASCADE" });
  teacher.hasMany(attestation_book, { foreignKey: "teacher_id", onDelete: "CASCADE" });
  teacher.hasMany(discipline_teacher, { foreignKey: "teacher_id", onDelete: "CASCADE" });
  user.hasMany(student, { foreignKey: "user_id", onDelete: "CASCADE" });
  user.hasMany(teacher, { foreignKey: "user_id", onDelete: "CASCADE" });

  attestation_book.belongsTo(attestation_type, { foreignKey: "attestation_type_id" });
  attestation_book.belongsTo(discipline, { foreignKey: "discipline_id" });
  attestation_book.belongsTo(student, { foreignKey: "student_id" });
  attestation_book.belongsTo(teacher, { foreignKey: "teacher_id" });
  discipline_teacher.belongsTo(discipline, { foreignKey: "discipline_id" });
  discipline_teacher.belongsTo(teacher, { foreignKey: "teacher_id" });
  student.belongsTo(group, { foreignKey: "group_id" });
  student.belongsTo(user, { foreignKey: "user_id" });
  teacher.belongsTo(user, { foreignKey: "user_id" });

  return {
    attestation_book,
    attestation_type,
    discipline,
    discipline_teacher,
    group,
    student,
    teacher,
    user,
  };
}

module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;