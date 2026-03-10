const dataUser = {
 nama: "Budi",
 umur: 20
}

const dataKontak = {
 email: "budi@gmail.com",
 kota: "Bandung"
}

const dataLengkap = {...dataUser, ...dataKontak};
console.log(dataLengkap);