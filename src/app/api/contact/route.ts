import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    // Log para debugging
    console.log('🔍 API Route llamada')
    console.log('🔑 RESEND_API_KEY:', process.env.RESEND_API_KEY ? '✅ Configurada' : '❌ No configurada')
    console.log('📧 ADMIN_EMAIL:', process.env.ADMIN_EMAIL)
    console.log('📤 FROM_EMAIL:', process.env.FROM_EMAIL)

    // Log del request completo
    console.log('📨 Request headers:', Object.fromEntries(request.headers.entries()))
    console.log('📨 Request method:', request.method)
    console.log('📨 Request URL:', request.url)

    const body = await request.json()
    console.log('📦 Body completo recibido:', body)
    console.log('📦 Tipo de body:', typeof body)

    const { name, email, phone, message, projectType } = body

    console.log('📝 Datos extraídos:', { name, email, phone, message, projectType })
    console.log('📝 Verificación de campos:')
    console.log('  - name:', name, typeof name, name ? '✅' : '❌')
    console.log('  - email:', email, typeof email, email ? '✅' : '❌')
    console.log('  - phone:', phone, typeof phone, phone ? '✅' : '❌')
    console.log('  - message:', message, typeof message, message ? '✅' : '❌')
    console.log('  - projectType:', projectType, typeof projectType, projectType ? '✅' : '❌')

    // Validación básica
    if (!name || !email || !message) {
      console.log('❌ Validación fallida')
      return NextResponse.json(
        { error: 'Nombre, email y mensaje son requeridos' },
        { status: 400 }
      )
    }

    console.log('📤 Intentando enviar email al administrador...')
    
    // Enviar email al administrador
    console.log('📤 Configuración del email al administrador:')
    console.log('  - from:', process.env.FROM_EMAIL || 'Terrazas <noreply@terrazas.com>')
    console.log('  - to:', [process.env.ADMIN_EMAIL || 'admin@terrazas.com'])
    console.log('  - subject:', `Nueva consulta de ${name} - ${projectType}`)
    
    const adminEmail = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'Terrazas <noreply@terrazas.com>',
      to: [process.env.ADMIN_EMAIL || 'admin@terrazas.com'],
      subject: `Nueva consulta de ${name} - ${projectType}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1f2937; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
            Nueva Consulta de Cliente
          </h2>
          
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Información del Cliente:</h3>
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Teléfono:</strong> ${phone || 'No proporcionado'}</p>
            <p><strong>Tipo de Proyecto:</strong> ${projectType}</p>
          </div>
          
          <div style="background-color: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">Mensaje:</h3>
            <p style="line-height: 1.6; color: #1e3a8a;">${message}</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 14px;">
              Este mensaje fue enviado desde el formulario de contacto de Terrazas
            </p>
          </div>
        </div>
      `
    })

    console.log('✅ Respuesta completa de Resend (admin):', adminEmail)
    console.log('✅ Email al administrador enviado - ID:', adminEmail.data?.id)
    console.log('✅ Email al administrador enviado - Status:', adminEmail.data ? 'Success' : 'Failed')
    console.log('✅ Email al administrador enviado - Error:', adminEmail.error)

    console.log('📤 Intentando enviar email de confirmación...')
    
    // Enviar email de confirmación al cliente
    const confirmationEmail = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'Terrazas <noreply@terrazas.com>',
      to: [email],
      subject: 'Gracias por tu consulta - Terrazas',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1f2937; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
            ¡Gracias por contactarnos!
          </h2>
          
          <p style="color: #374151; line-height: 1.6;">
            Hola ${name},
          </p>
          
          <p style="color: #374151; line-height: 1.6;">
            Hemos recibido tu consulta sobre tu proyecto de <strong>${projectType}</strong> y nos pondremos en contacto contigo lo antes posible.
          </p>
          
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #22c55e;">
            <h3 style="color: #166534; margin-top: 0;">Resumen de tu consulta:</h3>
            <p><strong>Proyecto:</strong> ${projectType}</p>
            <p><strong>Mensaje:</strong> ${message}</p>
          </div>
          
          <p style="color: #374151; line-height: 1.6;">
            Nuestro equipo revisará los detalles de tu proyecto y te contactaremos en las próximas 24-48 horas para programar una consulta gratuita.
          </p>
          
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h4 style="color: #374151; margin-top: 0;">¿Tienes alguna pregunta urgente?</h4>
            <p style="color: #6b7280; margin-bottom: 10px;">
              Puedes contactarnos directamente:
            </p>
            <p style="color: #6b7280; margin: 5px 0;">
              📞 <strong>Teléfono:</strong> +52 (55) 1234-5678
            </p>
            <p style="color: #6b7280; margin: 5px 0;">
              📧 <strong>Email:</strong> info@terrazas.com
            </p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 14px;">
              Saludos,<br>
              El equipo de Terrazas
            </p>
          </div>
        </div>
      `
    })

    console.log('✅ Respuesta completa de Resend (confirmación):', confirmationEmail)
    console.log('✅ Email de confirmación enviado - ID:', confirmationEmail.data?.id)
    console.log('✅ Email de confirmación enviado - Status:', confirmationEmail.data ? 'Success' : 'Failed')
    console.log('✅ Email de confirmación enviado - Error:', confirmationEmail.error)

    return NextResponse.json(
      { 
        success: true, 
        message: 'Mensaje enviado correctamente',
        adminEmailId: adminEmail.data?.id,
        confirmationEmailId: confirmationEmail.data?.id
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('❌ Error enviando email:', error)
    
    // Log más detallado del error
    if (error instanceof Error) {
      console.error('📋 Mensaje de error:', error.message)
      console.error('📋 Stack trace:', error.stack)
    }
    
    return NextResponse.json(
      { 
        error: 'Error interno del servidor',
        details: error instanceof Error ? error.message : 'Error desconocido'
      },
      { status: 500 }
    )
  }
}
