module.exports = function (sequelize, DataTypes) {
    return sequelize.define('disciplines', {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(150),
            allowNull: false
        },
        code: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true
        },
        hours: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        semester: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        is_exam: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        }
    }, {
        timestamps: true,
        underscored: false
    });
};