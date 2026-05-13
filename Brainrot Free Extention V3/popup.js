document.getElementById('cleanNow').addEventListener('click', () => {
    chrome.runtime.sendMessage({action: "cleanNow"});
});

document.getElementById('refresh').addEventListener('click', () => {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        chrome.tabs.reload(tabs[0].id);
    });
});