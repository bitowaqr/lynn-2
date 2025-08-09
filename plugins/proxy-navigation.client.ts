// This plugin runs inside the user's sandboxed iframe.
// Its sole purpose is to report navigation changes back to the main control panel.
export default defineNuxtPlugin((nuxtApp) => {
  try {
    // This code only runs on the client-side, inside the iframe.
    if (typeof window === 'undefined' || !window.parent) {
      return;
    }
    
    // The main app provides its origin via a query parameter so we know who to talk to.
    const urlParams = new URLSearchParams(window.location.search);
    const parentOrigin = urlParams.get('proxyBase');

    if (!parentOrigin) {
      console.warn('[Proxy Navigation] The parent origin (proxyBase) was not provided. Route reporting will be disabled.');
      return;
    }

    const router = nuxtApp.$router;
    if (!router) {
      console.error('[Proxy Navigation] Nuxt router not available.');
      return;
    }

    // This is the core logic: after each navigation, send a message to the parent.
    router.afterEach((to, from) => {
      // We check 'to.fullPath' to ensure we're getting the complete path,
      // including any query strings or hashes, although for this feature,
      // only the pathname is currently used.
      if (to.fullPath !== from.fullPath) {
        const message = {
          type: 'routeChange',
          path: to.fullPath
        };
        // We explicitly state the target origin for security.
        window.parent.postMessage(message, parentOrigin);
      }
    });
    
    console.log('[Proxy Navigation] Route reporting plugin initialized successfully.');

  } catch (error) {
    console.error('[Proxy Navigation] Error initializing route reporting plugin:', error);
  }
}); 