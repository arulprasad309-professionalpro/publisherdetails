const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to generate content based on goal type
function generateEmailSnippet(data) {
  const { publisherName, domain, niche, targetGeo, goal } = data;
  
  let headlineOptions = [];
  let valueProps = [];
  let reasonToPartner = '';

  // Template logic based on goal type
  switch (goal.toLowerCase()) {
    case 'display':
      headlineOptions = [
        `Partnership Opportunity: Premium Display Advertising on ${publisherName}`,
        `Monetize ${publisherName} with High-Quality Display Ads`,
        `Display Advertising Partnership for ${publisherName} - ${targetGeo} Market`
      ];
      
      valueProps = [
        `Competitive CPM rates optimized for ${niche} audiences in ${targetGeo}`,
        `Premium ad formats and placements that enhance user experience on ${domain}`,
        `Real-time reporting dashboard and dedicated account management support`
      ];
      
      reasonToPartner = `Hi ${publisherName} team, I came across ${domain} and was impressed by your ${niche} content targeting the ${targetGeo} market. We specialize in premium display advertising partnerships that help publishers like you maximize revenue while maintaining a great user experience. Our platform offers competitive rates, flexible ad formats, and transparent reporting. Given your audience and geographic focus, I believe we could be a strong fit for your monetization strategy. Would you be open to a brief conversation about how we can help grow your display ad revenue?`;
      break;

    case 'affiliate':
      headlineOptions = [
        `Affiliate Partnership Opportunity for ${publisherName}`,
        `Monetize Your ${niche} Audience with Affiliate Marketing`,
        `Affiliate Program: ${publisherName} - ${targetGeo} Market`
      ];
      
      valueProps = [
        `High-converting affiliate offers tailored to ${niche} audiences in ${targetGeo}`,
        `Competitive commission rates and flexible payment terms`,
        `Dedicated affiliate manager and marketing materials to support your campaigns`
      ];
      
      reasonToPartner = `Hello ${publisherName} team, I've been following ${domain} and appreciate the quality ${niche} content you're creating for the ${targetGeo} market. We're looking to partner with publishers like you through our affiliate program, which offers some of the best commission rates in the industry. Your audience aligns perfectly with our target demographics, and we believe your readers would benefit from our products/services. We provide all the tools, tracking, and support you need to succeed. Would you be interested in learning more about our affiliate partnership opportunities?`;
      break;

    case 'sponsorship':
      headlineOptions = [
        `Sponsorship Opportunity: ${publisherName} Partnership`,
        `Brand Sponsorship for ${niche} Content on ${publisherName}`,
        `Sponsorship Collaboration: ${publisherName} - ${targetGeo}`
      ];
      
      valueProps = [
        `Custom sponsorship packages designed for ${niche} content creators`,
        `Long-term partnership opportunities with flexible campaign formats`,
        `Brand alignment and creative collaboration to ensure authentic content`
      ];
      
      reasonToPartner = `Hi ${publisherName} team, I discovered ${domain} and was impressed by your authentic ${niche} content and strong presence in the ${targetGeo} market. We're looking to establish meaningful sponsorship partnerships with publishers who share our values and can create genuine connections with their audience. Rather than traditional advertising, we're interested in collaborative content partnerships that provide value to your readers while supporting your editorial mission. We'd love to discuss how we can work together on a sponsorship that feels natural and beneficial for both our brands. Are you open to exploring this opportunity?`;
      break;

    default:
      throw new Error(`Unknown goal type: ${goal}`);
  }

  return {
    headlineOptions,
    valueProps,
    reasonToPartner
  };
}

// Validation function
function validateInput(data) {
  const errors = [];
  
  if (!data.publisherName || data.publisherName.trim() === '') {
    errors.push('publisherName is required');
  }
  
  if (!data.domain || data.domain.trim() === '') {
    errors.push('domain is required');
  }
  
  if (!data.niche || data.niche.trim() === '') {
    errors.push('niche is required');
  }
  
  if (!data.targetGeo || data.targetGeo.trim() === '') {
    errors.push('targetGeo is required');
  }
  
  if (!data.goal || data.goal.trim() === '') {
    errors.push('goal is required');
  }
  
  const validGoals = ['display', 'affiliate', 'sponsorship'];
  if (data.goal && !validGoals.includes(data.goal.toLowerCase())) {
    errors.push(`goal must be one of: ${validGoals.join(', ')}`);
  }
  
  return errors;
}

// API endpoint
app.post('/api/generate-snippet', (req, res) => {
  try {
    console.log('Received request:', req.body);
    
    // Validate input
    const validationErrors = validateInput(req.body);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        error: 'Validation failed',
        details: validationErrors
      });
    }

    // Generate snippet
    const result = generateEmailSnippet(req.body);
    
    console.log('Generated snippet successfully');
    res.json(result);
    
  } catch (error) {
    console.error('Error generating snippet:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Outreach Email Generator API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});

