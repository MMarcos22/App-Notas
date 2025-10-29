import { defineEventHandler, sendRedirect } from 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/h3/dist/index.mjs';

const background_get = defineEventHandler((event) => {
  return sendRedirect(event, "/icons/background.png", 302);
});

export { background_get as default };
//# sourceMappingURL=background.get.mjs.map
