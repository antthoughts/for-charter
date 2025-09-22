import pino from "pino";

const send = (level, logEvent) => {
  console.log(logEvent);
};

const logger = pino({
  browser: {
    serialize: true,
    asObject: true,
    transmit: {
      send,
    },
  },
});

export default logger;