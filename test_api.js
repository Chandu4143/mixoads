const axios = require('axios');

const BASE_URL = 'https://mixo-fe-backend-task.vercel.app';

async function testEndpoints() {
    console.log(`Testing API at ${BASE_URL}\n`);

    // Test /campaigns
    try {
        console.log(`Testing GET /campaigns...`);
        const response = await axios.get(`${BASE_URL}/campaigns`);
        console.log(`✅ /campaigns: Status ${response.status}`);

        const campaigns = response.data.campaigns || response.data;

        if (Array.isArray(campaigns) && campaigns.length > 0) {
            const idsToTest = campaigns.slice(0, 3).map(c => c.id);
            console.log(`   Found ${campaigns.length} campaigns. Testing insights for: ${idsToTest.join(', ')}`);

            for (const id of idsToTest) {
                // Test /campaigns/[id]
                try {
                    console.log(`Testing GET /campaigns/${id}...`);
                    const response = await axios.get(`${BASE_URL}/campaigns/${id}`);
                    console.log(`✅ /campaigns/${id}: Status ${response.status}`);
                } catch (error) {
                    console.error(`❌ /campaigns/${id}: Failed - ${error.message}`);
                    if (error.response) console.error(`   Status: ${error.response.status}`);
                }

                // Test /campaigns/[id]/insights
                try {
                    console.log(`Testing GET /campaigns/${id}/insights...`);
                    const response = await axios.get(`${BASE_URL}/campaigns/${id}/insights`);
                    console.log(`✅ /campaigns/${id}/insights: Status ${response.status}`);
                } catch (error) {
                    console.error(`❌ /campaigns/${id}/insights: Failed - ${error.message}`);
                    if (error.response) console.error(`   Status: ${error.response.status}`);
                }
            }
        } else {
            console.log('   No campaigns found or unexpected structure:', response.data);
        }
    } catch (error) {
        console.error(`❌ /campaigns: Failed - ${error.message}`);
        if (error.response) console.error(`   Status: ${error.response.status}`);
    }

    // Test /campaigns/insights
    try {
        console.log(`Testing GET /campaigns/insights...`);
        const response = await axios.get(`${BASE_URL}/campaigns/insights`);
        console.log(`✅ /campaigns/insights: Status ${response.status}`);
    } catch (error) {
        console.error(`❌ /campaigns/insights: Failed - ${error.message}`);
        if (error.response) console.error(`   Status: ${error.response.status}`);
    }
}

testEndpoints();
