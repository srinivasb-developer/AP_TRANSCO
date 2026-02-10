"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class equipment_testing_action_details extends Model {
    static associate(models) {
      const { equipment_testing_details } = models;

      equipment_testing_action_details.belongsTo(
        equipment_testing_details,
        {
          foreignKey: "activity_no",
          targetKey: "activity_no",
        }
      );
    }
  }

  equipment_testing_action_details.init(
    {
      activity_no: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      created_by: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      current_level: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: "equipment_testing_action_details",
      tableName: "equipment_testing_action_details",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return equipment_testing_action_details;
};
