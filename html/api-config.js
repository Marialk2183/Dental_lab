// API Configuration - Dynamic base URL helper
(function() {
    'use strict';
    
    // Get base URL dynamically
    function getBaseUrl() {
        // In Electron, use localhost:3000
        // In browser, use current origin or localhost:3000
        if (window.location.protocol === 'file:') {
            // Electron environment
            return 'http://localhost:3000';
        } else {
            // Browser environment - use current origin (works for Render deployment)
            // If on Render, it will use the Render URL automatically
            const origin = window.location.origin;
            // For localhost, use port 3000, otherwise use the origin (Render URL)
            return origin.includes('localhost') || origin.includes('127.0.0.1') 
                ? 'http://localhost:3000'
                : origin;
        }
    }
    
    // Expose globally
    window.API_BASE_URL = getBaseUrl();
    window.getApiUrl = function(endpoint) {
        // Remove leading slash if present to avoid double slashes
        const cleanEndpoint = endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
        return `${window.API_BASE_URL}/${cleanEndpoint}`;
    };
    
    console.log('API Base URL configured:', window.API_BASE_URL);
})();

