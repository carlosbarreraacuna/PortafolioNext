import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

// Largo maximo por campo: evita que se use el formulario para enviar textos enormes.
const MAX = { name: 100, email: 150, phone: 30, message: 4000 };

// Lo que escribe el visitante entra al HTML del correo como texto, nunca como marcado.
const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    const data = {};
    for (const [field, max] of Object.entries(MAX)) {
      const value = body?.[field] ?? '';
      if (typeof value !== 'string' || value.length > max) {
        return NextResponse.json({ error: 'Datos no válidos' }, { status: 400 });
      }
      data[field] = value.trim();
    }

    // Nombre y telefono van en una sola linea (el nombre tambien va en el asunto).
    const name = data.name.replace(/[\r\n]+/g, ' ');
    const phone = data.phone.replace(/[\r\n]+/g, ' ');
    const { email, message } = data;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Nombre, correo y mensaje son obligatorios' },
        { status: 400 }
      );
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'El formato del email no es válido' },
        { status: 400 }
      );
    }

    // Crear el transporter con las credenciales SMTP de Brevo
    const transporter = nodemailer.createTransport({
      host: process.env.NEXT_PUBLIC_MAIL_HOST,
      port: parseInt(process.env.NEXT_PUBLIC_MAIL_PORT),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.NEXT_PUBLIC_MAIL_USERNAME,
        pass: process.env.NEXT_PUBLIC_MAIL_PASSWORD,
      }
    });

    // Contenido HTML del correo
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
          Nuevo mensaje de contacto
        </h2>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #555; margin-bottom: 5px;">Información de Contacto:</h3>
          <p><strong>Nombre completo:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Teléfono:</strong> ${escapeHtml(phone || 'No indicado')}</p>
        </div>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #555; margin-bottom: 5px;">Mensaje:</h3>
          <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; border-left: 4px solid #007bff;">
            ${escapeHtml(message).replace(/\n/g, '<br>')}
          </div>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666;">
          <p>Este mensaje fue enviado desde el formulario de contacto de tu portafolio.</p>
          <p>Fecha de envío: ${new Date().toLocaleString('es-CO', { 
            timeZone: 'America/Bogota',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
        </div>
      </div>
    `;

    // Configurar el correo
    const mailOptions = {
      from: {
        name: `${name}`,
        address: process.env.NEXT_PUBLIC_MAIL_FROM_ADDRESS
      },
      to: process.env.NEXT_PUBLIC_MAIL_FROM_ADDRESS, // Enviar a tu propio correo
      replyTo: email, // Para responder directamente al remitente
      subject: `Nuevo mensaje de contacto - ${name}`,
      html: htmlContent,
      text: `
        Nuevo mensaje de contacto
        
        Información de Contacto:
        Nombre completo: ${name}
        Email: ${email}
        Teléfono: ${phone || 'No indicado'}
        
        Mensaje:
        ${message}
        
        ---
        Este mensaje fue enviado desde el formulario de contacto de tu portafolio.
        Fecha de envío: ${new Date().toLocaleString('es-CO', { 
          timeZone: 'America/Bogota',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}
      `
    };

    // Enviar el correo
    const info = await transporter.sendMail(mailOptions);
    
    console.log('Email sent successfully:', info.messageId);
    return NextResponse.json(
      { message: 'Correo enviado exitosamente' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error sending email via Brevo SMTP:', error);
    return NextResponse.json(
      { error: 'Error al enviar el correo' },
      { status: 500 }
    );
  }
}
