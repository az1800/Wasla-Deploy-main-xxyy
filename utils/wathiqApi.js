const axios = require('axios');
require('dotenv').config();

const WATHIQ_API_BASE_URL = 'https://api.wathq.sa/commercial-registration';

async function getCommercialRegisterInfo(crNumber) {
  try {
    //console.log('Fetching CR info for:', crNumber);
    const response = await axios({
      method: 'get',
      url: `${WATHIQ_API_BASE_URL}/fullinfo/${crNumber}`,
      headers: {
        'Accept': 'application/json',
        'ApiKey': process.env.WATHIQ_API_KEY,
        'Password': process.env.WATHIQ_PASSWORD
      }
    });
    
    // Transform API response to match expected format
    const transformedData = {
      name: response.data.name,
      crNumber: response.data.crNationalNumber,
      city: response.data.headquarterCityName,
      status: response.data.status.name,
      expiryDate: response.data.status.confirmationDate.gregorian,
      issueDate: response.data.issueDateGregorian,
      activities: response.data.activities.map(a => a.name),
      entityType: `${response.data.entityType.name} ${response.data.entityType.formName}`,
      contactInfo: response.data.contactInfo,
      fiscalYear: response.data.fiscalYear
    };

    //console.log('done');
    return transformedData;
  } catch (error) {
    console.error('Wathiq API Error:', error.response ? error.response.data : error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch commercial register information');
  }
}

// Add test function
async function testWathiqConnection() {
  try {
    const crNumber = '7051327893'; // Test CR number
    const result = await getCommercialRegisterInfo(crNumber);
    //console.log('Test successful:', result);
    return true;
  } catch (error) {
    console.error('Test failed:', error);
    return false;
  }
}

module.exports = { 
  getCommercialRegisterInfo,
  testWathiqConnection 
};
