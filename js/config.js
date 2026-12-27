/* ==========================================================================
   CONFIG.JS - PUSAT DATA UNDANGAN PERNIKAHAN ISLAMI 3D (WALIMATUL 'URS)
   Ubah nama, tanggal Masehi/Hijriyah, lokasi, rekening, dan opsi foto di sini.
   ========================================================================== */

const ISLAMIC_WEDDING_CONFIG = {
    // 1. Pengaturan Tampilan
    // Set false untuk konsep Islami tanpa foto wajah (monogram kaligrafi anggun).
    // Set true jika ingin menampilkan foto mempelai.
    showPhotos: false,

    // 2. Identitas Mempelai
    couple: {
        shortTitle: "Fauzan & Aisyah",
        monogram: "F & A",
        hashtag: "#FauzanAisyahMenujuHalal",
        weddingDateISO: "2027-02-21T08:00:00+07:00",
        displayDateMasehi: "Ahad, 21 Februari 2027",
        displayDateHijri: "14 Ramadhan 1448 H",
        city: "Yogyakarta",
        groom: {
            nickname: "Fauzan",
            fullName: "Muhammad Fauzan Hakim, S.T.",
            childOrder: "Putra Pertama dari",
            parents: "Bapak H. Ahmad Sulaiman & Ibu Hj. Siti Fatimah",
            instagram: "@fauzan.hakim",
            instagramUrl: "https://instagram.com",
            initial: "F",
            photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85"
        },
        bride: {
            nickname: "Aisyah",
            fullName: "Aisyah Rahma Nuraini, S.Ked.",
            childOrder: "Putri Kedua dari",
            parents: "Bapak H. Ridwan Hidayat & Ibu Hj. Mariam Azzahra",
            instagram: "@aisyah.rahma",
            instagramUrl: "https://instagram.com",
            initial: "A",
            photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85"
        }
    },

    // 3. Ayat & Doa Nabi
    ayat: {
        arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً",
        translation: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
        source: "Q.S. Ar-Rum : 21"
    },

    prayer: {
        arabic: "بَارَكَ اللّٰهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِيْ خَيْرٍ",
        translation: "Semoga Allah memberkahimu di waktu bahagia dan memberkahimu di waktu susah, serta semoga Allah mempersatukan kalian berdua dalam kebaikan.",
        source: "H.R. Abu Dawud & Tirmidzi"
    },

    // 4. Rangkaian Acara
    events: [
        {
            id: "akad",
            label: "01",
            title: "Akad Nikah",
            dayDate: "Ahad, 21 Februari 2027",
            hijri: "14 Ramadhan 1448 H",
            time: "08.00 – 09.30 WIB",
            venue: "Masjid Gedhe Kauman / Ruang Utama",
            address: "Jl. Alun-Alun Utara, Ngupasan, Gondomanan, Yogyakarta",
            mapsUrl: "https://maps.google.com/?q=Masjid+Gedhe+Kauman+Yogyakarta",
            note: "Mohon hadir 15 menit lebih awal untuk menjaga kekhidmatan prosesi ijab qabul."
        },
        {
            id: "walimah",
            label: "02",
            title: "Walimatul 'Urs",
            dayDate: "Ahad, 21 Februari 2027",
            hijri: "14 Ramadhan 1448 H",
            time: "10.30 – 13.30 WIB",
            venue: "Pendopo Ndalem Santoso",
            address: "Jl. Prawirotaman No. 14, Brontokusuman, Mergangsan, Yogyakarta",
            mapsUrl: "https://maps.google.com/?q=Prawirotaman+Yogyakarta",
            note: "Area tamu ikhwan dan akhwat disediakan terpisah dengan nyaman."
        }
    ],

    // 5. Adab Hadir Walimah & Dress Code
    etiquette: [
        "Menjaga niat baik serta mendoakan keberkahan untuk kedua mempelai.",
        "Mengenakan busana yang sopan, bersih, tertutup, dan syar'i.",
        "Menikmati hidangan sambil duduk serta menggunakan tangan kanan.",
        "Menjaga ketenangan selama prosesi akad dan bacaan doa berlangsung."
    ],

    dressCode: {
        title: "Nuansa Bersahaja & Syar'i",
        subtitle: "Kami mengajak para tamu mengenakan busana sopan dengan sentuhan warna tenang berikut:",
        swatches: [
            { name: "Ivory", hex: "#F5F0E6" },
            { name: "Warm Sand", hex: "#DDD2BF" },
            { name: "Soft Sage", hex: "#8F9C89" },
            { name: "Emerald", hex: "#284338" },
            { name: "Champagne", hex: "#C5A46D" }
        ]
    },

    // 6. Perjalanan Menuju Halal (Ta'aruf -> Khitbah -> Akad)
    stories: [
        {
            step: "TA'ARUF",
            year: "Agustus 2026",
            title: "Saling Mengenal dalam Ridho-Nya",
            text: "Berawal dari perkenalan melalui keluarga dan guru ngaji, kami bertukar biodata dan visi membangun keluarga yang berlandaskan iman serta ketenangan."
        },
        {
            step: "NAZHOR & ISTIKHARAH",
            year: "Oktober 2026",
            title: "Memantapkan Hati dengan Doa",
            text: "Pertemuan pertama ditemani wali berlangsung teduh. Setelah bermunajat dan bermusyawarah dengan orang tua, Allah melapangkan jalan bagi niat baik kami."
        },
        {
            step: "KHITBAH",
            year: "Desember 2026",
            title: "Mengikat Janji Baik",
            text: "Di hadapan kedua keluarga besar, lamaran sederhana terlaksana penuh kehangatan sebagai langkah awal menuju ikatan suci pernikahan."
        },
        {
            step: "AKAD & WALIMAH",
            year: "Februari 2027",
            title: "Menyempurnakan Separuh Agama",
            text: "InsyaAllah dengan doa restu keluarga dan sahabat, kami siap melangkah dalam ikatan sakinah, mawaddah, warahmah."
        }
    ],

    // 7. Tanda Kasih / Hadiah Pernikahan
    gifts: {
        accounts: [
            {
                bank: "Bank Syariah Indonesia (BSI)",
                number: "7189204561",
                holder: "Muhammad Fauzan Hakim"
            },
            {
                bank: "Bank Central Asia (BCA)",
                number: "4560918273",
                holder: "Aisyah Rahma Nuraini"
            }
        ],
        shipping: {
            recipient: "Fauzan & Aisyah",
            phone: "0812-3456-7890",
            address: "Jl. Kaliurang KM 7.5, Perum Pesona Asri Blok B-12, Ngaglik, Sleman, Yogyakarta 55581"
        }
    },

    // 8. RSVP & Doa Restu
    rsvp: {
        whatsappNumber: "6281234567890",
        initialWishes: [
            {
                name: "Ustadz Hendra & Keluarga",
                attendance: "Hadir",
                message: "Barakallahu laka wa baraka 'alaika wa jama'a bainakuma fi khair. Semoga menjadi keluarga Qur'ani yang menebarkan kebaikan.",
                time: "Baru saja"
            },
            {
                name: "Nadia & Suami",
                attendance: "Hadir",
                message: "MasyaAllah, tabarakallah! Ikut berbahagia sekali atas pernikahan kalian. InsyaAllah hadir di pendopo untuk ikut mendoakan.",
                time: "1 jam lalu"
            },
            {
                name: "Farhan Maulana",
                attendance: "Belum Dapat Hadir",
                message: "Mohon maaf belum bisa hadir langsung karena tugas di luar kota. Doa terbaik semoga sakinah, mawaddah, warahmah selamanya.",
                time: "Kemarin"
            }
        ]
    }
};

window.ISLAMIC_WEDDING_CONFIG = ISLAMIC_WEDDING_CONFIG;
