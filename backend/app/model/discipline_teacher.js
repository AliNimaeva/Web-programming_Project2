module.exports = function (sequelize, DataTypes) {
    return sequelize.define('discipline_teacher', {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        discipline_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'disciplines',
                key: 'id'
            }
        },
        teacher_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'teachers',
                key: 'id'
            }
        },
        academic_year: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        semester: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        timestamps: true,
        underscored: false
    });
};