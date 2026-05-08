import crypto from 'node:crypto'

const ALGORITHM = 'aes-256-cbc';
const IV_LENGTH = 16;

function getKey() {
    if (!process.env.ENCRYPTION_KEY) {
        throw new Error('ENCRYPTION_KEY environment variable is not set');
    }
    return Buffer.from(process.env.ENCRYPTION_KEY, 'hex');
}

export function encrypt(text){
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGORITHM, getKey(), iv);
    const encrypted = Buffer.concat([cipher.update(String(text)), cipher.final()])
    return `${iv.toString('hex')} : ${encrypted.toString('hex')}`
}

export function decrypt(encryptedText){
    const [ivHex, encryptedHex] = encryptedText.split(' : ');
    const iv = Buffer.from(ivHex, 'hex');
    const encrypted = Buffer.from(encryptedHex, 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, getKey(), iv);
    return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString();
}
