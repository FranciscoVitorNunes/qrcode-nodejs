import prompt from "prompt";
import qrcodePrompt from '../Prompts/prompt-qrcode.js';

async function createRCode(){
    prompt.get(qrcodePrompt, (err, result) =>{

    });
}

export default createRCode;