# YOT CLOTHING

Tienda Next.js 15 con portada y panel de administración preparado para Supabase.

## Activar el panel privado
1. Crear un proyecto en Supabase.
2. Copiar URL y clave anon/public a un archivo local `.env.local`, siguiendo `.env.example`.
3. Ejecutar `supabase/schema.sql` en Supabase > SQL Editor.
4. Crear un usuario administrador en Supabase Authentication > Users.
5. Asignar a ese usuario el `app_metadata` `{"role":"admin"}` mediante un entorno de confianza / Admin API. No hacerlo desde el navegador.
6. Entrar en `/admin` con ese usuario.

El panel permite crear, editar, ocultar y borrar productos y consultar pedidos cuando se active el checkout. Las fotografías se añaden mediante URL; todavía no está habilitada la carga directa de archivos.

## Desarrollo
```bash
npm install
npm run dev
```

## Pendiente antes de vender
- Crear/configurar Supabase y probar las políticas RLS.
- Añadir almacenamiento de imágenes.
- Integrar Stripe Checkout y webhook verificado para registrar pagos y pedidos.
- Conectar el catálogo público a Supabase (la portada sigue mostrando datos de ejemplo por ahora).
- Configurar dominio, envíos, impuestos, textos legales y correos transaccionales.

No hay claves ni pagos activos en el repositorio. Los productos de la portada son demostrativos.
