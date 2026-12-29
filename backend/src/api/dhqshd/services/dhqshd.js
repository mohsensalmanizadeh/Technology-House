'use strict';

/**
 * dhqshd service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::dhqshd.dhqshd');
