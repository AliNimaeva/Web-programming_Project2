module.exports = function (sequelize, DataTypes) {
    return sequelize.define('groups', {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true
        },
        year_of_admission: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        faculty: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        specialty: {
            type: DataTypes.STRING(150),
            allowNull: false
        }
    }, {
        timestamps: true,
        underscored: false
    });
};