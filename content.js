// This file contains the content script for the Firefox extension.
// It handles user interactions for locking a tab and ensures that links 
// are opened in the same tab rather than in new tabs.

let isTabLocked = false;

function lockTab() {
    isTabLocked = true;
    alert("Tab is now locked. You cannot open new tabs.");
}

function unlockTab() {
    isTabLocked = false;
    alert("Tab is now unlocked. You can open new tabs.");
}

document.addEventListener('contextmenu', function(event) {
    if (isTabLocked) {
        event.preventDefault();
    }
});

document.addEventListener('click', function(event) {
    if (isTabLocked && event.target.tagName === 'A' && event.target.target === '_blank') {
        event.preventDefault();
        alert("Cannot open links in a new tab while the tab is locked.");
    }
});

// Listen for messages from the background script to lock or unlock the tab
browser.runtime.onMessage.addListener((message) => {
    if (message.action === 'lock') {
        lockTab();
    } else if (message.action === 'unlock') {
        unlockTab();
    }
});