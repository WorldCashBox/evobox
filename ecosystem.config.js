module.exports = {
  apps: [
    {
      name: "evobox",
      cwd: "/home/evobox",
      script: "npm",
      args: "start",
      interpreter: "none",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        NEXT_PUBLIC_SITE_URL: "https://evoboxvl.ru",
        NEXT_PUBLIC_YANDEX_METRIKA_ID: "110560113",
        YANDEX_WEBMASTER_VERIFICATION: "3697b590ffb8ed6b",
      },
      autorestart: true,
      max_restarts: 10,
      min_uptime: "10s",
    },
  ],
};
