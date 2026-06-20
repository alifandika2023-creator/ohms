// ======================
// LOGIN
// ======================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let username =
            document.getElementById("username").value;

        let password =
            document.getElementById("password").value;

        let users =
            JSON.parse(localStorage.getItem("users")) || [];

        let user =
            users.find(
                u =>
                    u.username === username &&
                    u.password === password
            );

        if (user) {

            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );

            window.location.href =
                "dashboard.html";

        } else {

            alert(
                "Username atau Password salah!"
            );

        }

    });

}


// ======================
// DETAIL PEMERIKSAAN
// ======================

function showDetail(
    nama,
    jk,
    bb,
    suhu,
    status,
    catatan
) {

    document.getElementById("namaOrangutan").innerText = nama;
    document.getElementById("jk").innerText = jk;
    document.getElementById("bb").innerText = bb;
    document.getElementById("suhu").innerText = suhu;
    document.getElementById("status").innerText = status;
    document.getElementById("catatan").innerText = catatan;

    document.getElementById("detailModal").style.display = "block";

}

function closeModal() {

    document.getElementById("detailModal").style.display = "none";

}


// ======================
// DETAIL ORANGUTAN
// ======================

function showOrangutan(
    nama,
    gender,
    umur,
    habitat,
    status,
    berat,
    suhu
){

    document.getElementById("oNama").innerHTML = nama;
    document.getElementById("oGender").innerHTML = gender;
    document.getElementById("oUmur").innerHTML = umur;
    document.getElementById("oHabitat").innerHTML = habitat;
    document.getElementById("oStatus").innerHTML = status;
    document.getElementById("oBerat").innerHTML = berat;
    document.getElementById("oSuhu").innerHTML = suhu;

    document.getElementById("orangutanModal").style.display = "block";
}

function closeOrangutan() {

    document.getElementById("orangutanModal").style.display =
        "none";

}


// ======================
// TUTUP MODAL SAAT KLIK
// DI LUAR AREA MODAL
// ======================

window.addEventListener("click", function (event) {

    const detailModal =
        document.getElementById("detailModal");

    const orangutanModal =
        document.getElementById("orangutanModal");

    if (
        detailModal &&
        event.target === detailModal
    ) {

        detailModal.style.display = "none";

    }

    if (
        orangutanModal &&
        event.target === orangutanModal
    ) {

        orangutanModal.style.display = "none";

    }

});
localStorage.setItem(
"currentUser",
JSON.stringify(user)
);
const currentUser =
JSON.parse(localStorage.getItem("currentUser"));

const welcomeText =
document.getElementById("welcomeText");

if(currentUser && welcomeText){

    welcomeText.innerHTML =
    "👋 Selamat Datang, " +
    currentUser.username;

}
