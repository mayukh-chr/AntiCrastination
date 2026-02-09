let lockedTabId = null;

browser.tabs.onCreated.addListener((tab) => {
  if (lockedTabId !== null) {
    browser.tabs.remove(tab.id);
  }
});

browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "lockTab") {
    browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
      lockedTabId = tabs[0].id;
      sendResponse({ status: "Tab locked" });
    });
    return true; // Keep the message channel open for async response
  } else if (request.action === "unlockTab") {
    lockedTabId = null;
    sendResponse({ status: "Tab unlocked" });
  }
});