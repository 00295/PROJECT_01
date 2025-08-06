from fastapi_mail import FastMail, ConnectionConfig, MessageSchema

import os

# конфиг для отправки почты
config = ConnectionConfig(
    MAIL_USERNAME=os.getenv("MAIL_USERNAME"),
    MAIL_PASSWORD=os.getenv("MAIL_PASSWORD"),
    MAIL_FROM=os.getenv("MAIL_FROM"),
    MAIL_PORT=587,
    MAIL_SERVER=os.getenv("MAIL_SERVER"),
    MAIL_FROM_NAME=os.getenv("MAIL_FROM_NAME"),
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True,
    
)
    
mail = FastMail(config=config)


async def send_email(email: str, token):
    #Создаем хтмл сообщения
    template = f"""
        <!DOCTYPE html>
        <html lang="en">
            <head>
            </head>
            <body>
                <div style ="display: flex; align-items; center; justify-content: center; flex-direction: column">
                    <h3>Account Verification</h3>
                    <br>

                    <p>Thanks to registration, please click on the button bellow to verify your account</p>

                    <a style="margin-top: 1rem; padding: 1rem; border-radius: 0.5rem; font-size: 1rem; text-decoration: none; background: #0275d8; color:white;" href="http://localhost:5173/validation/email?token={token}">Verify you email</a>
                </div>
            </body>
        </html>
    """
    # настройки отправления
    message = MessageSchema(
        subject="PROJECT_01 Account Verify",
        recipients= [email],
        body=template,
        subtype='html'
    )

    fast_mail = FastMail(config=config)
    await fast_mail.send_message(message=message)

    return(True)
