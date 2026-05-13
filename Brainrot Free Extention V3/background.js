// Background script for the extension
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "cleanNow") {
        chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
            if (tabs[0] && tabs[0].url.includes('youtube.com')) {
                chrome.tabs.sendMessage(tabs[0].id, {action: "cleanNow"});
            }
        });
    }
});