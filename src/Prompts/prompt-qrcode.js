import chalk from "chalk";

const qrcodePrompt=[
    {
        name:"select",
        descripition:chalk.yellow(),
        pattern:/^[1-2]$/,
        message:chalk.red.italic("Opção inválida, por favor selecione 1 ou 2"),
        require: true,
    }
];
export default qrcodePrompt;