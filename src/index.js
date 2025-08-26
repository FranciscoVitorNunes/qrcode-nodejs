import prompts from 'prompt';
import mainPrompt from './Prompts/prompts-main.js';
import createRCode from './services/qrcode/create.js';
import createPassword from './services/password/create.js';
import create from './services/password/create.js';
async function main(){
    prompts.get(mainPrompt, async (err, select) => {
        if (select.select ==1) createRCode();
        if (select.select ==2) createPassword();
    })
}

main()