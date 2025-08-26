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
export default permisions;