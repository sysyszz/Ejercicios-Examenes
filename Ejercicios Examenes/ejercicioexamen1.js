function MedirVelocidad (distancia,tiempo){
    return new Promise((resolve) => {
    setTimeout(() =>{
        let velocidad;
        if(typeof distancia !="number" ||  typeof tiempo !="number"){
            reject("La distancia y el tiempo deben ser numericos")
        }else {
            velocidad= tiempo !==0 ? distancia/tiempo :0;
        }
        resolve(velocidad); 
    },1000);
    });
};

MedirVelocidad(100,5).then((r) =>
    console.log("Velocidad= " + r )).catch(console.log);

async function main() {
    const res= await MedirVelocidad (100,5);
    console.log("Velocidad= "+res);
}
main();