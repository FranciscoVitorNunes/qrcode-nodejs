import permisions from "./utils/permisions.js";

async function handle(){
    let character=await permisions();
    let password=''

    for( let i =0; i<  process.env.LENGTH; i++){
        password += character[Math.floor(Math.random() * character.length)];
    }
    return password;
}

export default handle;