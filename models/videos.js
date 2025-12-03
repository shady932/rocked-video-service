const { Model } = require("sequelize");

module.exports = (Sequelize, DataTypes, sequelize) => {
  class Videos extends Model {}
  Videos.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: { type: DataTypes.STRING(255), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      url: { type: DataTypes.STRING(300), allowNull: false },
      publishedAt: {
        field: "published_at",
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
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
      modelName: "Videos",
      tableName: "videos",
      timestamps: false,
    }
  );
  return Videos;
};
