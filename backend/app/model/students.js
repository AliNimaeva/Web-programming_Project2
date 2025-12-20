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
        fio: {
            type: DataTypes.STRING(100),
            allowNull: false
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
        underscored: false
    });
};