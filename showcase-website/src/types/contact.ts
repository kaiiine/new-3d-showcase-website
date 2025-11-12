export interface formDataInterface{
    name: string,
    email: string,
    phone: string,
    company: string,
    message: string
}

export function formatMessage(formData: formDataInterface) {
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #0056b3;">Bonjour à tou(te)s !</h2>
        <p>Je me m'appelle <span style="font-weight:bold; text-decoration:underline"> ${formData.name}</span> et je me permets de vous contacter suite à une question / demande de devis pour mon projet. Vous trouverez ci-dessous les informations liées à ma demande :</p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr>
            <td style="font-weight: bold;">Nom:</td>
            <td>${formData.name}</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Email:</td>
            <td>${formData.email}</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Téléphone:</td>
            <td>${formData.phone}</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Entreprise:</td>
            <td>${formData.company || "Non renseignée"}</td>
          </tr>
          <tr>
            <td style="font-weight: bold;">Message:</td>
            <td>${formData.message || "Non renseigné"}</td>
          </tr>
        </table>
        <p style="margin-top: 20px;">Cordialement,</p>
        <p><strong>Votre équipe</strong></p>
        <img src="https://example.com/logo.png" alt="Logo" style="width: 150px; margin-top: 20px;" />
      </div>
    `
    
    // Retourner un objet JSON valide
    return {
        message: htmlContent
    }
}