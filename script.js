const songsDB = [
    {
        id: 1,
        title: "Yurak",
        artist: "Botir Qodirov",
        genre: "Pop",
        lyrics: `Yurak, yurak, yurak senga aytaman,
        Ko'ngilning to'liq sirlarini.
        Har qadamda men sizni eslayman,
        Sizsiz menga kunlar qorong'i.
        
        Qaysi osmonda yulduzlar yonar,
        Kimlar yig'lar bulutlar ostida.
        Sizga boqaman - ko'k rangda sayr etar,
        Bir umr sizga shoir bo'laman.
        
        Yurak, yurak, yurak senga aytaman,
        Oshiqman deb ketma bu dunyoda.
        Sizsiz o'tmas kunlarim, ha, o'tmas,
        Bir soniya ham unutilmas siz.`
    },
    {
        id: 2,
        title: "Sevgi",
        artist: "Mukhiddin Qosimov",
        genre: "Folk",
        lyrics: `Sevgi - bu tuyg'u eng oliy,
        Kimdir kelsa, yurak quvonar.
        Bir marta ko'rsang, unutmasdan,
        Umr bo'yi sevib yurarsan.
        
        Bahor kelganda, gullar ochiladi,
        Yurakda sevgi alvonlanadi.
        Qiz bolaning ko'zi - osmon",
        Kimdir tushsa, o'sha quvonar.
        
        Sevgi - hayotning maqsadi,
        Undan boshqa yo'l yo'q odamda.
        Kimdir sevsa, baxtli bo'ladi,
        Sog'inch - umrning sovg'asi.`
    },
    {
        id: 3,
        title: "Onajonim",
        artist: "Shoxruxbek Ergashev",
        genre: "Pop",
        lyrics: `Onajonim, siz mening eng sevimlim,
        Hayotimning yorug'ligi,
        Kechalar yotib, sizni eslayman,
        Ko'z yoshlari to'kilib ketar.
        
        Onam - hayot manbai,
        Kimdir menga bunday mehrli.
        Sizning tilingiz - madadkor til,
        Sizning qo'lingiz - ishonch qo'li.
        
        Onajonim, sizni qancha sevaman,
        So'zlar yetmaydi ifodalashga.
        Doim duo qilaman siz uchun,
        Xudo saqlasin sizni tonggacha.`
    },
    {
        id: 4,
        title: "Ayriliq",
        artist: "Rayhon",
        genre: "Pop",
        lyrics: `Ayriliq - og'riq, ayriliq - azob,
        Ko'zlar yosh to'kar, yurak to'ladi.
        Siz ketdingiz, lekin esda qoldim,
        Har bir tunda sizni kutaman.
        
        Ko'chada yolg'iz yurarman,
        Har qaysi joy sizni eslatadi.
        Bir vaqtlar birga yurgan ko'cha,
        Endi bo'sh, faqat shamol esar.
        
        Ayriliq o'ylab ko'rsangiz,
        Bir zum bo'lsa ham yig'layman.
        Lekin bilaman, bu dunyoda,
        Yana uchrashamiz albatta.`
    },
    {
        id: 5,
        title: "Tinchlik",
        artist: "Shoxruxbek Ergashev",
        genre: "Folk",
        lyrics: `Tinchlik bo'lsin, tinchlik bo'lsin,
        Har bir uyga, har bir qalbga.
        Tinchi yo'q yerda baxt yo'qdir,
        Tinchiqsiz - hayot zindondir.
        
        Bog'larda qushlar kuylar,
        Bolalar kulib o'ynar.
        Onalar farzandlarini qo'liga olar,
        Shu payt dunyoda tinchlik bor.
        
        Tinchlik - eng katta boyliq,
        Tinchlik - insonning orzusi.
        Xudo bersin hammaga tinchlik,
        Tinchlik bilan to'lsin dunyomiz.`
    },
    {
        id: 6,
        title: "Go'zal",
        artist: "Visola",
        genre: "Pop",
        lyrics: `Go'zal, go'zal, siz juda go'zal,
        Yuzingiz - quyosh, ko'zlaringiz - yulduz.
        Qaysi osmonning farishtasisiz,
        Kimlar yaratdi bunday go'zallikni.
        
        Har qarashingiz - bir olam,
        Har bir insoningiz - bir davlat.
        Sizga boqarman - to'ymayman,
        Bir umr sizni tomosha qilsam.
        
        Go'zallik sizda jam bo'lgan,
        Meinlar sizga mahliyo.
        Dunyo aylanar - siz aylana,
        Vaqt to'xtar - siz to'xtamaysiz.`
    },
    {
        id: 7,
        title: "Do'stlik",
        artist: "Mukhiddin Qosimov",
        genre: "Folk",
        lyrics: `Do'stlik - eng qimmatli xazina,
        Pullarga sotib bo'lmaydi.
        Bir marta do'st bo'lsang, umr bo'yi,
        Yaxshi va yomon kunlarda birga bo'l.
        
        Do'st - bu kim, do'st - bu qayerda,
        Do'st - bu yurakda saqlangan odam.
        Qiyin kunda qo'lin tutar,
        Xursand kunda birga kuladi.
        
        Do'stlar - bu oila qatorida,
        Ularsiz hayot泯空.
        Har kimga bir do'st kerak,
        Bir umrga, hech qachon unutilmas.`
    },
    {
        id: 8,
        title: "Vatan",
        artist: "Ulug'bek Rahmatullayev",
        genre: "Patriotik",
        lyrics: `Vatan - bu bizning muqaddas yurt,
        Qaysi yerni bo'lmasin,
        Vatan - bu onamning oyog'i ostidagi tuprok,
        Vatan - bu yurakdagi olov.
        
        O'zbekiston - bizning Vatanim,
        Tog'lari, dalalari, daryolari.
        Har bir tuprokda - ajdodlar qoni,
        Har bir yaproqda - ularning orzusi.
        
        Vatan uchun yashaymiz,
        Vatan uchun mehnat qilamiz.
        Vatan - bizning burchimiz,
        Vatan - bizning shonimiz!`
    },
    {
        id: 9,
        title: "Yangi Yil",
        artist: "Turon",
        genre: "Bayram",
        lyrics: `Yangi Yil kelyapti, yangi yil kelyapti,
        Shimoldan, janubdan, sharqdan, g'arbdan.
        Qor yog'adi, mo'jizalar bo'ladi,
        Bolalar kutadi, kattaalar kutadi.
        
        Yangi yil - yangi umidlar,
        Yangi yil - yangi orzular.
        Qadamlaringiz muvaffaqiyatli bo'lsin,
        Hayotingiz baxtli bo'lsin.
        
        Tabriklayman sizni, aziz do'stlar,
        Yangi yil bilan, samimiy quvonch bilan!
        Xudo bersin baxt va omad,
        Yangi yilda barcha orzular ro'yobga chiqsin!`
    },
    {
        id: 10,
        title: "Oshiqman",
        artist: "Rayhon",
        genre: "Pop",
        lyrics: `Oshiqman, oshiqman, sizga oshiqman,
        Yuragim siz uchun uradi.
        Kunduzi, kechasi sizni o'ylayman,
        Uxlolmay, sizni kutib yotaman.
        
        Siz mening osmonim, mening yulduzim,
        Siz mening umidim, orzim.
        Qaysi tomonga borsam ham,
        Sizsiz hayot mening zimjadan o'tadi.
        
        Oshiqman deb aytaman,
        Sevganimdan xijolat chekmasdan.
        Chunki sevgi - bu jonkuyarlik,
        Sevgi - bu butun umr bag'ishlash.`
    },
    {
        id: 11,
        title: "Baxt",
        artist: "Shoxruxbek Ergashev",
        genre: "Pop",
        lyrics: `Baxt - qayerda, baxt - qachon,
        Baxt - kimning yonida.
        Baxt - bu oddiy narsalarda,
        Baxt - bu bir stakan choyda.
        
        Baxt - bu oilada, baxt - bu bolada,
        Baxt - bu do'stda, baxt - bu sevishda.
        Baxt - bu kun chiqishi,
        Baxt - bu tush va baxt - bu kutishda.
        
        Baxt qidirib yurma, baxt - sizning yoningizda,
        Baxt - qo'lingizda, baxt - ko'zingizda.
        Hamma joyda baxt bor,
        Faqat uni ko'rishni bilish kerak.`
    },
    {
        id: 12,
        title: "Sog'indim",
        artist: "Mukhiddin Qosimov",
        genre: "Folk",
        lyrics: `Sog'indim, sog'indim sizni,
        Ko'zlarim sizni ko'rmay,
        Yuragim sizsiz urilmay.
        
        Har bir褥anga qaraganimda,
        Sizning chehingizni ko'raman.
        Har bir shamol esganda,
        Sizning ipingizni hidlayman.
        
        Sog'inch - eng og'riqli dard,
        Sog'inch - yurakning yarasi.
        Lekin sog'inch - bu sevgining dalili,
        Sog'inch - bu sizga bo'lgan mehr.`
    }
];

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const songGrid = document.getElementById('songGrid');
const resultsDiv = document.getElementById('results');
const lyricsContainer = document.getElementById('lyricsContainer');
const backBtn = document.getElementById('backBtn');
const songTitle = document.getElementById('songTitle');
const artistName = document.getElementById('artistName');
const lyricsContent = document.getElementById('lyricsContent');

function displaySongs(songs) {
    songGrid.innerHTML = '';
    
    if (songs.length === 0) {
        songGrid.innerHTML = '<div class="no-results">Hech narsa topilmadi</div>';
        return;
    }
    
    songs.forEach(song => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.innerHTML = `
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
            <span class="genre">${song.genre}</span>
        `;
        card.addEventListener('click', () => showLyrics(song));
        songGrid.appendChild(card);
    });
}

function showLyrics(song) {
    resultsDiv.style.display = 'none';
    lyricsContainer.style.display = 'block';
    
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    lyricsContent.textContent = song.lyrics;
}

function searchSongs() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (!query) {
        displaySongs(songsDB);
        return;
    }
    
    const filtered = songsDB.filter(song => 
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query) ||
        song.genre.toLowerCase().includes(query)
    );
    
    displaySongs(filtered);
}

searchBtn.addEventListener('click', searchSongs);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchSongs();
});

backBtn.addEventListener('click', () => {
    lyricsContainer.style.display = 'none';
    resultsDiv.style.display = 'block';
    searchInput.value = '';
    displaySongs(songsDB);
});

displaySongs(songsDB);
