# YOT CLOTHING

Tienda Next.js 15 con identidad minimalista y catálogo conectado a Supabase.

## Lo que ya está preparado
- Portada responsive con secciones Hombre, Mujer y Kids.
- Catálogo público que lee los productos activos de Supabase.
- Bolsa de compra visual (sin cobro ni creación de pedidos todavía).
- Panel privado en `/admin`: acceso por Supabase Auth; alta, edición, ocultación y borrado de productos; consulta de pedidos cuando se active el checkout.
- Tablas `products` y `orders` protegidas con RLS.
- Tipos de base de datos en `types/database.ts`.

## Configuración de despliegue
Variables de entorno necesarias (copiar a Vercel o al entorno local):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (acepta la clave publicable `sb_publishable_...`)

No subir nunca claves secretas ni contraseñas al repositorio.

## Activar tu acceso de administrador
1. En Supabase > Authentication > Users, crea un usuario con el correo que quieras usar para administrar la tienda.
2. En un entorno de confianza, asigna a ese usuario el dato `app_metadata.role = admin` usando Supabase Admin API. Nunca incluyas la service-role key en el navegador ni en GitHub.
3. Entra en `/admin` e inicia sesión con ese correo y contraseña.

La política RLS permite gestionar productos y consultar pedidos únicamente a usuarios con ese rol. La tienda pública solo puede leer productos activos.

## Desarrollo
```bash
npm install
npm run dev
```

## Pendiente antes de vender
- Conectar el repositorio a Vercel y configurar las dos variables de entorno.
- Crear el usuario administrador y asignarle el rol seguro `admin`.
- Configurar almacenamiento de imágenes.
- Integrar Stripe Checkout y un webhook firmado para registrar pagos y pedidos.
- Definir envíos, impuestos, devoluciones, privacidad, cookies y condiciones de venta.
- Probar el recorrido completo antes de aceptar pagos.

**Importante:** el checkout está desactivado. La bolsa es solo una vista previa y no acepta pagos. No publiques ni anuncies ventas hasta completar los puntos pendientes.
