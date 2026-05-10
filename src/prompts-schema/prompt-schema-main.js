import chalk from "chalk";

//configuração do prompt que irá aparecer na tela inicial
const PromptSchemaMain = [
  {
    name: "select",
    description: chalk.green(
      "Escolha a ferramenta (1- QRCODE ou 2 - PASSWORD)",
    ),
    //pattern: regex (valida o que o usuário digita)
    pattern: /^[1-2]+$/,
    message: chalk.red.italic("Escolha apenas entre 1 e 2"),
    required: true,
  },
];

export default PromptSchemaMain;
