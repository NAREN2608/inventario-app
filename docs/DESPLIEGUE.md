# Despliegue real

Para que la aplicacion se pueda abrir desde cualquier dispositivo, en cualquier lugar, no debe depender de `localhost`. Necesita:

- Frontend publicado con HTTPS.
- Backend publicado con HTTPS.
- Base de datos central y persistente.
- Variables de entorno de produccion.

## Arquitectura recomendada

```text
Celular / PC / Tablet
        |
        v
Frontend publico HTTPS
        |
        v
Backend publico HTTPS
        |
        v
PostgreSQL en la nube
```

Con esa arquitectura, todos los cambios se guardan en la misma base de datos. Si un empleado registra una venta desde un celular, el administrador la ve desde cualquier PC.

## Base de datos

Para produccion usa PostgreSQL. El proyecto incluye:

```text
backend/prisma/schema.postgresql.prisma
backend/.env.production.example
```

Variables del backend:

```text
DATABASE_URL="postgresql://USUARIO:CONTRASENA@HOST:5432/BASE_DE_DATOS?schema=public"
JWT_SECRET="un_valor_largo_y_seguro"
JWT_EXPIRES_IN="7d"
PORT=4000
NODE_ENV=production
UPLOAD_DIR="uploads"
FRONTEND_URL="https://tu-dominio.com"
```

Comandos de base de datos en produccion:

```powershell
cd backend
npm install
npm run db:generate:prod
npm run db:push:prod
npm run db:seed
npm start
```

## Frontend

Variables del frontend:

```text
BACKEND_URL="https://api-tu-dominio.com"
NEXT_PUBLIC_API_URL=
```

El frontend usa rutas relativas `/api`. Next.js se encarga de enviar esas peticiones al backend configurado en `BACKEND_URL`.

Comandos:

```powershell
cd frontend
npm install
npm run build
npm start
```

## App en celular

La aplicacion ya esta configurada como PWA. En Android o iPhone:

1. Abrir el dominio publico en Chrome, Edge o Safari.
2. Usar "Agregar a pantalla de inicio".
3. La app queda con icono propio y abre en modo app, sin depender de una pagina local.

Para una app nativa publicada en Play Store o App Store, el siguiente paso seria empaquetar este frontend con Capacitor. La base de datos y el backend seguirian siendo los mismos.

## Ventas offline

La pantalla del vendedor guarda las ventas en IndexedDB cuando no hay internet. Cuando el dispositivo recupera conexion, la app intenta sincronizarlas con el backend usando un `clientRequestId` unico para evitar duplicados.

Esto significa:

- El vendedor puede seguir registrando ventas sin internet despues de haber cargado la app y productos al menos una vez.
- Las ventas quedan pendientes en el dispositivo hasta que vuelvan los datos moviles o WiFi.
- El inventario central se descuenta cuando la venta se sincroniza en el servidor.

## Multi-negocio

Cada negocio tiene su propio registro, usuarios, inventario, clientes, rutas, ventas y preventas. Desde el login se puede crear una cuenta de negocio nueva. Los datos se filtran por `negocioId` en el backend.

## Catalogo virtual y preventas

Cada negocio tiene un enlace publico:

```text
https://tu-dominio.com/catalogo/slug-del-negocio
```

Los clientes pueden agregar productos y enviar una preventa. El administrador la revisa en:

```text
/admin/preventas
```

Confirmar una preventa cambia su estado, pero todavia no descuenta inventario automaticamente. Para descontar inventario debe registrarse como venta real.

## Impresion Bluetooth

La impresion directa por Bluetooth queda como fase futura. En PWA web pura, iPhone y Android tienen restricciones para hablar con impresoras Bluetooth clasicas. La ruta recomendada para esa fase es Capacitor o una integracion nativa especifica, manteniendo este mismo backend y base de datos.

## Importante sobre imagenes

Actualmente las fotos subidas se guardan en el disco del backend. Para produccion real conviene usar almacenamiento persistente del servidor o un servicio de archivos. Si el hosting borra archivos entre despliegues, las fotos se perderian aunque la base de datos siga intacta.
