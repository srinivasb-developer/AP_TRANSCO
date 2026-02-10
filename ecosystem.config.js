  module.exports = {
    apps: [
      {
        name: "ap-transco-dev",
        script: "src/app.js",
        instances: 1,
        exec_mode: "fork",
        watch: true,

        env: {
          NODE_ENV: "dev"
        }
      },

      {
        name: "ap-transco-test",
        script: "src/app.js",
        instances: 1,
        exec_mode: "fork",
        watch: false,

        env: {
          NODE_ENV: "test"
        }
      },

      {
        name: "ap-transco-prod",
        script: "src/app.js",
        instances: 2,
        exec_mode: "cluster",
        watch: false,

        env: {
          NODE_ENV: "prod"
        }
      }
    ]
  };
