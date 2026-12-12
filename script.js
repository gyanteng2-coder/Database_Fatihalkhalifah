
// =========================
// DB LEARN - JAVASCRIPT
// =========================

// DATA MATERI

const materi = [
    {
        icon: "🗄️",
        judul: "Pengertian Database",
        deskripsi: "Mengenal pengertian dan fungsi database.",
        isi: `
            <p>Database adalah kumpulan data yang disimpan
            secara sistematis sehingga mudah diakses,
            dikelola, dan diperbarui.</p>

            <h3>Fungsi Database:</h3>
            <ul>
                <li>Menyimpan data secara terstruktur.</li>
                <li>Mempermudah pencarian informasi.</li>
                <li>Mengurangi duplikasi data.</li>
                <li>Menjaga keamanan data.</li>
            </ul>
        `
    },
    {
        icon: "💻",
        judul: "DBMS",
        deskripsi: "Mengenal Database Management System.",
        isi: `
            <p>DBMS adalah perangkat lunak yang digunakan
            untuk membuat, mengelola, dan mengakses database.</p>

            <h3>Contoh DBMS:</h3>
            <ul>
                <li>MySQL</li>
                <li>PostgreSQL</li>
                <li>Oracle Database</li>
                <li>Microsoft SQL Server</li>
            </ul>
        `
    },
    {
        icon: "📊",
        judul: "Jenis Database",
        deskripsi: "Mengenal berbagai jenis database.",
        isi: `
            <p>Database memiliki beberapa jenis berdasarkan
            cara penyimpanan dan pengelolaan datanya.</p>

            <ul>
                <li>Relasional: Data disimpan dalam tabel.</li>
                <li>NoSQL: Data disimpan dalam struktur
                non-relasional.</li>
                <li>Hierarkis: Data disusun bertingkat.</li>
            </ul>
        `
    },
    {
        icon: "🔗",
        judul: "ERD",
        deskripsi: "Memahami Entity Relationship Diagram.",
        isi: `
            <p>ERD adalah diagram yang digunakan untuk
            menggambarkan hubungan antar entitas
            dalam sebuah database.</p>

            <h3>Komponen ERD:</h3>
            <ul>
                <li>Entity: Objek yang datanya disimpan.</li>
                <li>Attribute: Karakteristik sebuah entity.</li>
                <li>Relationship: Hubungan antar entity.</li>
            </ul>
        `
    },
    {
        icon: "⌨️",
        judul: "SQL",
        deskripsi: "Belajar bahasa SQL dasar.",
        isi: `
            <p>SQL (Structured Query Language) adalah
            bahasa yang digunakan untuk mengelola
            database relasional.</p>

            <h3>Contoh perintah SQL:</h3>

            <pre><code>CREATE DATABASE sekolah;

USE sekolah;

CREATE TABLE siswa (
    id INT PRIMARY KEY,
    nama VARCHAR(100)
);</code></pre>

            <p>Perintah tersebut membuat database sekolah
            dan tabel siswa.</p>
        `
    },
    {
        icon: "⚙️",
        judul: "CRUD",
        deskripsi: "Memahami operasi pengolahan data.",
        isi: `
            <p>CRUD merupakan empat operasi dasar
            dalam pengelolaan data.</p>

            <ul>
                <li>Create: Menambahkan data.</li>
                <li>Read: Membaca data.</li>
                <li>Update: Mengubah data.</li>
                <li>Delete: Menghapus data.</li>
            </ul>
        `
    }
];

// MENGAMBIL ELEMEN HTML

const container = document.getElementById("materiContainer");
const detail = document.getElementById("detailMateri");
const judulDetail = document.getElementById("judulDetail");
const isiDetail = document.getElementById("isiDetail");

// MENAMPILKAN KARTU MATERI

function tampilkanMateri() {

    container.innerHTML = "";

    materi.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "materi-card";

        const icon = document.createElement("div");
        icon.className = "card-icon";
        icon.textContent = item.icon;

        const judul = document.createElement("h3");
        judul.textContent = item.judul;

        const deskripsi = document.createElement("p");
        deskripsi.textContent = item.deskripsi;

        const tombol = document.createElement("button");
        tombol.textContent = "Pelajari Materi →";

        tombol.addEventListener("click", function() {
            bukaMateri(index);
        });

        card.append(icon, judul, deskripsi, tombol);

        container.appendChild(card);
    });
}

// MEMBUKA DETAIL MATERI

function bukaMateri(index) {

    const item = materi[index];

    judulDetail.textContent = item.judul;
    isiDetail.innerHTML = item.isi;

    detail.hidden = false;

    detail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// MENUTUP DETAIL MATERI

document.getElementById("closeBtn")
    .addEventListener("click", function() {

        detail.hidden = true;

    });

// MENU NAVIGASI HP

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function() {

    navMenu.classList.toggle("active");

    const terbuka = navMenu.classList.contains("active");

    menuBtn.textContent = terbuka ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", terbuka);

});

// MENUTUP MENU SETELAH DIKLIK

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");

    });

});

// TAHUN OTOMATIS

document.getElementById("tahun").textContent =
    new Date().getFullYear();

// MENJALANKAN WEBSITE

tampilkanMateri();

console.log("DB Learn berhasil dijalankan!");
