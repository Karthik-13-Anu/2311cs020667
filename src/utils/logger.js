export const logMiddleware = (message, data = null) => {
  const timestamp = new Date().toISOString();
  console.log(`[LOG ${timestamp}] ${message}`, data || "");
};
