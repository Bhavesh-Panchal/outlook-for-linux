"use strict";

const { ipcMain } = require("electron");
const { isTrustedSender } = require("./security");

/**
 * Every channel is registered with a scope: "web" (product pages) or "local"
 * (the shell's own HTML). Messages from any other frame are dropped.
 */
function createIpc({ classify, coreRoot, logger }) {
  const rejectedOnce = new Set();
  const accept = (channel, event, scope) => {
    if (isTrustedSender(event.senderFrame?.url, scope, { classify, appRoot: coreRoot })) return true;
    if (!rejectedOnce.has(channel)) {
      rejectedOnce.add(channel);
      logger.warn("[IPC] Rejected message from an untrusted frame", { channel });
    }
    return false;
  };

  // A listener that throws must not reach the process-wide handlers (which would
  // crash the main process). Log only the error name and code, never its message,
  // which can carry page-supplied data (teams-for-linux #3241).
  const failed = (channel, error) =>
    logger.warn("[IPC] Listener failed", { channel, error: error?.name ?? typeof error, code: error?.code ?? null });

  return {
    handle(channel, scope, fn) {
      ipcMain.handle(channel, async (event, ...args) => {
        if (!accept(channel, event, scope)) throw new Error(`Rejected IPC channel ${channel}`);
        try {
          return await fn(event, ...args);
        } catch (error) {
          failed(channel, error);
          // Deliberately no `cause`: this error goes back to the page, which must not
          // learn anything about the main-process failure.
          // eslint-disable-next-line preserve-caught-error
          throw new Error(`IPC channel ${channel} failed`);
        }
      });
    },
    on(channel, scope, fn) {
      ipcMain.on(channel, (event, ...args) => {
        if (!accept(channel, event, scope)) return;
        try {
          const result = fn(event, ...args);
          if (result && typeof result.catch === "function") result.catch((error) => failed(channel, error));
        } catch (error) {
          failed(channel, error);
        }
      });
    },
  };
}

module.exports = { createIpc };
