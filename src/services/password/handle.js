import permittedCharacters from "./utils/pemitted-characters.js";

async function handle() {
  let characters = [];
  let password = "";

  const passwordLenght = process.env.PASSWORD_LENGHT;
  characters = await permittedCharacters();

  for (let i = 0; i < passwordLenght; i++) {
    //laço de repetição que pega o limite maximo da quantidade de caracteres, e sorteia aleatoriamente
    const index = Math.floor(Math.random() * characters.length);
    password += characters[index];
  }

  return password;
}

export default handle;
