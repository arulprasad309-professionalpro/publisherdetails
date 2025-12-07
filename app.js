// API endpoint - update this if your backend runs on a different port
const API_URL = 'http://localhost:3001';

// DOM elements
const form = document.getElementById('emailForm');
const generateBtn = document.getElementById('generateBtn');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');
const errorMessage = document.getElementById('errorMessage');
const results = document.getElementById('results');
const headlineOptionsList = document.getElementById('headlineOptions');
const valuePropsList = document.getElementById('valueProps');
const reasonToPartnerTextarea = document.getElementById('reasonToPartner');
const copyBtn = document.getElementById('copyBtn');

// Form submission handler
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Hide previous results and errors
    results.style.display = 'none';
    errorMessage.style.display = 'none';
    
    // Get form data
    const formData = {
        publisherName: document.getElementById('publisherName').value.trim(),
        domain: document.getElementById('domain').value.trim(),
        niche: document.getElementById('niche').value.trim(),
        targetGeo: document.getElementById('targetGeo').value.trim(),
        goal: document.getElementById('goal').value
    };
    
    // Show loading state
    setLoadingState(true);
    
    try {
        // Make API request
        const response = await fetch(`${API_URL}/api/generate-snippet`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            // Handle API errors
            throw new Error(data.message || data.error || 'Failed to generate snippet');
        }
        
        // Display results
        displayResults(data);
        
    } catch (error) {
        // Display error message
        showError(error.message || 'An error occurred. Please check if the backend server is running.');
        console.error('Error:', error);
    } finally {
        setLoadingState(false);
    }
});

// Display results in the UI
function displayResults(data) {
    // Clear previous results
    headlineOptionsList.innerHTML = '';
    valuePropsList.innerHTML = '';
    
    // Display headline options
    data.headlineOptions.forEach(headline => {
        const li = document.createElement('li');
        li.textContent = headline;
        headlineOptionsList.appendChild(li);
    });
    
    // Display value propositions
    data.valueProps.forEach(prop => {
        const li = document.createElement('li');
        li.textContent = prop;
        valuePropsList.appendChild(li);
    });
    
    // Display reason to partner paragraph
    reasonToPartnerTextarea.value = data.reasonToPartner;
    
    // Show results section
    results.style.display = 'block';
    
    // Scroll to results
    results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Show error message
function showError(message) {
    errorMessage.textContent = `Error: ${message}`;
    errorMessage.style.display = 'block';
}

// Set loading state
function setLoadingState(isLoading) {
    generateBtn.disabled = isLoading;
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';
    } else {
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// Copy to clipboard functionality
copyBtn.addEventListener('click', async () => {
    const text = reasonToPartnerTextarea.value;
    
    try {
        await navigator.clipboard.writeText(text);
        
        // Visual feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.style.background = '#28a745';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '#667eea';
        }, 2000);
        
    } catch (err) {
        // Fallback for older browsers
        reasonToPartnerTextarea.select();
        document.execCommand('copy');
        
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.style.background = '#28a745';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '#667eea';
        }, 2000);
    }
});

