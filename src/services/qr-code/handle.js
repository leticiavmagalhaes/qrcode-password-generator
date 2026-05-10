//arquivo para lidar com a função do prompt-qrcode.js, ou seja, que manipula o qrcode.

import qr from "qrcode-terminal";
import chalk from "chalk";

async function handle(err, result) {
  if (err) {
    console.log("Error on application");
    return;
  }

  const isSmall = result.type == 2;
  qr.generate(result.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.green("QRCODE gerado com sucesso: \n"));
    console.log(qrcode);
  });

  //   para resgatar o resultado entre 1 ou 2 (escolha do usuário)
  //   result.type;
}

export default handle;
