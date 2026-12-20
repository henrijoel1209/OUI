// Netlify Function pour sauvegarder la réponse dans Supabase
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
        const { prenom, reponse, tentatives_non } = JSON.parse(event.body);

        // Validation des données
        if (!prenom || !reponse) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'Missing required fields' })
            };
        }

        // Initialiser le client Supabase avec les variables d'environnement
        const supabaseUrl = process.env.SUPABASE_URL;
        const supabaseKey = process.env.SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'Supabase configuration missing' })
            };
        }

        const supabase = createClient(supabaseUrl, supabaseKey);

        // Insérer la réponse dans la table reponses
        const { data, error } = await supabase
            .from('reponses')
            .insert([
                {
                    prenom: prenom,
                    reponse: reponse,
                    tentatives_non: tentatives_non || 0
                }
            ]);

        if (error) {
            console.error('Supabase error:', error);
            return {
                statusCode: 500,
                body: JSON.stringify({ error: 'Failed to save response' })
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify({ 
                success: true, 
                message: 'Response saved successfully' 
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
