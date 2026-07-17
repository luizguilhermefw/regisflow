export interface IncomingWhatsappMessage {
  messageId: string;
  remoteJid: string;
  phone: string;
  text: string;
  fromMe: boolean;
}
