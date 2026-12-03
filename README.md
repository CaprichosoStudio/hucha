# Hucha

App de ingresos y gastos con Nerito. Es una web estática: no necesita servidor ni compilación.

## Publicar en Vercel
1. Entra en https://vercel.com con tu cuenta de GitHub.
2. **Add New → Project**, elige este repositorio y pulsa **Deploy** (sin cambiar nada: Framework «Other», sin build).
3. Cada vez que se suba un cambio a `main`, Vercel lo publica solo.

## Instalar en el iPhone
Abre la dirección de Vercel en **Safari** → botón Compartir → **Añadir a pantalla de inicio**.

## Datos
Se guardan en el propio dispositivo (localStorage). En Ajustes → «Copiar copia» puedes sacar una copia de seguridad.

## Icono
Pon tu icono de 1024×1024 como `icono.png` y ejecuta `python3 make_icons.py icono.png`.
