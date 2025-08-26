import handle from './handle.js'

async function create(){
    const password = await handle();
    console.log(password);
}

export default create;