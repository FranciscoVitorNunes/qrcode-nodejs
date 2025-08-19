import prompts from 'prompt';
import mainPrompt from './Prompts/prompts-main.js';
import createRCode from './services/qrcode/create.js';
async function main(){
    prompts.get(mainPrompt, async (err, select) => {
        if (select.select ==1) createRCode();
        if (select.select ==2) console.log("Password option selected, functionality not implemented yet.");
    })
}

main()