// Public configuration only. Never put MongoDB credentials or passwords here.
// After deploying backend, replace the empty string with its HTTPS Render URL.
const CM_DEPLOYED_API = "https://cm-centre-backend.onrender.com";
const CM_API = (
  ["localhost", "127.0.0.1"].includes(location.hostname)
    ? "http://localhost:3000"
    : CM_DEPLOYED_API
).replace(/\/$/, "");
const CM_TOKEN_KEY = "cm-v252-session";
