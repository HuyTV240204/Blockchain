const crypto = require("crypto");
const fs = require("fs");

console.log('==== THUC HANH: Chu ky so & Xac thuc ====');

//Buoc 1: Tao chu ky RSA
console.log('Buoc 1: Tao chu ky RSA');

const {generateKeyPairSync} = crypto;

const {publicKey, privateKey} = generateKeyPairSync('rsa', 
    {
        modulusLength: 2048,
        publicKeyEncoding: {
            type: 'spki',
            format: 'pem'
        },
        privateKeyEncoding: {
            type: 'pkcs8',
            format: 'pem'
        }
    }
)

console.log('Public Key (co the chia se): ')
console.log(publicKey);

console.log('Private Key (khong duoc chia se): ')
console.log(privateKey);

//Buoc 2: Tao chu ky cho mot thong diep
console.log('Buoc 2: Tao chu ky cho mot thong diep');
const message = "Ban da chuyen 100 BTC cho A";
const signer = crypto.createSign('sha256');
signer.update(message);
const signature = signer.sign(privateKey, 'hex');
console.log('Thong diep: ' + message);
console.log('Chu ky: ' + signature);

//Buoc 3: Xac minh chu ky (Ben phia nguoi nhan)
console.log('Buoc 3: Xac minh chu ky (Ben phia nguoi nhan)');
const verifier = crypto.createVerify('sha256');
verifier.update(message);
const isValid = verifier.verify(publicKey, signature, 'hex');
console.log('Ket qua xac minh: ' + ((isValid)? 'Hop le' : 'Khong hop le'));

//Buoc 4: Thu gia mao thong diep
console.log('Buoc 4: Thu gia mao thong');
const fakeMsg = "Ban da chuyen 1000 BTC cho A";
const verifierF = crypto.createVerify('sha256');
verifierF.update(fakeMsg);
const isValidF = verifierF.verify(publicKey, signature, 'hex');
console.log('Thong diep: ' + fakeMsg);
console.log('Ket qua xac minh: ' + ((isValidF)? 'Hop le' : 'Khong hop le'));

//Buoc 5: Thu ky bang khoa sai
console.log('Buoc 5: Thu ky bang khoa sai');
const {publicKey: publicKey2} = generateKeyPairSync('rsa', 
    {
        modulusLength: 2048,
        publicKeyEncoding: {
            type: 'spki',
            format: 'pem'
        },
        privateKeyEncoding: {
            type: 'pkcs8',
            format: 'pem'
        }
    }
)

const verifierWrongKey = crypto.createVerify('sha256');
verifierWrongKey.update(fakeMsg);
const isWrongKeyValid = verifierWrongKey.verify(publicKey2, signature, 'hex');

console.log('Public key khac: ' + publicKey2);
console.log('Thong diep: ' + fakeMsg);
console.log('Ket qua xac minh: ' + ((isWrongKeyValid)? 'Hop le' : 'Khong hop le'));