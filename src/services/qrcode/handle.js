import qrcode from 'qrcode-terminal';

import chalk from 'chalk';

function handle(err, result) {
if(err) {
    console.error(chalk.red('Erro ao obter os dados:'), err);
    return;
}

const isSmall = result.type == 2;

qrcode.generate(result.link, {small: isSmall}, (qrcode) =>{ 
    console.log(chalk.green('QR Code gerado com sucesso:\n'));
    console.log(qrcode);
})
}
export default handle;