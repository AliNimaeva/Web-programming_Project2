module.exports = function (sequelize, DataTypes) {
    return sequelize.define('attestation_book', {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        student_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'students',
                key: 'id'
            }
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
        attestation_type_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'attestation_types',
                key: 'id'
            }
        },
        grade: {
            type: DataTypes.INTEGER,
            allowNull: true,
            validate: {
                min: 2,
                max: 5
            }
        },
        passed: {
            type: DataTypes.BOOLEAN,
            allowNull: true
        },
        date_of_pass: {
            type: DataTypes.DATEONLY,
            allowNull: true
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