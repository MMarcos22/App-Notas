import { defineComponent, unref, computed, ref, provide, createElementBlock, readonly, useId, watch, toRef, isRef, reactive, mergeProps, nextTick, toRaw, useSSRContext } from 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderTeleport, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrIncludeBooleanAttr } from 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/vue/server-renderer/index.mjs';
import { _ as _export_sfc, a as useNuxtApp } from './server.mjs';
import { set } from 'file://C:/Users/claud/Desktop/notas-rapidas/node_modules/idb-keyval/dist/index.js';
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

const clientOnlySymbol = Symbol.for("nuxt:client-only");
const __nuxt_component_0 = defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
  setup(_, { slots, attrs }) {
    const mounted = ref(false);
    provide(clientOnlySymbol, true);
    return (props) => {
      var _a;
      if (mounted.value) {
        return (_a = slots.default) == null ? void 0 : _a.call(slots);
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) {
        return slot();
      }
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = props.fallbackTag || props.placeholderTag || "span";
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "NoteForm",
  __ssrInlineRender: true,
  emits: ["submit"],
  setup(__props, { emit: __emit }) {
    const title = ref("");
    const content = ref("");
    const isSubmitting = ref(false);
    ref(null);
    const errors = reactive({ title: null, content: null });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<form${ssrRenderAttrs(mergeProps({
        class: "note-form",
        novalidate: ""
      }, _attrs))} data-v-168e8212><header class="note-form__header" data-v-168e8212><div class="note-form__icon" aria-hidden="true" data-v-168e8212>\u{1F4DD}</div><div data-v-168e8212><h2 id="note-form-heading" data-v-168e8212>Agrega una nueva nota</h2><p class="note-form__subtitle" data-v-168e8212> Guarda tus ideas, recordatorios o apuntes y mantenlas disponibles aun sin conexi\xF3n. </p></div></header><div class="note-form__fields" role="group" aria-labelledby="note-form-heading" data-v-168e8212><div class="form-field" data-v-168e8212><div class="form-field__meta" data-v-168e8212><label for="note-title" data-v-168e8212>T\xEDtulo</label><span class="muted" aria-hidden="true" data-v-168e8212>Obligatorio</span></div><input id="note-title" class="input"${ssrRenderAttr("value", unref(title))} type="text" name="title" placeholder="Reuni\xF3n, lista de pendientes, idea..." required data-note-form-first${ssrRenderAttr("aria-invalid", Boolean(unref(errors).title))} aria-describedby="title-help" data-v-168e8212>`);
      if (unref(errors).title) {
        _push(`<p class="form-error" role="alert" data-v-168e8212>${ssrInterpolate(unref(errors).title)}</p>`);
      } else {
        _push(`<p id="title-help" class="form-hint" data-v-168e8212>A\xF1ade un t\xEDtulo claro para encontrarla despu\xE9s.</p>`);
      }
      _push(`</div><div class="form-field" data-v-168e8212><div class="form-field__meta" data-v-168e8212><label for="note-content" data-v-168e8212>Descripci\xF3n</label><span class="muted" aria-hidden="true" data-v-168e8212>Obligatorio</span></div><textarea id="note-content" class="textarea" name="content" placeholder="Escribe tus ideas, apuntes o recordatorios." required rows="6"${ssrRenderAttr("aria-invalid", Boolean(unref(errors).content))} aria-describedby="content-help" data-v-168e8212>${ssrInterpolate(unref(content))}</textarea>`);
      if (unref(errors).content) {
        _push(`<p class="form-error" role="alert" data-v-168e8212>${ssrInterpolate(unref(errors).content)}</p>`);
      } else {
        _push(`<p id="content-help" class="form-hint" data-v-168e8212>Puedes editarla cuando quieras.</p>`);
      }
      _push(`</div></div><footer class="note-form__actions form__actions" data-v-168e8212><button class="btn btn-primary note-form__submit" type="submit"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""} data-v-168e8212>`);
      if (unref(isSubmitting)) {
        _push(`<span class="spinner" aria-hidden="true" data-v-168e8212></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(` ${ssrInterpolate(unref(isSubmitting) ? "Guardando\u2026" : "Guardar nota")}</button></footer></form>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/NoteForm.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const NoteForm = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-168e8212"]]);
const useStateKeyPrefix = "$s";
function useState(...args) {
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") {
    args.unshift(autoKey);
  }
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") {
    throw new TypeError("[nuxt] [useState] key must be a string: " + _key);
  }
  if (init !== void 0 && typeof init !== "function") {
    throw new Error("[nuxt] [useState] init must be a function: " + init);
  }
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state2 = toRef(nuxtApp.payload.state, key);
  if (state2.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return initialValue;
    }
    state2.value = initialValue;
  }
  return state2;
}
const usePWAInstall = () => {
  const deferred = useState("pwaInstallEvent", () => null);
  const canInstall = computed(() => !!deferred.value);
  const promptInstall = async () => {
    if (!deferred.value) return "unavailable";
    const ev = deferred.value;
    deferred.value = null;
    const res = await ev.prompt();
    let outcome = res == null ? void 0 : res.outcome;
    if (!outcome && ev.userChoice) {
      const choice = await ev.userChoice;
      outcome = choice == null ? void 0 : choice.outcome;
    }
    return outcome === "accepted" ? "accepted" : "dismissed";
  };
  return { canInstall, promptInstall };
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "InstallPrompt",
  __ssrInlineRender: true,
  setup(__props) {
    const { canInstall } = usePWAInstall();
    const dismissed = ref(false);
    computed(() => canInstall.value && !dismissed.value);
    const toast = reactive({
      visible: false,
      title: "",
      message: "",
      tone: "success",
      timeout: null
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (toast.visible) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: "install-toast",
          role: "status",
          "aria-live": "polite"
        }, _attrs))} data-v-78e128ec><strong class="install-toast__title" data-v-78e128ec>${ssrInterpolate(toast.title)}</strong><button class="install-toast__dismiss" type="button" aria-label="Cerrar" data-v-78e128ec> \u2715 </button></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/InstallPrompt.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const InstallPrompt = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-78e128ec"]]);
const defaultState = {
  visible: false,
  title: "\xBFEst\xE1s seguro?",
  description: "",
  confirmText: "Aceptar",
  cancelText: "Cancelar",
  tone: "default"
};
const state = reactive({ ...defaultState });
const useConfirmState = () => readonly(state);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ConfirmDialog",
  __ssrInlineRender: true,
  setup(__props) {
    const state2 = useConfirmState();
    const confirmButton = ref(null);
    const cancelButton = ref(null);
    const uid = useId();
    const titleId = computed(() => `confirm-title-${uid}`);
    const descriptionId = computed(() => `confirm-description-${uid}`);
    const focusPrimary = () => {
      nextTick(() => {
        var _a, _b;
        if (state2.tone === "danger") {
          (_a = confirmButton.value) == null ? void 0 : _a.focus();
        } else {
          (_b = cancelButton.value) == null ? void 0 : _b.focus();
        }
      });
    };
    const restoreFocus = () => {
      nextTick(() => {
        var _a;
        (_a = (void 0).querySelector("[data-note-focus-anchor]")) == null ? void 0 : _a.focus();
      });
    };
    watch(
      () => state2.visible,
      (visible) => {
        if (visible) {
          focusPrimary();
        } else {
          restoreFocus();
        }
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(state2).visible) {
          _push2(`<div class="confirm-backdrop" role="presentation"><div class="confirm-dialog glass" role="alertdialog"${ssrRenderAttr("aria-modal", true)}${ssrRenderAttr("aria-labelledby", titleId.value)}${ssrRenderAttr("aria-describedby", descriptionId.value)}><header class="confirm-dialog__header"><div class="confirm-dialog__icon"${ssrRenderAttr("data-tone", unref(state2).tone)}><span aria-hidden="true">${ssrInterpolate(unref(state2).tone === "danger" ? "\u26A0\uFE0F" : "\u{1F4A1}")}</span></div><div class="confirm-dialog__text"><h2${ssrRenderAttr("id", titleId.value)}>${ssrInterpolate(unref(state2).title)}</h2>`);
          if (unref(state2).description) {
            _push2(`<p${ssrRenderAttr("id", descriptionId.value)}>${ssrInterpolate(unref(state2).description)}</p>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</div></header><footer class="confirm-dialog__actions"><button type="button" class="btn btn-muted">${ssrInterpolate(unref(state2).cancelText)}</button><button type="button" class="${ssrRenderClass([unref(state2).tone === "danger" ? "btn-danger" : "btn-primary", "btn"])}">${ssrInterpolate(unref(state2).confirmText)}</button></footer></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ConfirmDialog.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const STORAGE_KEY = "notas-rapidas:v1";
const useNotes = () => {
  const notes = useState("notes", () => []);
  const loaded = useState("notesLoaded", () => false);
  const load = async () => {
    return;
  };
  const persist = async () => {
    const rawNotes = toRaw(notes.value);
    const plainNotes = Array.isArray(rawNotes) ? rawNotes.map((note) => ({ ...note })) : [];
    try {
      await set(STORAGE_KEY, plainNotes);
    } catch (error) {
      console.warn("[notes] No se pudo escribir en IndexedDB.", error);
    }
  };
  const ensureLoaded = async () => {
    if (!loaded.value) {
      await load();
    }
  };
  const create = async (payload) => {
    var _a2;
    var _a, _b;
    await ensureLoaded();
    const now = Date.now();
    const n = {
      id: (_a2 = (_b = (_a = globalThis.crypto) == null ? void 0 : _a.randomUUID) == null ? void 0 : _b.call(_a)) != null ? _a2 : `${now}-${Math.random().toString(36).slice(2)}`,
      title: payload.title.trim(),
      content: payload.content.trim(),
      createdAt: now,
      updatedAt: now
    };
    notes.value.unshift(n);
    await persist();
  };
  const update = async (id, patch) => {
    await ensureLoaded();
    const idx = notes.value.findIndex((n) => n.id === id);
    if (idx === -1) return;
    notes.value[idx] = { ...notes.value[idx], ...patch, updatedAt: Date.now() };
    await persist();
  };
  const remove = async (id) => {
    await ensureLoaded();
    notes.value = notes.value.filter((n) => n.id !== id);
    await persist();
  };
  const clearAll = async () => {
    await ensureLoaded();
    notes.value = [];
    await persist();
  };
  return { notes, load, create, update, remove, clearAll };
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { create } = useNotes();
    const { canInstall } = usePWAInstall();
    const add = async (payload) => {
      await create(payload);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0;
      _push(`<main${ssrRenderAttrs(_attrs)} data-v-7d2abe34><div class="container stack" data-v-7d2abe34><header class="glass app-header" role="banner" data-v-7d2abe34><div class="app-header__top" data-v-7d2abe34><div class="app-header__title" data-v-7d2abe34><h1 data-v-7d2abe34>App de Notas</h1><p class="app-header__subtitle" data-v-7d2abe34>Crea tus notas y puedes consultarlas de manera offline.</p>`);
      if (unref(canInstall)) {
        _push(`<button class="cta-secondary" type="button" data-v-7d2abe34><span aria-hidden="true" data-v-7d2abe34>\u{1F4F2}</span> Instalar la app </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="app-header__cta" data-v-7d2abe34><div class="app-header__meta" aria-label="Caracter\xEDsticas de la aplicaci\xF3n" data-v-7d2abe34><span class="app-header__meta-item" data-v-7d2abe34><span aria-hidden="true" data-v-7d2abe34>\u26A1</span> Guardado instant\xE1neo </span><span class="app-header__meta-item" data-v-7d2abe34><span aria-hidden="true" data-v-7d2abe34>\u{1F4F4}</span> Funciona offline </span><span class="app-header__meta-item" data-v-7d2abe34><span aria-hidden="true" data-v-7d2abe34>\u{1F510}</span> Datos en tu dispositivo </span></div></div></div>`);
      _push(ssrRenderComponent(InstallPrompt, null, null, _parent));
      _push(`</header><section class="glass note-form-panel" aria-labelledby="note-form-heading" data-v-7d2abe34>`);
      _push(ssrRenderComponent(NoteForm, { onSubmit: add }, null, _parent));
      _push(`</section>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7d2abe34"]]);

export { index as default };
//# sourceMappingURL=index-Dkcv4fuL.mjs.map
