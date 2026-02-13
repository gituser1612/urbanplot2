
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://biqjbazqrlgijsaqzqhe.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpcWpiYXpxcmxnaWpzYXF6cWhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAzNzA5MjYsImV4cCI6MjA4NTk0NjkyNn0.KBhorhjRY0BPrE50vcTkSn7Ru2UK6OCmsb8qsNK3N5g';

const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
    }
});

async function testFetch() {
    console.log('Testing Supabase fetch with simplified client...');
    try {
        const { data, error } = await supabase
            .from('properties')
            .select('*')
            .limit(5);

        if (error) {
            console.error('Error fetching properties:', error);
        } else {
            console.log(`Successfully fetched ${data ? data.length : 0} properties.`);
            if (data && data.length > 0) {
                console.log('Sample property status:', data[0].status);
                console.log('Sample property:', JSON.stringify(data[0], null, 2));
            } else {
                console.log('No properties found in the database.');
            }
        }
    } catch (err) {
        console.error('Exception during fetch:', err);
    }
}

testFetch();
