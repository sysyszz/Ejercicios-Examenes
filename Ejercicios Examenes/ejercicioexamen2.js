const calcularEdad = (...edades) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (edades.length === 0) {
                return reject("No se proporcionaron edades");
            }

            const mayores = edades.filter(e => e >= 18);
            const menores = edades.filter(e => e < 18);

            resolve({
                total: edades.length,
                mayores,
                menores,
                conteoMayores: mayores.length,
                conteoMenores: menores.length
            });
        }, 1000);
    });
};

calcularEdad(23, 12, 17, 18, 29)
    .then((resultado) => {
        console.log(resultado);
    })
    .catch((error) => {
        console.error(error);
    });
    