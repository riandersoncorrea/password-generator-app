export default function passwordGenerate() {
  let password: string = "";
  let characters: string = "Aa@#$%&-1234567890BCDEFGHIJKLMNOPbcdefghijklmnop!";
  let passwordLength: number = 8;

  for (let index = 0; index < passwordLength; index++) {
    password += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  return password;
}
