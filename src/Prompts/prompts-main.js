const mainPrompt=[
    {
        name:"select",
        descripition:"Selecione uma opção[ 1- Gerar QR-code | 2- Password ]",
        pattern:/^[1-2]$/,
        message:"Opção inválida, por favor selecione 1 ou 2",
        require: true,
    }
];
export default mainPrompt;