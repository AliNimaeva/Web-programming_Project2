module.exports = function (sequelize, DataTypes) {
    return sequelize.define('teachers', {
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
        academic_degree: {
            type: DataTypes.STRING(100),
            allowNull: true
        },
        position: {
            type: DataTypes.STRING(100),
            allowNull: true
        }
    }, {
        timestamps: true,
        underscored: false
    });
};