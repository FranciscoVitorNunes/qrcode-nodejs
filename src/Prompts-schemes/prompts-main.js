import chalk from "chalk";

const mainPrompt=[
    {
        name:"select",
        descripition:chalk.yellow("Selecione uma opção[ 1- Gerar QR-code | 2- Password ]"),
        pattern:/^[1-2]$/,
        message:chalk.red.italic("Opção inválida, por favor selecione 1 ou 2"),
        require: true,
    }
];
export default mainPrompt;