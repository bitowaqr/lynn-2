export default defineEventHandler((event) => {
    // This tells the browser "I received your request,
    // there's just no content to send back."
    event.node.res.statusCode = 204; // 204 No Content
    return event.node.res.end();
  });