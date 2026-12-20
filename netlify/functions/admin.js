// Netlify Function pour voir les réponses (protégée par mot de passe)
const { createClient } = require('@supabase/supabase-js');

exports.handler = async (event, context) => {
    // Seulement les requêtes POST
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    try {
        const { password } = JSON.parse(event.body);

        // Vérifier le mot de passe
        const adminPassword = process.env.ADMIN_PASSWORD;
        if (!adminPassword || password !== adminPassword) {
            return {
                statusCode: 401,
                body: JSON.stringify({ error: 'Unauthorized' })
            };
        }

        // Initialiser le client Supabase avec les variables d'environnement
        const supabaseUrl = process.env.SUPABASE_URL;
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

        if (!supabaseUrl || !supabaseServiceKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'Supabase configuration missing' })
            };
        }

        const supabase = createClient(supabaseUrl, supabaseServiceKey);

        // Récupérer toutes les réponses
        const { data, error } = await supabase
            .from('reponses')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Supabase error:', error);
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'Failed to fetch responses' })
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify({ 
                success: true, 
                responses: data 
            })
        };

    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Internal server error' })
        };
    }
};
