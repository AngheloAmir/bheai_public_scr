/** @type {import('next').NextConfig} */

const withPWA = require("next-pwa")({
    dest: "public",
    register: true,
    skipWaiting: true,
    disable: process.env.NODE_ENV === "development",
});
  
module.exports = withPWA({
    env: {
        OPENAI_ORG:                    "",
        OPENAI_API:                    "",
        NEXT_PUBLIC_SUPABASE_URL:      "",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: ""
    },
});
