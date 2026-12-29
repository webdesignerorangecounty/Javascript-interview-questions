function createMachine(config) {
  let state = config.initial;
  return {
    get: () => state,
    send: (ev) => {
      const next = config.states[state]?.on?.[ev];
      if (next) state = next;
      return state;
    },
  };
}

module.exports = { createMachine };
