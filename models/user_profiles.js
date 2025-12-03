"use strict";
const { Model } = require("sequelize");

module.exports = (Sequelize, DataTypes, sequelize) => {
  class UserProfiles extends Model {}
  UserProfiles.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      userId: {
        field: "user_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      score: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0.0 },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        onUpdate: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "UserProfiles",
      tableName: "user_profiles",
      timestamps: false,
    }
  );
  return UserProfiles;
};
