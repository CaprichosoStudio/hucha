# Hucha

App de ingresos y gastos con Nerito. Es una web estática: no necesita servidor ni compilación.

## Publicar en Vercel
1. Entra en https://vercel.com con tu cuenta de GitHub.
2. **Add New → Project**, elige este repositorio y pulsa **Deploy** (sin cambiar nada: Framework «Other», sin build).
3. Cada vez que se suba un cambio a `main`, Vercel lo publica solo.

## Instalar en el iPhone
Abre la dirección de Vercel en **Safari** → botón Compartir → **Añadir a pantalla de inicio**.

## Datos
Se guardan en el propio dispositivo (localStorage). En Ajustes → «Guardar copia» puedes sacar una copia de seguridad. La política de privacidad está en `privacidad.html` (rellena el correo de contacto antes de publicar).

## Sin terceros
Las fuentes (Inter y Nunito) y Three.js se sirven desde `vendor/`, sin Google Fonts ni CDN.

## Icono
Pon tu icono de 1024×1024 como `icono.png` y ejecuta `python3 make_icons.py icono.png`.
