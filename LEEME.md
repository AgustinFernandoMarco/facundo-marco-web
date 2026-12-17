# Facundo Marco · Inmobiliaria & Remates

## Puesta en marcha con Supabase
1. Crear proyecto en supabase.com.
2. SQL Editor > pegar `supabase/schema.sql` > Run.
3. Authentication > Users > Add user (email + contraseña): ese es el admin.
4. Authentication > Sign In / Providers > desactivar "Allow new users to sign up".
5. Project Settings > API: copiar Project URL y anon key en `js/config.js`.
6. Abrir `index.html` (mejor con Live Server) y `admin.html` para cargar propiedades.

## Publicar
Subir la carpeta a GitHub y activar GitHub Pages, Netlify o Vercel.
