async function permisions(){
    const result=[]
    if (process.env.UPPERCASE_PERMISIONS == 'TRUE'){
        result.push(...'ABCDEFGHIJKLMNOPQRSTUVWXYZ')}
    if (process.env.LOWERCASE_PERMISIONS == 'TRUE'){
        result.push(...'abcdefghijklmnopqrstuvwxyz')}
    if (process.env.NUMBERS_PERMISIONS == 'TRUE'){
        result.push(...'0123456789')}
    if (process.env.SYMBOLS_PERMISIONS == 'TRUE'){
        result.push(...'!@#$%¨&*()_+=-{}[];:,.<>?/|')}
    return result;
}

async function handle(){
    let character=await permisions();
    let password=''

    for( let i =0; i<  process.env.LENGTH; i++){
        password += character[Math.floor(Math.random() * character.length)];
    }
    return password;
}

export default handle;