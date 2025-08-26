import chalk from "chalk";

const qrcodePrompt=[
    {
        name:"link",
        descripition:chalk.yellow("Digite o texto ou URL para gerar o QR-code:"),
    },
    {
        name:"type",
        description: chalk.yellow("Selecione o tipo de QR-code [1- imagem | 2- terminal]:"),
        pattern: /^[1-2]$/,
        message: chalk.red.italic("Opção inválida, por favor selecione 1 ou 2"),
        required: true, 
    }
];
export default qrcodePrompt;