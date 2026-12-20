// Sends visitors of the old workers.dev addresses to the site's current home, keeping the path.
const TARGET = 'https://morvex-engineering.pages.dev';

export default {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect(TARGET + url.pathname + url.search, 301);
  },
};
