# formularios — formularios de /quiero-colaborar/ y /contacto/

Las páginas mandan cada formulario (POST JSON) a este Worker, que lo reenvía
por mail a `MAIL_TO` con el binding `send_email` de Cloudflare Email Routing:

| Ruta              | Página               | Asunto del mail               |
|-------------------|----------------------|-------------------------------|
| `POST /colaborar` | `/quiero-colaborar/` | `Quiero colaborar: <nombre>`  |
| `POST /contacto`  | `/contacto/`         | `Contacto: <asunto>`          |

El mail lleva `Reply-To` con el correo de quien completó el formulario:
"Responder" le contesta directo.

- **No guarda nada**: no hay base de datos; la respuesta sólo existe en el mail.
- **Anti-spam**: campo trampa oculto (`website`) y CORS sólo desde el sitio.
  Si llega spam, el siguiente paso es Cloudflare Turnstile (también gratis).
- **Costo**: gratis. Plan free de Workers (100k requests/día); mandar mails a
  una dirección verificada de Email Routing no tiene costo.

Los campos y la validación están en `lib/collaborate.ts` y `lib/contact.ts`
(los comparten las páginas). **Si cambian esos archivos o `lib/forms.ts`,
volver a deployar este Worker.**

Es un Worker aparte del sitio: el `wrangler.jsonc` de la raíz (static assets,
deploy automático desde Git) no se toca. Éste se deploya a mano.

## Setup (una sola vez)

Email Routing ya está activo en `noesinevitable.org`. Los mails van a
`noesinevitable@gmail.com`, la misma casilla a la que reenvía
`contacto@noesinevitable.org`, y que ya es destino verificado en Email
Routing → *Destination addresses* (el binding `send_email` sólo puede mandar a
destinos verificados, no a una regla como `contacto@`).

```sh
cd workers/formularios
npm install
npx wrangler login   # si no estás logueado, con la cuenta dueña del dominio
npm run deploy
```

El deploy imprime la URL `https://noesinevitable-formularios.<subdominio>.workers.dev`.
Tiene que coincidir con `FORMS_ENDPOINT` en `lib/forms.ts`.

## Probar

```sh
curl -i -X POST https://noesinevitable-formularios.unpibedecompu.workers.dev/contacto \
  -H "Origin: https://noesinevitable.org" -H "Content-Type: application/json" \
  -d '{"email":"prueba@example.com","subject":"Prueba","message":"Hola"}'
```

Tiene que responder `{"ok":true}` y llegar un mail "Contacto: Prueba".
