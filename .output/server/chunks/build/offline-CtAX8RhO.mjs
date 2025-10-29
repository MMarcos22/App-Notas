import { u as useRouter } from './server.mjs';
import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'vue-router';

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
