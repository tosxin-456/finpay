const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Test = sequelize.define('test', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'user_id'
        }
    },
}, {
    tableName: 'test',
    timestamps:true
});

module.exports = Test;