const { Model } = require("sequelize");

module.exports = (Sequelize, DataTypes, sequelize) => {
  class Users extends Model {}
  Users.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: { type: DataTypes.ENUM("Mr.", "Mrs.", "Miss"), allowNull: true },
      firstName: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "first_name",
      },
      lastName: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "last_name",
      },
      email: { type: DataTypes.STRING(100), allowNull: false },
      enabled: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 },
      department: {
        type: DataTypes.ENUM("HR", "MARKETING", "SALES", "SERVICES", "TECH"),
        allowNull: false,
      },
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
      modelName: "Users",
      tableName: "users",
      timestamps: false,
    }
  );
  return Users;
};
