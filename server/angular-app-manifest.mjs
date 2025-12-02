
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/Proyecto1/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/Proyecto1"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 452, hash: '7ea08643320e8464b5dc1a3832316f0692fbfa2fb5c52a73a2dc18d3719fb202', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 965, hash: 'cbb6a7140db6d9d2288cc5fcd0cc9fbc82064ea17808ce108fb52bcb41ccaaa6', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 21575, hash: '53455d12e74dcdf13d70b3a665a752515171099372625264e01b1b4c32959c75', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
