// Enhanced YouTube content cleaner
(function() {
    'use strict';
    
    // Configuration
    const config = {
        removeHomeVideos: true,
        removeShorts: true,
        removeEndpointElement: true,  // new option for side panel element
        checkInterval: 2000
    };
    
    // Function to remove all videos from homepage
    function removeHomeVideos() {
        if (!config.removeHomeVideos) return;
        
        const url = window.location.href;
        if (url !== 'https://www.youtube.com/' && !url.startsWith('https://www.youtube.com/?')) {
            return;
        }
        
        // Remove all video elements from homepage
        const videoElements = document.querySelectorAll(
            'ytd-rich-item-renderer, ytd-rich-grid-row, ytd-rich-grid-renderer > #contents'
        );
        
        videoElements.forEach(element => {
            element.style.display = 'none';
        });
        
        // Add a clean message if not already present
        
    }
    
    // Function to remove the 'endpoint' element from the side panel--------------------
    function removeEndpointElement() {

        const url = window.location.href;

         if (url !== 'https://www.youtube.com/'){
            return;};
        if (!config.removeEndpointElement) return;
        

        const element = document.querySelector('a.yt-simple-endpoint.style-scope.ytd-guide-entry-renderer[title="Shorts"]');

        
        if (element) {
            element.style.display = 'none';
        }
        
    
    }
    // Function to remove Shorts from search results
    function removeShorts() {
        if (!config.removeShorts) return;
        
        // Remove Shorts from search results - multiple selectors for better coverage
        const searchShorts = document.querySelectorAll(
            'ytd-video-renderer:has([aria-label*="Short"]), ' +
            'ytd-video-renderer:has([title*="Short"]), ' +
            'ytd-video-renderer:has([overlay-style="SHORTS"]), ' +
            'a[href*="/shorts/"], ' +
            'ytd-reel-shelf-renderer, ' +
            'ytd-rich-shelf-renderer[is-shorts]'
        );
        
        searchShorts.forEach(short => {
            let container = short.closest('ytd-video-renderer') || 
                           short.closest('ytd-grid-video-renderer') || 
                           short.closest('ytd-rich-item-renderer') ||
                           short.closest('ytd-reel-shelf-renderer') ||
                           short;
            
            if (container) {
                container.style.display = 'none';
            }
        });
    }
    
    // Function to remove Shorts from recommendations
    function removeRecommendationShorts() {
        if (!config.removeShorts) return;
        
        const sidebarShorts = document.querySelectorAll(
            'ytd-compact-video-renderer:has([aria-label*="Short"]), ' +
            'ytd-compact-video-renderer:has([overlay-style="SHORTS"])'
        );
        
        sidebarShorts.forEach(short => {
            short.style.display = 'none';
        });
    }
    
    // Function to remove Shorts from channel pages
    function removeChannelShorts() {
        if (!config.removeShorts) return;
        
        const shortsTabs = document.querySelectorAll(
            'yt-tab-shape:has(a[title*="Short"]), ' +
            'tp-yt-paper-tab:has([title*="Short"])'
        );
        
        shortsTabs.forEach(tab => {
            tab.style.display = 'none';
        });
        
        const channelShorts = document.querySelectorAll(
            'ytd-grid-video-renderer:has([aria-label*="Short"]), ' +
            'ytd-grid-video-renderer:has([overlay-style="SHORTS"])'
        );
        
        channelShorts.forEach(short => {
            short.style.display = 'none';
        });
    }
    
    // Main cleaning function
    function cleanYouTube() {
        removeHomeVideos();
        removeShorts();
        removeRecommendationShorts();
        removeChannelShorts();
        removeEndpointElement();   // added: remove side panel element
    }
    
    // Run initially
    cleanYouTube();
    
    // Create a MutationObserver to watch for DOM changes
    const observer = new MutationObserver(function(mutations) {
        cleanYouTube();
    });
    
    // Start observing
    observer.observe(document, {
        childList: true,
        subtree: true
    });
    
    // Also listen for YouTube's navigation events
    document.addEventListener('yt-navigate-finish', cleanYouTube);
    
    // Additional event listener for SPA navigation
    let lastUrl = location.href;
    new MutationObserver(() => {
        const url = location.href;
        if (url !== lastUrl) {
            lastUrl = url;
            setTimeout(cleanYouTube, 500);
        }
    }).observe(document, {subtree: true, childList: true});
    
    // Re-run periodically to catch any dynamically loaded content
    setInterval(cleanYouTube, config.checkInterval);
    
    // Listen for messages from popup
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === "cleanNow") {
            cleanYouTube();
        }
    });
})();