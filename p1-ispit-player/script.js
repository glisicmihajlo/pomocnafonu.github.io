import { startPlayer } from "/index_files/player.js";

const courseData = [
    {
        moduleTitle: "01. Ponavljanje gradiva sa kolokvijuma",
        lessons: [
            { 
                id: "a1",
                title: "Stringovi: Uvod",
                vdoId: "8560d238b8154c038785b8ffe8fc26e7"
            },
            { 
                id: "a2",
                title: "Stringovi: IndexOf, Substring, Split",
                vdoId: "51cb2f5e745247afb468cf420d86fe71"
            },
            { 
                id: "a3",
                title: "Stringovi: Validacije",
                vdoId: "6def1865c7e848829f0a661b19325d1a"
            },
            { 
                id: "a4",
                title: "Datumi: Uvod",
                vdoId: "4e89b3376a1f4c3fa12ca44744d9346f"
            },
            { 
                id: "a5",
                title: "Datumi: Razlika između dva datuma",
                vdoId: "c86f8f20842e4c95ba5f8972cd0022ff"
            },
            { 
                id: "a6",
                title: "Datumi: Parsiranje i formatiranje",
                vdoId: "3b5262699852459fb71cb65a14c15e75"
            },
            { 
                id: "a7",
                title: "Datumi: Validacije",
                vdoId: "f63356780dcc4f3292e2975dff0e2fee"
            },
            { 
                id: "a8",
                title: "OOP: Kreiranje klase, objekta, paketa, toString",
                vdoId: "3edd5f5d2aa14e898ac5665835b991aa"
            },
            { 
                id: "a9",
                title: "OOP: Equals i ==",
                vdoId: "00fb2a75083a4a57aeec837ab909f3c9"
            },
            { 
                id: "a10",
                title: "OOP: Get i set metode",
                vdoId: "f9f2853f757b40f989789a0085dc96e0"
            },
            { 
                id: "a11",
                title: "OOP: Atribut datum",
                vdoId: "fec50a424e4948de9b42f07186323db7"
            },
            { 
                id: "a12",
                title: "OOP: Enum",
                vdoId: "e04d8a8c083a4ff08963a961e8cf573c"
            },
        ]
    },
    {
        moduleTitle: "02. Izuzeci, apstraktne klase i interfejsi",
        lessons: [
            { 
                id: "b1",
                title: "Izuzeci",
                vdoId: "6a8388b618754426aa19d5586a1acb3d"
            },
            { 
                id: "b2",
                title: "Apstraktne klase i interfejsi",
                vdoId: "54ba473faa324457b9e87ed5e5d94135"
            },
            { 
                id: "b3",
                title: "Primer zadatka",
                vdoId: "3ce66d45998b4b1a93cb1409b0e5c919"
            },
        ]
    },
    {
        moduleTitle: "03. Liste",
        lessons: [
            { 
                id: "c1",
                title: "Uvod u liste",
                vdoId: "faeb4850060041bcbd240c512f4f4e2f"
            },
            { 
                id: "c2",
                title: "Prolazak kroz listu",
                vdoId: "73e8774902094b8a926058feab39cc73"
            },
            { 
                id: "c3",
                title: "Zadaci i primeri iz listi",
                vdoId: "328a23d374384c9babe4f214b042ba6e"
            },
        ]
    },
    {
        moduleTitle: "04. Datoteke",
        lessons: [
            { 
                id: "d1",
                title: "Tekstualne datoteke",
                vdoId: "8896e9ff54dc49a6be8efebf554fb5d2"
            },
            { 
                id: "d2",
                title: "Binarne datoteke",
                vdoId: "3e84be08315143b1868663c7822def16"
            },
        ]
    },
    {
        moduleTitle: "05. Rok bez GUI - Majice",
        lessons: [
            { 
                id: "e1",
                title: "Enum Velicina i klasa Majica",
                vdoId: "7961986b46174c57b6783953313023b5"
            },
            { 
                id: "e2",
                title: "Klasa DecijaMajica",
                vdoId: "76733c5f44a246a6ae03412b9571d610"
            },
            { 
                id: "e3",
                title: "Klasa ProdavnicaMajica",
                vdoId: "7551c05c353c4ae293a08331a7951ef2"
            },
            { 
                id: "e4",
                title: "Klasa LanacProdavnica",
                vdoId: "3f12b73971394c0faec725e98e4238c1"
            },
            { 
                id: "e5",
                title: "Metoda dopuniRadnju",
                vdoId: "2fa406a7238c480fb3429f97f59477ef"
            },
        ]
    },
    {
        moduleTitle: "06. Rok bez GUI - Nameštaj",
        lessons: [
            { 
                id: "f1",
                title: "NamestajException i enum TipPresvlake",
                vdoId: "ba41c95389ea4000aee16a95f18ba593"
            },
            { 
                id: "f2",
                title: "Klasa KancelarijskiNamestaj",
                vdoId: "2ffebef17b97438899474ef6a75e5bc5"
            },
            { 
                id: "f3",
                title: "Klase Stolica i Sto",
                vdoId: "27356eb938224ed5a5d42a1afdfcc604"
            },
            { 
                id: "f4",
                title: "Klasa FabrikaNamestaja",
                vdoId: "b6fff69fd46344249c8a1a3322aafca6"
            },
        ]
    },
    {
        moduleTitle: "07. Rok bez GUI - Vrtić",
        lessons: [
            { 
                id: "g1",
                title: "Enum Pol i klasa Dete",
                vdoId: "bad920c031bf4497913206858b517b3a"
            },
            { 
                id: "g2",
                title: "Klasa GrupaVrtic",
                vdoId: "a4b9ec01eef14a348220b8a416e5bd58"
            },
            { 
                id: "g3",
                title: "Klasa Vrtic",
                vdoId: "6c78b0c9ac2745a6a049b4671833ffc4"
            },
            { 
                id: "g4",
                title: "Metoda napraviIzvestaj",
                vdoId: "88f120445819452499ca83cb7edc928b"
            },
            { 
                id: "g5",
                title: "Metoda dodajDete",
                vdoId: "7ab7b2bc97f44a9dafae3d020f35a6f1"
            },
        ]
    },
    {
        moduleTitle: "08. Rok bez GUI - Skijanje",
        lessons: [
            { 
                id: "h1",
                title: "Enum TipSkijanja i klasa SkiOprema",
                vdoId: "4837b86c8a5f424ab70090da263a6dc5"
            },
            { 
                id: "h2",
                title: "Klase Skije i Snoubord",
                vdoId: "20afcb9e85a44a79be76fdbb6c993d2c"
            },
            { 
                id: "h3",
                title: "Klasa SkiRadnja",
                vdoId: "894cb41adff844988812ccde544bd2da"
            },
            { 
                id: "h4",
                title: "Metoda izdajOpremu",
                vdoId: "d88bbbace08348cf905c6379995ba5c1"
            },
            { 
                id: "h5",
                title: "Metoda vratiOpremu",
                vdoId: "791d28c9ce004a8aa1e22adba4fdcdaf"
            },
        ]
    },
    {
        moduleTitle: "09. Rok bez GUI - Usisivači",
        lessons: [
            { 
                id: "i1",
                title: "Enum TipFiltera i klasa Usisivac",
                vdoId: "d29156e051164acc956da9a211de5a50"
            },
            { 
                id: "i2",
                title: "Interfejs RentiranjeUsisivaca i klasa RentaUsisivaca",
                vdoId: "e6a478d61d4046e0af94f48e54d939b1"
            },
            { 
                id: "i3",
                title: "Metoda izdaj",
                vdoId: "34a7f577e307423e9367218cf7456b37"
            },
            { 
                id: "i4",
                title: "Metoda vrati",
                vdoId: "27708ebd799c4c9e8ae90e57325c6444"
            },
        ]
    },
    {
        moduleTitle: "10. Rok bez GUI - Fudbaleri",
        lessons: [
            { 
                id: "j1",
                title: "Klasa FudbalskaEkipa",
                vdoId: "ed6a5864062c4a069392e5da195c17ff"
            },
            { 
                id: "j2",
                title: "Klasa FudbalksaUtakmica",
                vdoId: "efe330db4e914cddaaf6ab7d4e572776"
            },
            { 
                id: "j3",
                title: "Interfejs Turnir i klasa FudbalskiTurnir",
                vdoId: "ebc0a4103f1e4ba59d273974d50f28d9"
            },
            { 
                id: "j4",
                title: "Metoda zavrsiUtakmicu",
                vdoId: "89c24ca4ec6145d7bb56b8c7de7814b1"
            },
            { 
                id: "j5",
                title: "Metoda zakaziUtakmicu",
                vdoId: "c5550e9a838843f3b408de8e4a548e94"
            },
        ]
    },
    {
        moduleTitle: "11. Rok bez GUI - Računari",
        lessons: [
            { 
                id: "k1",
                title: "Enum TipRacunara i klasa Racunar",
                vdoId: "7f25c16b079d47a3a0962851659c9d95"
            },
            { 
                id: "k2",
                title: "Klasa RacunarskaSala",
                vdoId: "6bc1234a8ed44675aaa106f11e82c52c"
            },
            { 
                id: "k3",
                title: "Klasa RacunarskiCentar",
                vdoId: "7ae8a21e25d5401fb5dcd99363ef39fe"
            },
            { 
                id: "k4",
                title: "Metoda napraviIzvestaj",
                vdoId: "4675ea3aa5ba45bda57ad304b6b5b7ad"
            },
            { 
                id: "k5",
                title: "Metoda zameniNeispravneRacunare",
                vdoId: "22d593e578324a7c8bd52a07656d9a60"
            },
        ]
    },
    {
        moduleTitle: "12. Rok bez GUI - Plivači",
        lessons: [
            { 
                id: "l1",
                title: "Enum StilPlivanja i klasa OstvarenoVreme",
                vdoId: "0c73839db90f44418198957eecc484cc"
            },
            { 
                id: "l2",
                title: "Klasa Plivac",
                vdoId: "0ba89ab5e732452f8372e559342794d4"
            },
            { 
                id: "l3",
                title: "Klasa PlivackoTakmicenje",
                vdoId: "12ad147996f94196b58103e60b0238e2"
            },
            { 
                id: "l4",
                title: "Metoda odrediNajboljeVreme",
                vdoId: "d6e57cc32b3c47de9c501fca6bb4ece2"
            },
        ]
    },
    {
        moduleTitle: "13. Rok bez GUI - Račun za telefon",
        lessons: [
            { 
                id: "m1",
                title: "RacunException i klasa RacunZaTelefon",
                vdoId: "2bece25b7cc84c6b81301353fe037da5"
            },
            { 
                id: "m2",
                title: "Interfejs ObradaRacuna i klasa KorisnickiServis",
                vdoId: "41e26e33865646c5a773d3e0cbc33a54"
            },
            { 
                id: "m3",
                title: "Metoda izlistaj",
                vdoId: "7ed2ea6995144faeb0c13a6ac0b51d3b"
            },
            { 
                id: "m4",
                title: "Metoda nadjiDuplikate",
                vdoId: "acd39798370541eea67bb4338ea01766"
            },
        ]
    },
    {
        moduleTitle: "14. Rok bez GUI - Akva park",
        lessons: [
            { 
                id: "n1",
                title: "AtrakcijaException i klasa Atrakcija",
                vdoId: "8fcef527df8b4e5d9c208edc21bd11ac"
            },
            { 
                id: "n2",
                title: "Klase Bazen i Tobogan",
                vdoId: "94849304d288403bada0d6113ac6c875"
            },
            { 
                id: "n3",
                title: "AkvaParkInterfejs i klasa AkvaPark",
                vdoId: "9b882e76f1044655a09bc853b095587a"
            },
            { 
                id: "n4",
                title: "Metoda napraviIzvestaj",
                vdoId: "5f35a5850c444881971564576327be0f"
            },
            { 
                id: "n5",
                title: "Metoda ucitajAtrakciju",
                vdoId: "b9f9d40607cf4bcaa2fcf9b179b3c798"
            },
        ]
    },
    {
        moduleTitle: "15. GUI",
        lessons: [
            { 
                id: "o1",
                title: "Uvod",
                vdoId: "9f42fd0afa224a7ebe2fa0c767c5977e"
            },
            { 
                id: "o2",
                title: "Pokretanje GUI klase",
                vdoId: "0206f719b6864974ab626572ad104eec"
            },
            { 
                id: "o3",
                title: "Dugme unesi",
                vdoId: "5656a1fe5f054d9dbd38e12df40ae79d"
            },
            { 
                id: "o4",
                title: "Dugme pronadji",
                vdoId: "13c1e71b894947fcb1d983d5cf19b6af"
            },
        ]
    },
    {
        moduleTitle: "16. Rok sa GUI - Kosačice",
        lessons: [
            { 
                id: "p1",
                title: "Enum i klase",
                vdoId: "eb2a074a4cae498d88e715258b3348a9"
            },
            { 
                id: "p2",
                title: "KosaciceGUI",
                vdoId: "e53901043f594ef8b8b1176c75da14c9"
            },
            { 
                id: "p3",
                title: "Dugme pronadji",
                vdoId: "ed3eb6594b7748cb8338e43c923a1c46"
            },
            { 
                id: "p4",
                title: "Dugme unesi",
                vdoId: "4a845677176249048568104982bb231c"
            },
        ]
    },
    {
        moduleTitle: "17. Ispravka koda",
        lessons: [
            { 
                id: "u1",
                title: "Učitavanje brojeva",
                vdoId: "75e5cef04366488e9ad1d49ea6dab30f"
            },
            { 
                id: "u2",
                title: "Učitavanje brojeva 2",
                vdoId: "59099eb9b6724db99d0c10c4dca2d9a8"
            },
            { 
                id: "u3",
                title: "Fibonači",
                vdoId: "e307b6eefe34489c80da2688585015ba"
            },
            { 
                id: "u4",
                title: "Izbaci duplikate iz niza",
                vdoId: "b3906ff450804159b9e525a034ab13a0"
            },
        ]
    },
];

startPlayer({
    mode: "paid",
    courseId: "p1-ispit",
    title: "Programiranje 1 — ispit",
    coursePage: "/p1/",
    modules: courseData
});
