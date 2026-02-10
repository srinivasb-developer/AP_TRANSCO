"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class equipment_testing_details extends Model {
    static associate(models) {
      const { equipment_testing_action_details } = models;

      // Parent → Child
      equipment_testing_details.hasMany(
        equipment_testing_action_details,
        {
          foreignKey: "activity_no",
          sourceKey: "activity_no",
        }
      );
    }
  }

  equipment_testing_details.init(
    {
      equipment_testing_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      activity_no: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      activity_type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      activity_period: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      test_status: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      test_data: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      test_report_file_path: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      created_by: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      level_of_approval: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: "equipment_testing_details",
      tableName: "equipment_testing_details",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return equipment_testing_details;
};
