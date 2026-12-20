-- ====================
-- SCRIPT SQL POUR SUPABASE
-- ====================
-- À exécuter dans le SQL Editor de Supabase
-- https://supabase.com/dashboard/project/YOUR_PROJECT_ID/sql/new

-- Activer l'extension UUID (généralement déjà activée par défaut)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Créer la table reponses
CREATE TABLE IF NOT EXISTS reponses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    prenom TEXT NOT NULL,
    reponse TEXT NOT NULL CHECK (reponse IN ('oui', 'non')),
    tentatives_non INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activer Row Level Security (RLS)
ALTER TABLE reponses ENABLE ROW LEVEL SECURITY;

-- Politique RLS : Autoriser l'insertion pour tout le monde (public)
-- Cela permet à l'application front de sauvegarder les réponses
CREATE POLICY "Allow public insert"
ON reponses
FOR INSERT
TO anon
WITH CHECK (true);

-- Politique RLS : Interdire la lecture au public (sécurité)
-- Seul le propriétaire du projet peut lire via le service role key
CREATE POLICY "Deny public select"
ON reponses
FOR SELECT
TO anon
USING (false);

-- Politique RLS : Interdire les updates au public
CREATE POLICY "Deny public update"
ON reponses
FOR UPDATE
TO anon
USING (false);

-- Politique RLS : Interdire les deletes au public
CREATE POLICY "Deny public delete"
ON reponses
FOR DELETE
TO anon
USING (false);

-- Index pour optimiser les requêtes
CREATE INDEX IF NOT EXISTS idx_reponses_created_at ON reponses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reponses_prenom ON reponses(prenom);

-- ====================
-- VÉRIFICATION
-- ====================
-- Vous pouvez vérifier que tout est correct avec cette requête :
-- SELECT * FROM pg_policies WHERE tablename = 'reponses';

-- ====================
-- NOTES IMPORTANTES
-- ====================
-- 1. Après avoir créé la table, récupérez vos clés Supabase :
--    - SUPABASE_URL : Dans Settings > API > Project URL
--    - SUPABASE_ANON_KEY : Dans Settings > API > anon public key
--    - SUPABASE_SERVICE_ROLE_KEY : Dans Settings > API > service_role secret key
--
-- 2. Ajoutez ces variables dans Netlify :
--    - SUPABASE_URL
--    - SUPABASE_ANON_KEY
--    - SUPABASE_SERVICE_ROLE_KEY
--    - ADMIN_PASSWORD (votre mot de passe pour l'admin)
--
-- 3. La clé service_role est secrète et ne doit JAMAIS être exposée dans le front
--    Elle n'est utilisée que dans la Netlify Function admin.js côté serveur
