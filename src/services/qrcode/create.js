import prompt from "prompt";
import qrcodePrompt from '../../Prompts-schemes/prompt-qrcode.js';
import handle from "./handle.js";

async function createRCode(){
    prompt.get(qrcodePrompt, handle);
}

export default createRCode;