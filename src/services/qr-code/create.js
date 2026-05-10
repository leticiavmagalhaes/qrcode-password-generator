import prompt from "prompt";
import PromptSchemaQRCode from "../../prompts-schema/prompt-schema-qrcode.js";
import handle from "./handle.js";

//invocação do prompt-qrcode.js
async function createQRCode() {

  prompt.get(PromptSchemaQRCode, handle);
  prompt.start();

 
}

export default createQRCode;
