const { spawn } = require("node:child_process");

const buildId = `${process.env.BUILD_TAG || "local"}-${Date.now()}`;
const streams = process.argv.slice(2);

const runs = streams.map(
  (stream) =>
    new Promise((resolve) => {
      const args = [
        "cypress",
        "run",
        "--record",
        "--ci-build-id",
        buildId,
        ...stream.split(" "),
      ];

      spawn("npx", args, { stdio: "inherit" }).on("close", resolve);
    })
);

Promise.all(runs).then((codes) => {
  process.exit(codes.every((code) => code === 0) ? 0 : 1);
});
