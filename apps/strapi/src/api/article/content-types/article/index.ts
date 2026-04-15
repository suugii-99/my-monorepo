'use strict';

module.exports = {
  kind: 'collectionType',
  collectionName: 'articles',
  info: {
    singularName: 'article',
    pluralName: 'articles',
    displayName: 'Article',
    description: 'Artikel för knowledge base',
  },
  options: {
    draftAndPublish: true,
  },
  pluginOptions: {},
  attributes: {
    title: {
      type: 'string',
      required: true,
      maxLength: 255,
    },
    slug: {
      type: 'uid',
      targetField: 'title',
    },
    content: {
      type: 'richtext',
      required: true,
    },
    excerpt: {
      type: 'text',
    },
    author: {
      type: 'string',
    },
    publishedAt: {
      type: 'datetime',
    },
  },
};
