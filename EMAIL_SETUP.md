# Configuración del Sistema de Emails

## Paso 1: Crear cuenta en Resend

1. Ve a [https://resend.com](https://resend.com)
2. Crea una cuenta gratuita
3. Verifica tu email

## Paso 2: Obtener API Key

1. En el dashboard de Resend, ve a "API Keys"
2. Crea una nueva API key
3. Copia la clave (empieza con `re_`)

## Paso 3: Configurar Variables de Entorno

1. Crea un archivo `.env.local` en la raíz del proyecto
2. Agrega las siguientes variables:

```bash
RESEND_API_KEY=tu_api_key_aqui
ADMIN_EMAIL=tu-email@ejemplo.com
FROM_EMAIL=noreply@terrazas.com
```

## Paso 4: Verificar Dominio (Opcional pero Recomendado)

1. En Resend, ve a "Domains"
2. Agrega tu dominio (ej: `terrazas.com`)
3. Sigue las instrucciones de verificación DNS
4. Una vez verificado, actualiza `FROM_EMAIL` en `.env.local`

## Paso 5: Personalizar Emails

Los templates de email están en `src/app/api/contact/route.ts`. Puedes personalizar:

- Diseño HTML
- Contenido del mensaje
- Asunto del email
- Información de contacto

## Funcionalidades Implementadas

✅ **Email al Administrador**: Recibes todas las consultas de clientes
✅ **Email de Confirmación**: Los clientes reciben confirmación automática
✅ **Validación de Formulario**: Campos requeridos y validación
✅ **Estados de Carga**: Indicadores visuales durante el envío
✅ **Manejo de Errores**: Mensajes claros para el usuario
✅ **Diseño Responsivo**: Emails se ven bien en todos los dispositivos

## Plan Gratuito de Resend

- **3,000 emails/mes** gratuitos
- **100 emails/día** para desarrollo
- **Soporte por email**
- **Webhooks** para notificaciones
- **Analytics** básicos

## Solución de Problemas

### Error: "Invalid API Key"
- Verifica que `RESEND_API_KEY` esté correctamente configurada
- Asegúrate de que la API key sea válida y esté activa

### Error: "Domain not verified"
- Verifica tu dominio en Resend
- O usa un email verificado temporalmente

### Emails no se envían
- Revisa la consola del navegador
- Verifica los logs del servidor
- Confirma que la API key tenga permisos de envío

## Soporte

Si tienes problemas, consulta:
- [Documentación de Resend](https://resend.com/docs)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)



