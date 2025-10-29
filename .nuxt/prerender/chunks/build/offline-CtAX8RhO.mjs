import { u as useRouter } from './server.mjs';
import { defineComponent, useSSRContext } from 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/vue/index.mjs';
import { ssrRenderAttrs } from 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/vue/server-renderer/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/h3/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/devalue/index.js';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/ufo/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/@unhead/ssr/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/unhead/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/destr/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/hookable/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/node-mock-http/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/unstorage/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/unstorage/drivers/fs.mjs';
import 'file:///C:/Users/claud/Desktop/notas-rapidas/node_modules/nuxt/dist/core/runtime/nitro/cache-driver.js';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/ohash/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/klona/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/defu/dist/defu.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/scule/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/pathe/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/@unhead/shared/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/unctx/dist/index.mjs';
import 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/vue-router/vue-router.node.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "offline",
  __ssrInlineRender: true,
  setup(__props) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<main${ssrRenderAttrs(_attrs)}><div class="container offline-shell"><div class="glass" role="status"><div class="status-pill status-pill--offline"><span aria-hidden="true">\u26D4</span> Sin conexi\xF3n </div><h1>Seguimos contigo aunque no haya Internet</h1><p> Tus notas est\xE1n guardadas de forma segura en este dispositivo. Puedes consultarlas y editarlas sin problema. Cuando vuelvas a conectarte, todo seguir\xE1 igual. </p><p class="muted"> Pista: agrega esta p\xE1gina a tu pantalla de inicio para tener acceso instant\xE1neo cuando lo necesites. </p><button class="btn btn-primary" type="button">Volver a mis notas</button></div></div></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/offline.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=offline-CtAX8RhO.mjs.map
