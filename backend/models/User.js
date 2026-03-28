const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    trim: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    lowercase: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  studentId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    trim: true
  },
  school: {
    type: DataTypes.STRING,
    allowNull: false,
    trim: true
  },
  grade: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 12
    }
  },
  bio: {
    type: DataTypes.TEXT,
    defaultValue: ''
  },
  profileImg: {
    type: DataTypes.STRING,
    defaultValue: ''
  }
}, {
  tableName: 'Users',
  timestamps: true
});

module.exports = User;

