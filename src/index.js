import prompt from "prompt";
import PromptSchemaMain from "./prompts-schema/prompt-schema-main.js";
import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";

async function main() {
  if (err) console.log(err);

  //prompt schema: objeto de configuração (PromptSchemaMain)
  //callback: function com parametros de erro e resultado/choose
  prompt.get(PromptSchemaMain, async (err, choose) => {
    if (choose.select == 1) await createQRCode();
    if (choose.select == 2) await createPassword();
  });

  prompt.start();
}

main();
