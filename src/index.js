import prompts from 'prompt';
import mainPrompt from './Prompts/prompts-main.js';

async function main(){
    prompts.get(mainPrompt, async (err, select) => {
        if (select.select ==1) {
            console.log("Você escolheu gerar QR-code");
        }
        if (select.select ==2) {
            console.log("Você escolheu gerar Password");
        }
    })
}

main()