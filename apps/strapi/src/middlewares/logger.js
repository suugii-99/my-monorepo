'use strict';

/**
 * `logger` middleware
 */

module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    strapi.log.info('Incoming request:', ctx.request.method, ctx.request.url);
    await next();
  };
};
