// This plugin runs on the client-side in the user's workspace iframe.
// Its purpose is to wait until the Nuxt application is fully mounted
// and then notify the parent window (our dashboard) that it is ready.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    console.log('[PXLBT Ready Checker] Nuxt app mounted. Notifying parent window.');
    if (window.parent && window.parent !== window) {
      window.parent.postMessage('nuxt-ready', '*');
    }
  });
}); 