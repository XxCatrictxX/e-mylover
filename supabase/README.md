# Configuración manual de Supabase

1. En **Storage**, crea `public-media` y márcalo como público.
2. Crea `private-content` y déjalo privado.
3. Ejecuta [schema.sql](./schema.sql) completo en el SQL Editor.
4. En **Authentication > Providers > Email**, desactiva **Confirm email**. La aplicación convierte el username a un correo interno y no usa buzones reales.
5. Crea primero la cuenta de él desde la aplicación. En el Table Editor, cambia su `profiles.role` a `admin`.
6. Crea después la cuenta de ella. Por defecto tendrá el rol `partner`.
7. Configura `VITE_SIGNUP_ENABLED=false` en Vercel y desactiva los registros en Supabase cuando ambas cuentas estén creadas.

`src/types/database.ts` es un tipo manual fiel al esquema. Puede reemplazarse con `supabase gen types typescript` cuando el proyecto de Supabase esté disponible; no se deben mantener ambos tipos.
