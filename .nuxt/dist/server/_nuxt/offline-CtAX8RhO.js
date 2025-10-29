import { u as useRouter } from "../server.mjs";
import { defineComponent, useSSRContext } from "vue";
import { ssrRenderAttrs } from "vue/server-renderer";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "ufo";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "offline",
  __ssrInlineRender: true,
  setup(__props) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<main${ssrRenderAttrs(_attrs)}><div class="container offline-shell"><div class="glass" role="status"><div class="status-pill status-pill--offline"><span aria-hidden="true">⛔</span> Sin conexión </div><h1>Seguimos contigo aunque no haya Internet</h1><p> Tus notas están guardadas de forma segura en este dispositivo. Puedes consultarlas y editarlas sin problema. Cuando vuelvas a conectarte, todo seguirá igual. </p><p class="muted"> Pista: agrega esta página a tu pantalla de inicio para tener acceso instantáneo cuando lo necesites. </p><button class="btn btn-primary" type="button">Volver a mis notas</button></div></div></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/offline.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=offline-CtAX8RhO.js.map
