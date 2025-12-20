// app/model/students.js
module.exports = function (sequelize, DataTypes) {
    return sequelize.define('students', {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        last_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        first_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        middle_name: {
            type: DataTypes.STRING(50),
            allowNull: true
        },
        group_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'groups',
                key: 'id'
            }
        },
        student_id_number: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true
        }
    }, {
        timestamps: true,
        underscored: false,
    });
};