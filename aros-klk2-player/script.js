import { startPlayer } from "/index_files/player.js";

const courseData = [
    {
        moduleTitle: "01. Algoritmi",
        lessons: [
            { 
                id: "a1",
                title: "BestFit, FirstFit i WorstFit",
                vdoId: "528e629c643e4718a0a1c80972c4140c"
            },
            { 
                id: "a2",
                title: "FIFO - 3 okvira",
                vdoId: "d4a747577e674a718f165aaa535592a3"
            },
            { 
                id: "a3",
                title: "FIFO - 4 okvira",
                vdoId: "667c5a400a1f4235917ca65105c71251"
            },
            { 
                id: "a4",
                title: "LRU - 3 okvira",
                vdoId: "2ca7d932008f49238fe040d21c0caa99"
            },
            { 
                id: "a5",
                title: "LRU - 4 okvira",
                vdoId: "44e488ea6da349e0a1d0ae53c04961d5"
            },
            { 
                id: "a6",
                title: "OPT - 3 okvira",
                vdoId: "deb7f24c021342eb9a2ca0debce65009"
            },
            { 
                id: "a7",
                title: "OPT - 4 okvira",
                vdoId: "4fe8c00248b64bb4a7c819ba4ed231c5"
            },
            { 
                id: "a8",
                title: "C-LOOK - zadatak 1",
                vdoId: "7ce938d1b5b847608968df8f45f5902b"
            },
            { 
                id: "a9",
                title: "C-LOOK - zadatak 2",
                vdoId: "fc7a3c9c37ff4879867dd3ee42da81f8"
            },
        ]
    },
    {
        moduleTitle: "02. Gantovi dijagrami",
        lessons: [
            { 
                id: "b1",
                title: "FCFS",
                vdoId: "57d357d99bb24189acc98a00274e7c45"
            },
            { 
                id: "b2",
                title: "MIN i MAX vreme čekanja",
                vdoId: "e122ad1236f84f5097fe6c001a8ec8d7"
            },
            { 
                id: "b3",
                title: "SJF",
                vdoId: "ff59625b210c417dbeb0804e9d6ef68e"
            },
            { 
                id: "b4",
                title: "SRTF",
                vdoId: "bb924dad239e4eca9056f2ed223fc822"
            },
            { 
                id: "b5",
                title: "RR",
                vdoId: "1205c85ab96c4d54862c15e3edef7acb"
            },
            { 
                id: "b6",
                title: "HPF",
                vdoId: "f69b19d0b9a64d7a968819b6a9e825d4"
            },
            { 
                id: "b7",
                title: "Poređenje procesa",
                vdoId: "fd5269e193954ec5a26d00373142c993"
            },
            { 
                id: "b8",
                title: "FIFO",
                vdoId: "e444cdefb3894811aee28b8426879eda"
            },
            { 
                id: "b9",
                title: "SSTF",
                vdoId: "b3d8feb6a30349ef8b5b958c9b43c0bf"
            },
            { 
                id: "b10",
                title: "MAX i MIN vreme izvršenja",
                vdoId: "1a179366f3024deca15c993b92f63ec1"
            },
            { 
                id: "b11",
                title: "FCFS, SJF, NP i RR",
                vdoId: "36ea16d256a241d494a57f952f306538"
            },
            { 
                id: "b12",
                title: "MIN prosečno vreme",
                vdoId: "fc432cc47ce64f84bb98573c4e796879"
            },
        ]
    },
    {
        moduleTitle: "03. Adrese",
        lessons: [
            { 
                id: "c1",
                title: "Broj stranica",
                vdoId: "5dd63cee757f4a4194e982dfc717ff58"
            },
            { 
                id: "c2",
                title: "Preslikavanje virtualne u fizičke adrese",
                vdoId: "50e3a216f38649459a45b750a1a9f706"
            },
            { 
                id: "c3",
                title: "Slogovi",
                vdoId: "59a4976e19154c41aa8795519b9d6a8c"
            },
            { 
                id: "c4",
                title: "Veličina stranice",
                vdoId: "561486208b4e490bab9de817f192d680"
            },
            { 
                id: "c5",
                title: "Veličina invertovane stranice",
                vdoId: "d7a73fd0e1084f818a158671d2de3b51"
            },
            { 
                id: "c6",
                title: "Logička adresa",
                vdoId: "c7137e0ccd5c46b98c192c4a456f7f7b"
            },
            { 
                id: "c7",
                title: "Offset i broj vrsta - zadatak 1",
                vdoId: "196acf96e736417e8be9513b1acbbeed"
            },
            { 
                id: "c8",
                title: "Offset i broj vrsta - zadatak 2",
                vdoId: "f6a25d0542184d1cb6402ef68c63ee57"
            },
            { 
                id: "c9",
                title: "Broj stranice - zadatak 1",
                vdoId: "68250eedb9c742458a7ef5c0b90d24b9"
            },
            { 
                id: "c10",
                title: "Broj stranice - zadatak 1",
                vdoId: "6fd5e007646642479af62456a78f8240"
            },
        ]
    },
    {
        moduleTitle: "04. Deadlock",
        lessons: [
            { 
                id: "d1",
                title: "Graf - uvod",
                vdoId: "c71c9e536cb74a11a75f3e8de5e9526b"
            },
            { 
                id: "d2",
                title: "Graf - zadatak 1",
                vdoId: "46aa33158cd14b82bcb07a467657f338"
            },
            { 
                id: "d3",
                title: "Graf - zadatak 2",
                vdoId: "b49767863f7e407dac5d3afad9ff318d"
            },
            { 
                id: "d4",
                title: "Slogovi",
                vdoId: "371affe81b004c3a98f9f0c1ceb8c733"
            },
            { 
                id: "d5",
                title: "Graf - sistem bez zastoja",
                vdoId: "feb186ad43304465ad40423fa27650ee"
            },
            { 
                id: "d6",
                title: "Skiciranje grafa",
                vdoId: "7a73cd01736643849960171c19b5f99d"
            },
            { 
                id: "d7",
                title: "Bankarev algoritam - zadatak 1",
                vdoId: "16271d0d3ede4c6e86b03f003ba276e5"
            },
            { 
                id: "d8",
                title: "Bankarev algoritam - zadatak 2",
                vdoId: "63da70828aa34c5ea74287482ec78da5"
            },
            { 
                id: "d9",
                title: "Bankarev algoritam - zadatak 3",
                vdoId: "5cf8e69c51784fc79e2a6d1a6ac33138"
            },
            { 
                id: "d10",
                title: "Semafori",
                vdoId: "f9cc3e56bd7b4309ad283c65823ee04f"
            },
        ]
    },
    {
        moduleTitle: "05. Programski jezik C",
        lessons: [
            { 
                id: "e1",
                title: "Fork() - zadatak 1",
                vdoId: "6df8b314470e4997981ac8fba91ccdfd"
            },
            { 
                id: "e2",
                title: "Fork() - zadatak 2",
                vdoId: "270b69dbe54546f0951f43eee263325f"
            },
            { 
                id: "e3",
                title: "Execl - hello",
                vdoId: "dfdb0c6433d045e6ba2ae1a740fa13c6"
            },
            { 
                id: "e4",
                title: "Thread 1 i Thread 2",
                vdoId: "7fb6b6aba2204e768bae7a258228425e"
            },
        ]
    },
];

startPlayer({
    mode: "paid",
    courseId: "aros-klk2",
    title: "AROS — 2. kolokvijum",
    coursePage: "/aros/",
    modules: courseData
});
