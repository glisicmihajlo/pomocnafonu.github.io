import { startPlayer } from "/index_files/player.js";

const courseData = [
    {
        moduleTitle: "01. Iskazni račun",
        lessons: [
            { 
                id: "a1", 
                title: "Zadatak 1", 
                vdoId: "3bcbe23b430a4e0db90ecb19b5c37949"
            },
            { 
                id: "a2", 
                title: "Zadatak 2", 
                vdoId: "a951923d4d574940a9a944562192de3c"
            },
            { 
                id: "a3", 
                title: "Zadatak 3", 
                vdoId: "b5d6f3e4c09b41308e184ebb966f6d19"
            },
            { 
                id: "a4", 
                title: "Zadatak 4", 
                vdoId: "338f344a91964b05acad420edaa8be55"
            },
            { 
                id: "a5", 
                title: "Zadatak 5", 
                vdoId: "a480e26eb8294410aacea9caf0bc44d2"
            },
            { 
                id: "a6", 
                title: "Zadatak 6", 
                vdoId: "ad88faa86bb64c449a95fd1ed470fc75"
            },
            { 
                id: "a7", 
                title: "Zadatak 7", 
                vdoId: "97a11cc0d78d4c00b119a42471fde771"
            },
            { 
                id: "a8", 
                title: "Zadatak 8", 
                vdoId: "3a54f18f509d41ee980bc41fb8492826"
            },
            { 
                id: "a9", 
                title: "Zadatak 9", 
                vdoId: "322963d825dd42fcb703f54d0318e7c7"
            },
            { 
                id: "a10", 
                title: "Zadatak 10", 
                vdoId: "c4e23a5bce064873946f0f5646baf01a"
            },
            { 
                id: "a11", 
                title: "Zadatak 11", 
                vdoId: "2bc4d958200d4c9dbdca5c1c524ed3f8"
            },
            { 
                id: "a12", 
                title: "Zadatak 12", 
                vdoId: "eb5d01f873d74eafb032c44c74cdad5f"
            },
            { 
                id: "a13", 
                title: "Zadatak 13", 
                vdoId: "0058fe00e2ac48a3b9f972283dc9439e"
            },
            { 
                id: "a14", 
                title: "Zadatak 14", 
                vdoId: "cabb1d1ac31145f6bd5edf2acc8a93a7"
            },
            { 
                id: "a15", 
                title: "Zadatak 15", 
                vdoId: "e08599de6f9d47d6930ddaed944ea831"
            },
            { 
                id: "a16", 
                title: "Zadatak 16", 
                vdoId: "1c9e8de761514dcb982771315baf7c8a"
            },
            { 
                id: "a17", 
                title: "Zadatak 17", 
                vdoId: "f8756be320ca400cb3a1d702d314841f"
            },
            { 
                id: "a18", 
                title: "Zadatak 18", 
                vdoId: "ba874690e38b494189a95199963191ad"
            },
            { 
                id: "a19", 
                title: "Zadatak 19", 
                vdoId: "4794ee7a94e845129f302642c1904252"
            },
            { 
                id: "a20", 
                title: "Zadatak 20", 
                vdoId: "3e413dea0f524506ac2ad8fdc85a59ed"
            },
        ]
    },
    {
        moduleTitle: "02. Predikatski račun",
        lessons: [
            { 
                id: "b1", 
                title: "Zadatak 1", 
                vdoId: "daf10600013448f6baa1c5dfccbf8c7c"
            },
            { 
                id: "b2", 
                title: "Zadatak 2", 
                vdoId: "41566f4bb8324b67be217280eb8939d2"
            },
            { 
                id: "b3", 
                title: "Zadatak 3", 
                vdoId: "2591f7c396f3496c88bd05ae77db661a"
            },
            { 
                id: "b4", 
                title: "Zadatak 4", 
                vdoId: "f48bdaeba456439099351ecaf46681fc"
            },
            { 
                id: "b5", 
                title: "Zadatak 5", 
                vdoId: "d2b1a39d82384154a756817fd86c9a8d"
            },
            { 
                id: "b6", 
                title: "Zadatak 6", 
                vdoId: "93524f090f3c4d25a6d1d240df1301b8"
            },
            { 
                id: "b7", 
                title: "Zadatak 7", 
                vdoId: "e9b11489ec9f49a69e227fa9dd1b9bc1"
            },
            { 
                id: "b8", 
                title: "Zadatak 8", 
                vdoId: "a0d3b9f04bc3461a876406801a6a80d8"
            },
            { 
                id: "b9", 
                title: "Zadatak 9", 
                vdoId: "e49bb59c0a4349d8abf9d3980b2b56cd"
            },
            { 
                id: "b10", 
                title: "Zadatak 10", 
                vdoId: "ba9be1e6defe4e309fe5a0612188e5fa"
            },
            { 
                id: "b11", 
                title: "Zadatak 11", 
                vdoId: "bdc6e847ab7e42fe83d8ca8d26cfc50e"
            },
            { 
                id: "b12", 
                title: "Zadatak 12", 
                vdoId: "16f5794053484d86aa561ce8dba4ee3c"
            },
            { 
                id: "b13", 
                title: "Zadatak 13", 
                vdoId: "c526282794544e4d8f14c776618480ae"
            },
            { 
                id: "b14", 
                title: "Zadatak 14", 
                vdoId: "7a5aba8f4b9a4df4b9c76bb271e18e44"
            },
            { 
                id: "b15", 
                title: "Zadatak 15", 
                vdoId: "7dd359733a7c4b1fa1c1a4dd57dc13fd"
            },
            { 
                id: "b16", 
                title: "Zadatak 16", 
                vdoId: "7a778efe5f20484d98d85f3c30656917"
            },
            { 
                id: "b17", 
                title: "Zadatak 17", 
                vdoId: "0ce4ea75f6864bb7bfe3ed22f6663ccc"
            },
            { 
                id: "b18", 
                title: "Zadatak 18", 
                vdoId: "0522d924ea3a42a499d445cc5c564635"
            },
            { 
                id: "b19", 
                title: "Zadatak 19", 
                vdoId: "523718f533d142de99629e481899ce68"
            },
            { 
                id: "b20", 
                title: "Zadatak 20", 
                vdoId: "38e3aca8f44241dd9b8c799fcb81a902"
            },
            { 
                id: "b21", 
                title: "Zadatak 21", 
                vdoId: "fd2f585b00c84140b5d08ab3279cef3a"
            },
            { 
                id: "b22", 
                title: "Zadatak 22", 
                vdoId: "b0216cb5d3e34b10b21ec1efeffba1dc"
            },
            { 
                id: "b23", 
                title: "Zadatak 23", 
                vdoId: "83b13ef366da49c094c426ebc48cbe91"
            },
            { 
                id: "b24", 
                title: "Zadatak 24", 
                vdoId: "b09cccbbee8b49f1ba484eebad29f934"
            },
        ]
    },
    {
        moduleTitle: "03. Relacije",
        lessons: [
            { 
                id: "c1", 
                title: "Zadatak 1", 
                vdoId: "984efc44c41d40f0a98130dbff144878"
            },
            { 
                id: "c2", 
                title: "Zadatak 2", 
                vdoId: "7ead31aede39450f8b16314e1635a42c"
            },
            { 
                id: "c3", 
                title: "Zadatak 3", 
                vdoId: "2efe37921a1b4676a2963a0bb651588e"
            },
            { 
                id: "c4", 
                title: "Zadatak 4", 
                vdoId: "520b990de4e24e51889a53a7f0c62fe7"
            },
            { 
                id: "c5", 
                title: "Zadatak 5", 
                vdoId: "156fd67039884194b2380595d8489b29"
            },
            { 
                id: "c6", 
                title: "Zadatak 6", 
                vdoId: "72d0c9bc66a84038940bceaf29fb9af5"
            },
            { 
                id: "c7", 
                title: "Zadatak 7", 
                vdoId: "5971690c6e364a53b2638bdbe6a8f65a"
            },
            { 
                id: "c8", 
                title: "Zadatak 8", 
                vdoId: "a905cdc5c94248d6b0a1a781fb10b836"
            },
            { 
                id: "c9", 
                title: "Zadatak 9", 
                vdoId: "b67d8f48824a4f11bf3727ecbf42088a"
            },
            { 
                id: "c10", 
                title: "Zadatak 10", 
                vdoId: "1a9c962b149a400aa96e2f0424f7d970"
            },
            { 
                id: "c11", 
                title: "Zadatak 11", 
                vdoId: "24e89f55d6384ea888bc340680299547"
            },
            { 
                id: "c12", 
                title: "Zadatak 12", 
                vdoId: "368a73580fd7435f8b20a8b166a230ec"
            },
            { 
                id: "c13", 
                title: "Zadatak 13", 
                vdoId: "1e9ad9b60040445197f214894134af0e"
            },
            { 
                id: "c14", 
                title: "Zadatak 14", 
                vdoId: "d5c7f373099e4f97946802a334e25a2f"
            },
            { 
                id: "c15", 
                title: "Zadatak 15", 
                vdoId: "399064502a264e51ac337fce51d28f55"
            },
            { 
                id: "c16", 
                title: "Zadatak 16", 
                vdoId: "0db818b5f5824a009af32a5d2dcd9f36"
            },
            { 
                id: "c17", 
                title: "Zadatak 17", 
                vdoId: "2dc56718f3a34b8da16d3d30638f7ad3"
            },
            { 
                id: "c18", 
                title: "Zadatak 18", 
                vdoId: "9d368f4feb2e449d85859302d80c17df"
            },
            { 
                id: "c19", 
                title: "Zadatak 19", 
                vdoId: "d965e385f07a494abcb8af7ffbf54a6c"
            },
            { 
                id: "c20", 
                title: "Zadatak 20", 
                vdoId: "6187b8a3d8c64a28a665237cbf17dfc5"
            },
            { 
                id: "c21", 
                title: "Zadatak 21", 
                vdoId: "0bd19a4fe7b148048ea86a5232246746"
            },
            { 
                id: "c22", 
                title: "Zadatak 22", 
                vdoId: "0d4270e54b4f44239e026f29b674a139"
            },
            { 
                id: "c23", 
                title: "Zadatak 23", 
                vdoId: "2f11cea5cebf4136b73ec1172d3de1c6"
            },
        ]
    },
    {
        moduleTitle: "04. Grafovi",
        lessons: [
            { 
                id: "d1", 
                title: "Zadatak 1", 
                vdoId: "c548fc034a8147939d6d4eb5af6b2a4e"
            },
            { 
                id: "d2", 
                title: "Zadatak 2", 
                vdoId: "a13b07c8c3fc403ba5d5463915368542"
            },
            { 
                id: "d3", 
                title: "Zadatak 3", 
                vdoId: "4f11f86518264ac2ac6605b85e9fc59c"
            },
            { 
                id: "d4", 
                title: "Zadatak 4", 
                vdoId: "af58093bb97747529e6bd3ac8901b0e2"
            },
            { 
                id: "d5", 
                title: "Zadatak 5", 
                vdoId: "c413a7cfdfff49b691f4553e2cbb4411"
            },
            { 
                id: "d6", 
                title: "Zadatak 6", 
                vdoId: "469822f4c7b74216bdc567cb23d4e551"
            },
            { 
                id: "d7", 
                title: "Zadatak 7", 
                vdoId: "1e7e6301a63a488dbb24c7e39977dbde"
            },
            { 
                id: "d8", 
                title: "Zadatak 8", 
                vdoId: "13ce69fb61304167b9a4ad2162d90ee8"
            },
            { 
                id: "d9", 
                title: "Zadatak 9", 
                vdoId: "839ec72479f34e60ad67ecd7bf1dcdb6"
            },
            { 
                id: "d10", 
                title: "Zadatak 10", 
                vdoId: "5e22b5d207c1494092fd946cb0119a57"
            },
            { 
                id: "d11", 
                title: "Zadatak 11", 
                vdoId: "d7334dfd8ed844e29dca90c28e646bb8"
            },
            { 
                id: "d12", 
                title: "Zadatak 12", 
                vdoId: "d31f744db76c48f99964a554d8574ca7"
            },
            { 
                id: "d13", 
                title: "Zadatak 13", 
                vdoId: "d0de4f13e94140e19df69713a900d739"
            },
            { 
                id: "d14", 
                title: "Zadatak 14", 
                vdoId: "43f1c59d7c334ecf8846bbea3924e25c"
            },
            { 
                id: "d15", 
                title: "Zadatak 15", 
                vdoId: "61f3604bdfbb4baaa564f7a6c504181c"
            },
            { 
                id: "d16", 
                title: "Zadatak 16", 
                vdoId: "336e542cd24e4c19a9a5adac1b8e1a7e"
            },
            { 
                id: "d17", 
                title: "Zadatak 17", 
                vdoId: "7985397265bb4bd9924f5235c7acacbc"
            },
        ]
    },
    {
        moduleTitle: "05. Automati",
        lessons: [
            { 
                id: "e1", 
                title: "Zadatak 1", 
                vdoId: "f814b3ee6c2e44a89cb789144daadd57"
            },
            { 
                id: "e2", 
                title: "Zadatak 2", 
                vdoId: "78555d8ead174fa3ae7131020002e13f"
            },
            { 
                id: "e3", 
                title: "Zadatak 3", 
                vdoId: "a3b557c26b444b14b9a9c1d6697c5dbf"
            },
            { 
                id: "e4", 
                title: "Zadatak 4", 
                vdoId: "acf0ed1d7c13452da421d690fff15cf9"
            },
            { 
                id: "e5", 
                title: "Zadatak 5", 
                vdoId: "ecedd2698408478185422fb4d299f3ba"
            },
            { 
                id: "e6", 
                title: "Zadatak 6", 
                vdoId: "3bd060406867471cb066e701c8b6eb35"
            },
            { 
                id: "e7", 
                title: "Zadatak 7", 
                vdoId: "fccd9bd8451a4be9b5e81ead63840458"
            },
            { 
                id: "e8", 
                title: "Zadatak 8", 
                vdoId: "3ed9caeaa25b4f4abbd3f4a792daa7dd"
            },
            { 
                id: "e9", 
                title: "Zadatak 9", 
                vdoId: "ae54e00cfdaa4decb34f237cd8b72832"
            },
            { 
                id: "e10", 
                title: "Zadatak 10", 
                vdoId: "0787be5ed9ff487f82c7fe6db49f13a2"
            },
            { 
                id: "e11", 
                title: "Zadatak 11", 
                vdoId: "7387e6f1ce2b416fa3b9686a4423dbea"
            },
            { 
                id: "e12", 
                title: "Zadatak 12", 
                vdoId: "972fefb83a5c494380bc48b9e5864234"
            },
            { 
                id: "e13", 
                title: "Zadatak 13", 
                vdoId: "5851305bd3e943488c23eb5d31037b66"
            },
            { 
                id: "e14", 
                title: "Zadatak 14", 
                vdoId: "ebc33d9a53a24184844f1595fbf2b97f"
            },
            { 
                id: "e15", 
                title: "Zadatak 15", 
                vdoId: "e0de26bc401749ffa0c1d6317cb23e69"
            },
            { 
                id: "e16", 
                title: "Zadatak 16", 
                vdoId: "5aca51cf4ed64d2a9744c83fb05473d4"
            },
            { 
                id: "e17", 
                title: "Zadatak 17", 
                vdoId: "7b7c91b010284f0aa0c4706b41263cee"
            },
        ]
    },
];

startPlayer({
    mode: "paid",
    courseId: "dms-usmeni",
    title: "DMS — usmeni",
    coursePage: "/dms/",
    modules: courseData
});
