"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("views", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      video_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      completion_percent: {
        type: Sequelize.FLOAT,
        allowNull: false,
        defaultValue: 0.0,
      },
      score: { type: Sequelize.FLOAT, allowNull: false, defaultValue: 0.0 },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
        onUpdate: Sequelize.NOW,
      },
    });
    await queryInterface.addIndex("views", ["user_id"], {
      unique: false,
      name: "idx-user-id",
    });
    await queryInterface.addIndex("views", ["video_id"], {
      unique: false,
      name: "idx-video-id",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("views");
  },
};
