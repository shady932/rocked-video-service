const { Model } = require("sequelize");

module.exports = (Sequelize, DataTypes, sequelize) => {
  class Views extends Model {}
  Views.init(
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
      videoId: {
        field: "video_id",
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      completionPercent: {
        field: "completion_percent",
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0.0,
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
      modelName: "Views",
      tableName: "views",
      timestamps: false,
    }
  );
  return Views;
};
