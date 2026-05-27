import type { Core } from '@strapi/strapi';
import { runBootstrapSeed } from './seed/bootstrap-seed';

export default {
  async register({ strapi }: { strapi: Core.Strapi }) {
    strapi.log.info('UNK Nomand CMS register lifecycle loaded');
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    strapi.log.info('UNK Nomand CMS bootstrap lifecycle loaded');
    await runBootstrapSeed(strapi);
  },

  async destroy({ strapi }: { strapi: Core.Strapi }) {
    strapi.log.info('UNK Nomand CMS destroy lifecycle loaded');
  }
};