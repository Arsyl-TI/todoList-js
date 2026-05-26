const namaOrang = document.getElementById("nama");
const umurOrang = document.getElementById("umur");
const tambah = document.getElementById("tombolTambah");
const tabelOrang = document.getElementById("tabel");

let users = [];

tambah.addEventListener("click", () =>{
    
    const newUser = {
        nama: namaOrang.value,
        umur: umurOrang.value
    }

    users.push(newUser)

    renderTable()

    namaOrang.value = "";
    umurOrang.value = "";
})

function renderTable(){
    
    tabelOrang.innerHTML = users.map((user) => {
        return `
            <tr>
                <td>${user.nama}</td>
                <td>${user.umur}</td>
            </tr>
        `
    }).join("")

}
 