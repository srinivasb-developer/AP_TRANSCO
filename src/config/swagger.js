const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'AP_TRANSCO APIs',
      version: '1.0.0',
      description: 'AP_TRANSCO SAP & HANA APIs'
    },

    servers: [
      {
        url: 'http://localhost:8000/api'
      }
    ],

    // ✅ THIS IS THE MISSING PART
    components: {
      schemas: {

        EquipmentTestingSuccessResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'boolean',
              example: true
            },
            message: {
              type: 'string',
              example: 'Equipment testing details saved successfully'
            },
            activity_no: {
              type: 'string',
              example: 'AVTY001'
            },
            insertId: {
              type: 'integer',
              example: 1
            }
          }
        },

        ErrorResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              example: 'Request body cannot be empty'
            }
          }
        }

      }
    }
  },

  apis: [
    path.join(__dirname, '../routes/*.js')
  ]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = { swaggerUi, swaggerSpec };
