import QRCode from "qrcode";
import fs from "fs";

export async function generarQR(
  nombre,
  apellido,
  fecha_nacimiento,
  filePath = null
) {
  const texto = `Nombre: ${nombre}\nApellido: ${apellido}\nFecha de nacimiento: ${fecha_nacimiento}`;
  try {
    const qr = await QRCode.toDataURL(texto);
    if (filePath) {
      // Extraer base64
      const base64Data = qr.replace(/^data:image\/png;base64,/, "");
      await fs.promises.writeFile(filePath, base64Data, "base64");
    }
    return qr;
  } catch (err) {
    throw new Error("Error generando QR: " + err.message);
  }
}
