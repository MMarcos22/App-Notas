import { c as defineEventHandler, e as sendRedirect } from '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const background_get = defineEventHandler((event) => {
  return sendRedirect(event, "/icons/background.png", 302);
});

export { background_get as default };
//# sourceMappingURL=background.get.mjs.map
