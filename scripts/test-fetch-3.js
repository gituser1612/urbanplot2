
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const log = (msg) => {
    console.log(msg);
    fs.appendFileSync('fetch-result.txt', msg + '\n');
};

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
    log('Starting fetch test...');
    try {
        const { data, error } = await supabase
            .from('properties')
            .select('*');

        if (error) {
            log('Error: ' + JSON.stringify(error));
        } else {
            log(`Success! Found ${data ? data.length : 0} properties.`);
            if (data && data.length > 0) {
                log('Sample: ' + JSON.stringify(data[0]));
            }
        }
    } catch (err) {
        log('Exception: ' + err.message);
    }
    log('Done.');
}

testFetch();
