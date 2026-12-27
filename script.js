// Configuración general
const CFG = {
    wa: "593982391743",
    tel: "0982391743",
    redes: [
        ["Facebook", "https://facebook.com/"],
        ["Instagram", "https://instagram.com/"],
        ["TikTok", "https://tiktok.com/"]
    ],
    banks: [
        {
            id: "l",
            n: "Banco de Loja",
            c: "Ahorros 0000000000",
            d: "1100000000",
            t: "Nombre del titular"
        },
        {
            id: "p",
            n: "Banco Pichincha",
            c: "Ahorros 0000000000",
            d: "1100000000",
            t: "Nombre del titular"
        },
        {
            id: "m",
            n: "Coopmego",
            c: "Ahorros 0000000000",
            d: "1100000000",
            t: "Nombre del titular"
        }
    ]
};
// Catálogo de productos
const M = {
    pas: [
        {
            id: "01",
            img: "Pastelería/vainilla_mini.jpeg",
            n: "Mini torta",
            p: "3 porciones",
            $: 4,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "02",
            img: "Pastelería/corazon_pequeño.jpeg",
            n: "Corazón pequeño",
            p: "4 porciones",
            $: 4,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "03",
            img: "Pastelería/corazon_mediano.jpeg",
            n: "Corazón mediano",
            p: "10-12 porciones",
            $: 10,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "04",
            img: "Pastelería/corazon_grande.jpeg",
            n: "Corazón grande",
            p: "12-16 porciones",
            $: 12,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "05",
            img: "Pastelería/vainilla_pequeña.jpeg",
            n: "Torta pequeña",
            p: "6-8 porciones",
            $: 7,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "06",
            img: "Pastelería/vainilla_mediana.jpeg",
            n: "Torta mediana",
            p: "10-12 porciones",
            $: 10,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "07",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta grande",
            p: "12-16 porciones",
            $: 12,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "08",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta extragrande",
            p: "35 porciones",
            $: 20,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "09",
            img: "Pastelería/rectangular_vainilla.jpeg",
            n: "Torta rectangular",
            p: "24 porciones",
            $: 18,
            grupo: "Tortas de vainilla",
            descripcionGrupo: "Delicioso bizcocho de vainilla con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "10",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta pequeña",
            p: "6-8 porciones",
            $: 7,
            grupo: "Tortas mixtas",
            descripcionGrupo: "Contiene bizcocho de vainilla y chocolate con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "11",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta mediana",
            p: "10-12 porciones",
            $: 10,
            grupo: "Tortas mixtas",
            descripcionGrupo: "Contiene bizcocho de vainilla y chocolate con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "12",
            img: "Pastelería/mixta_grande.jpeg",
            n: "Torta grande",
            p: "12-16 porciones",
            $: 12,
            grupo: "Tortas mixtas",
            descripcionGrupo: "Contiene bizcocho de vainilla y chocolate con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "13",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta extragrande",
            p: "35 porciones",
            $: 30,
            grupo: "Tortas mixtas",
            descripcionGrupo: "Contiene bizcocho de vainilla y chocolate con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "14",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta rectangular",
            p: "25 porciones",
            $: 25,
            grupo: "Tortas mixtas",
            descripcionGrupo: "Contiene bizcocho de vainilla y chocolate con relleno de crema de mora y crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "15",
            img: "Pastelería/selva_pequeña.jpeg",
            n: "Torta pequeña",
            p: "6-8 porciones",
            $: 10,
            grupo: "Tortas Selva Negra",
            descripcionGrupo: "Delicioso bizcocho de chocolate con doble relleno de cereza y crema pastelera."
        },
        {
            id: "16",
            img: "Pastelería/selva_mediana.jpeg",
            n: "Torta mediana",
            p: "10-12 porciones",
            $: 14,
            grupo: "Tortas Selva Negra",
            descripcionGrupo: "Delicioso bizcocho de chocolate con doble relleno de cereza y crema pastelera."
        },
        {
            id: "17",
            img: "Pastelería/selva_grande.jpeg",
            n: "Torta grande",
            p: "12-16 porciones",
            $: 17,
            grupo: "Tortas Selva Negra",
            descripcionGrupo: "Delicioso bizcocho de chocolate con doble relleno de cereza y crema pastelera."
        },
        {
            id: "18",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta rectangular",
            p: "25 porciones",
            $: 30,
            grupo: "Tortas Selva Negra",
            descripcionGrupo: "Delicioso bizcocho de chocolate con doble relleno de cereza y crema pastelera."
        },
        {
            id: "19",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta pequeña",
            p: "6-8 porciones",
            $: 12,
            grupo: "Tortas de tres leches",
            descripcionGrupo: "Bizcocho de vainilla bien húmedo en tres leches."
        },
        {
            id: "20",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta mediana",
            p: "10-12 porciones",
            $: 14,
            grupo: "Tortas de tres leches",
            descripcionGrupo: "Bizcocho de vainilla bien húmedo en tres leches."
        },
        {
            id: "21",
            img: "Pastelería/tres_leches_grande.jpeg",
            n: "Torta grande",
            p: "12-16 porciones",
            $: 16,
            grupo: "Tortas de tres leches",
            descripcionGrupo: "Bizcocho de vainilla bien húmedo en tres leches."
        },
        {
            id: "22",
            img: "Pastelería/brazo_pequeño.jpeg",
            n: "Brazo pequeño",
            p: "4 porciones",
            $: 8,
            grupo: "Brazo gitano",
            descripcionGrupo: "Bizcocho sabor a vainilla con relleno de crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "23",
            img: "Pastelería/brazo_grande.jpeg",
            n: "Brazo grande",
            p: "8-10 porciones",
            $: 14,
            grupo: "Brazo gitano",
            descripcionGrupo: "Bizcocho sabor a vainilla con relleno de crema de manjar con trocitos de nuez y durazno."
        },
        {
            id: "24",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta pequeña",
            p: "6-8 porciones",
            $: 12,
            grupo: "Mojado de chocolate",
            descripcionGrupo: "Bizcocho de chocolate bien húmedo con doble relleno de manjar arequipe."
        },
        {
            id: "25",
            img: "Pastelería/mojado_chocolate_mediano.jpeg",
            n: "Torta mediana",
            p: "10-12 porciones",
            $: 14,
            grupo: "Mojado de chocolate",
            descripcionGrupo: "Bizcocho de chocolate bien húmedo con doble relleno de manjar arequipe."
        },
        {
            id: "26",
            img: "Pastelería/mojado_chocolate_grande.jpeg",
            n: "Torta grande",
            p: "12-16 porciones",
            $: 16,
            grupo: "Mojado de chocolate",
            descripcionGrupo: "Bizcocho de chocolate bien húmedo con doble relleno de manjar arequipe."
        },
        {
            id: "27",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta pequeña",
            p: "6-8 porciones",
            $: 12,
            grupo: "Torta de crema de maracuya",
            descripcionGrupo: "Bizcocho de vainilla y chocolate con doble relleno de trocitos de gelatina y durazno."
        },
        {
            id: "28",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta mediana",
            p: "10-12 porciones",
            $: 14,
            grupo: "Torta de crema de maracuya",
            descripcionGrupo: "Bizcocho de vainilla y chocolate con doble relleno de trocitos de gelatina y durazno."
        },
        {
            id: "29",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta grande",
            p: "12-16 porciones",
            $: 16,
            grupo: "Torta de crema de maracuya",
            descripcionGrupo: "Bizcocho de vainilla y chocolate con doble relleno de trocitos de gelatina y durazno."
        },
        {
            id: "30",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse mediano de Maracuyá",
            p: "10-12 porciones",
            $: 14,
            grupo: "Torta helada",
            descripcionGrupo: "Delicioso bizcocho de chocolate con relleno de crema a elegir entre maracuyá, fresa o una combinación de ambos sabores."
        },
        {
            id: "31",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse mediano de Fresa",
            p: "10-12 porciones",
            $: 14,
            grupo: "Torta helada",
            descripcionGrupo: "Delicioso bizcocho de chocolate con relleno de crema a elegir entre maracuyá, fresa o una combinación de ambos sabores."
        },
        {
            id: "32",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse mediano mixto",
            p: "10-12 porciones",
            $: 14,
            grupo: "Torta helada",
            descripcionGrupo: "Delicioso bizcocho de chocolate con relleno de crema a elegir entre maracuyá, fresa o una combinación de ambos sabores."
        },
        {
            id: "33",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse grande de Maracuyá",
            p: "12-16 porciones",
            $: 16,
            grupo: "Torta helada",
            descripcionGrupo: "Delicioso bizcocho de chocolate con relleno de crema a elegir entre maracuyá, fresa o una combinación de ambos sabores."
        },
        {
            id: "34",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse grande de Fresa",
            p: "12-16 porciones",
            $: 16,
            grupo: "Torta helada",
            descripcionGrupo: "Delicioso bizcocho de chocolate con relleno de crema a elegir entre maracuyá, fresa o una combinación de ambos sabores."
        },
        {
            id: "35",
            img: "Pastelería/mousse_mixto.jpeg",
            n: "Mousse grande mixto",
            p: "12-16 porciones",
            $: 16,
            grupo: "Torta helada",
            descripcionGrupo: "Delicioso bizcocho de chocolate con relleno de crema a elegir entre maracuyá, fresa o una combinación de ambos sabores."
        },
        {
            id: "36",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse mediano de Oreo",
            p: "10-12 porciones",
            $: 14,
            grupo: "Nuevos sabores",
            descripcionGrupo: "Bizcocho de chocolate con relleno de crema a elegir entre oreo, chocolate, mora o menta con chocolate."
        },
        {
            id: "37",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse grande de Oreo",
            p: "12-16 porciones",
            $: 16,
            grupo: "Nuevos sabores",
            descripcionGrupo: "Bizcocho de chocolate con relleno de crema a elegir entre oreo, chocolate, mora o menta con chocolate."
        },
        {
            id: "38",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse mediano de Chocolate",
            p: "10-12 porciones",
            $: 14,
            grupo: "Nuevos sabores",
            descripcionGrupo: "Bizcocho de chocolate con relleno de crema a elegir entre oreo, chocolate, mora o menta con chocolate."
        },
        {
            id: "39",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse grande de Chocolate",
            p: "12-16 porciones",
            $: 16,
            grupo: "Nuevos sabores",
            descripcionGrupo: "Bizcocho de chocolate con relleno de crema a elegir entre oreo, chocolate, mora o menta con chocolate."
        },
        {
            id: "40",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse mediano de Mora",
            p: "10-12 porciones",
            $: 14,
            grupo: "Nuevos sabores",
            descripcionGrupo: "Bizcocho de chocolate con relleno de crema a elegir entre oreo, chocolate, mora o menta con chocolate."
        },
        {
            id: "41",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse grande de Mora",
            p: "12-16 porciones",
            $: 16,
            grupo: "Nuevos sabores",
            descripcionGrupo: "Bizcocho de chocolate con relleno de crema a elegir entre oreo, chocolate, mora o menta con chocolate."
        },
        {
            id: "42",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta mediana de Menta con chocolate",
            p: "10-12 porciones",
            $: 14,
            grupo: "Nuevos sabores",
            descripcionGrupo: "Bizcocho de chocolate con relleno de crema a elegir entre oreo, chocolate, mora o menta con chocolate."
        },
        {
            id: "43",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Torta grande de Menta con chocolate",
            p: "12-16 porciones",
            $: 16,
            grupo: "Nuevos sabores",
            descripcionGrupo: "Bizcocho de chocolate con relleno de crema a elegir entre oreo, chocolate, mora o menta con chocolate."
        },
        {
            id: "44",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Queso de leche",
            p: "0 porciones",
            $: 0,
            grupo: "Nuevos postres",
            descripcionGrupo: "Flan casero de leche con coco, súper suave y saludable."
        },
    ],     
    pan: [
        {
            id: "01",
            img: "Imagenes/paspa.jpg",
            n: "Paspa",
            d: "",
            $: 0.20
        },
        {
            id: "02",
            img: "Imagenes/tornillo.jpg",
            n: "Tornillo",
            d: "",
            $: 0.20
        },
        {
            id: "03",
            img: "Imagenes/pina.jpg",
            n: "Piña",
            d: "",
            $: 0.20
        },
        {
            id: "04",
            img: "Imagenes/guayaba.jpg",
            n: "Guayaba",
            d: "",
            $: 0.20
        },
        {
            id: "05",
            img: "Imagenes/empanada_mixta.jpg",
            n: "Empanada Mixta",
            d: "",
            $: 0.20
        },
        {
            id: "06",
            img: "Imagenes/pan_de_casa.jpg",
            n: "Pan de Casa",
            d: "",
            $: 0.20
        },
        {
            id: "07",
            img: "Imagenes/pan_de_casa_con_queso.jpg",
            n: "Pan de Casa con Queso",
            d: "",
            $: 0.20
        },
        {
            id: "08",
            img: "Imagenes/especial.jpg",
            n: "Especial",
            d: "Pan de sal",
            $: 0.20
        },
        {
            id: "09",
            img: "Imagenes/especial_grande.jpg",
            n: "Especial Grande",
            d: "",
            $: 0.30
        },
        {
            id: "10",
            img: "Imagenes/empanada_de_queso.jpg",
            n: "Empanada de Queso",
            d: "",
            $: 0.20
        },
        {
            id: "11",
            img: "Imagenes/empanada_de_manjar.jpg",
            n: "Empanada de Manjar",
            d: "",
            $: 0.20
        },
        {
            id: "12",
            img: "Imagenes/empanada_de_maiz.jpg",
            n: "Empanada de Maíz",
            d: "",
            $: 0.20
        },
        {
            id: "13",
            img: "Imagenes/cacho.jpg",
            n: "Cacho",
            d: "",
            $: 0.20
        },
        {
            id: "14",
            img: "Imagenes/enrollado.jpg",
            n: "Enrollado",
            d: "",
            $: 0.20
        },
        {
            id: "15",
            img: "Imagenes/croissant.jpg",
            n: "Croissant",
            d: "",
            $: 0.30
        },
        {
            id: "16",
            img: "Imagenes/dulce.jpg",
            n: "Dulce",
            d: "",
            $: 0.20
        },
        {
            id: "17",
            img: "Imagenes/chocolate.jpg",
            n: "Chocolate",
            d: "",
            $: 0.20
        },
        {
            id: "18",
            img: "Imagenes/caracol.jpg",
            n: "Caracol",
            d: "",
            $: 0.20
        },
        {
            id: "19",
            img: "Imagenes/bollo.jpg",
            n: "Bollo",
            d: "",
            $: 0.20
        },
        {
            id: "20",
            img: "Imagenes/bollo_con_queso.jpg",
            n: "Bollo con Queso",
            d: "",
            $: 0.25
        },
        {
            id: "21",
            img: "Imagenes/bollo_mixto.jpg",
            n: "Bollo Mixto",
            d: "",
            $: 0.25
        },
        {
            id: "22",
            img: "Imagenes/yema.jpg",
            n: "Yema",
            d: "",
            $: 0.20
        },
        {
            id: "23",
            img: "Imagenes/leche.jpg",
            n: "Leche",
            d: "",
            $: 0.20
        },
        {
            id: "24",
            img: "Imagenes/roscas.jpg",
            n: "Roscas",
            d: "",
            $: 0.20
        },
        {
            id: "25",
            img: "Imagenes/integral.jpg",
            n: "Integral",
            d: "",
            $: 0.20
        },
        {
            id: "26",
            img: "Imagenes/integral_con_queso.jpg",
            n: "Integral con Queso",
            d: "",
            $: 0.25
        },
        {
            id: "27",
            img: "Imagenes/palanqueta_integral.jpg",
            n: "Palanqueta Integral",
            d: "",
            $: 0.30
        },
        {
            id: "28",
            img: "Imagenes/donas.jpg",
            n: "Donas",
            d: "",
            $: 0.30
        },
        {
            id: "29",
            img: "Imagenes/donuts.jpg",
            n: "Donuts",
            d: "",
            $: 0.30
        },
        {
            id: "30",
            img: "Imagenes/berlin.jpg",
            n: "Berlin",
            d: "",
            $: 0.30
        },
        {
            id: "31",
            img: "Imagenes/bagueth_grande.jpg",
            n: "Bagueth Grande",
            d: "",
            $: 0.50
        },
        {
            id: "32",
            img: "Imagenes/nata.jpg",
            n: "Nata",
            d: "",
            $: 0.20
        },
        {
            id: "33",
            img: "Imagenes/cebolla.jpg",
            n: "Cebolla",
            d: "",
            $: 0.20
        },
        {
            id: "34",
            img: "Imagenes/danes.jpg",
            n: "Danes",
            d: "",
            $: 0.30
        },
        {
            id: "35",
            img: "Imagenes/yuca.jpg",
            n: "Yuca",
            d: "",
            $: 0.20
        },
        {
            id: "36",
            img: "Imagenes/bonuelos.jpg",
            n: "Boñuelos",
            d: "",
            $: 0.20
        },
        {
            id: "37",
            img: "Imagenes/naranja.jpg",
            n: "Naranja",
            d: "",
            $: 0.20
        },
        {
            id: "38",
            img: "Imagenes/durazno.jpg",
            n: "Durazno",
            d: "",
            $: 0.20
        },
        {
            id: "39",
            img: "Imagenes/oreo.jpg",
            n: "Oreo",
            d: "",
            $: 0.30
        },
        {
            id: "40",
            img: "Imagenes/canas.jpg",
            n: "Cañas",
            d: "",
            $: 0.20
        },
    ],
    caf: [
        {
            id: "01",
            img: "Imagenes/mote_pillo.jpg",
            n: "Mote pillo (Medio)",
            d: "",
            $: 2.00,
            grupo: "Platos típicos"
        },
        {
            id: "02",
            img: "Imagenes/mote_pillo.jpg",
            n: "Mote pillo (Entero)",
            d: "",
            $: 3.50,
            grupo: "Platos típicos"
        },
        {
            id: "03",
            img: "Imagenes/mote_sucio.jpg",
            n: "Mote sucio (Medio)",
            d: "",
            $: 2.00,
            grupo: "Platos típicos"
        },
        {
            id: "04",
            img: "Imagenes/mote_sucio.jpg",
            n: "Mote sucio (Entero)",
            d: "",
            $: 3.50,
            grupo: "Platos típicos"
        },
        {
            id: "05",
            img: "Imagenes/tigrillo.jpg",
            n: "Tigrillo (Medio)",
            d: "",
            $: 3.00,
            grupo: "Platos típicos"
        },
        {
            id: "06",
            img: "Imagenes/tigrillo.jpg",
            n: "Tigrillo (Entero)",
            d: "",
            $: 4.00,
            grupo: "Platos típicos"
        },
        {
            id: "07",
            img: "Imagenes/toston_normal.jpg",
            n: "Tostón normal (Medio)",
            d: "",
            $: 2.50,
            grupo: "Platos típicos"
        },
        {
            id: "08",
            img: "Imagenes/toston_normal.jpg",
            n: "Tostón normal (Entero)",
            d: "",
            $: 3.50,
            grupo: "Platos típicos"
        },
        {
            id: "09",
            img: "Imagenes/toston_especial.jpg",
            n: "Tostón especial (Medio)",
            d: "",
            $: 3.00,
            grupo: "Platos típicos"
        },
        {
            id: "10",
            img: "Imagenes/toston_especial.jpg",
            n: "Tostón especial (Entero)",
            d: "",
            $: 4.00,
            grupo: "Platos típicos"
        },
        {
            id: "11",
            img: "Imagenes/bolon_verde.jpg",
            n: "Bolón de verde + huevo",
            d: "",
            $: 1.75,
            grupo: "Bolones"
        },
        {
            id: "12",
            img: "Imagenes/bolon_maduro.jpg",
            n: "Bolón de maduro + huevo",
            d: "",
            $: 2.00,
            grupo: "Bolones"
        },
        {
            id: "13",
            img: "Imagenes/empanada_verde.jpg",
            n: "Empanada de verde",
            d: "",
            $: 1.50,
            grupo: "Bolones"
        },
        {
            id: "14",
            img: "Imagenes/rollos_papa.jpg",
            n: "Rollos de papa + huevo",
            d: "",
            $: 2.00,
            grupo: "Bolones"
        },
        {
            id: "15",
            img: "Imagenes/desayuno_continental.jpg",
            n: "Desayuno continental",
            d: "Porción de huevos, leche o café, jugo y tostada de queso o jamón.",
            $: 4.00,
            grupo: "Desayunos"
        },
        {
            id: "16",
            img: "Imagenes/porcion_huevos.jpg",
            n: "Porción de huevos",
            d: "Duros, tibios o revueltos.",
            $: 1.00,
            grupo: "Desayunos"
        },
        {
            id: "17",
            img: "Imagenes/sanduche_pollo.jpg",
            n: "Sánduche de pollo",
            d: "",
            $: 1.75,
            grupo: "Desayunos"
        },
        {
            id: "18",
            img: "Imagenes/prensado_queso.jpg",
            n: "Prensado de queso",
            d: "",
            $: 1.25,
            grupo: "Desayunos"
        },
        {
            id: "19",
            img: "Imagenes/prensado_jamon.jpg",
            n: "Prensado de jamón",
            d: "",
            $: 1.25,
            grupo: "Desayunos"
        },
        {
            id: "20",
            img: "Imagenes/prensado_mixto.jpg",
            n: "Prensado mixto",
            d: "",
            $: 1.50,
            grupo: "Desayunos"
        },
        {
            id: "21",
            img: "Imagenes/empanada_viento.jpg",
            n: "Empanadas de viento",
            d: "",
            $: 0.40,
            grupo: "Desayunos"
        },
        {
            id: "22",
            img: "Imagenes/humitas.jpg",
            n: "Humitas",
            d: "",
            $: 1.25,
            grupo: "Envueltos"
        },
        {
            id: "23",
            img: "Imagenes/tamal_pollo.jpg",
            n: "Tamales de pollo",
            d: "",
            $: 1.00,
            grupo: "Envueltos"
        },
        {
            id: "24",
            img: "Imagenes/tamal_chancho.jpg",
            n: "Tamales de chancho",
            d: "",
            $: 1.00,
            grupo: "Envueltos"
        },
        {
            id: "25",
            img: "Imagenes/quimbolito_vainilla.jpg",
            n: "Quimbolitos de vainilla",
            d: "",
            $: 1.00,
            grupo: "Envueltos"
        },
        {
            id: "26",
            img: "Imagenes/quimbolito_chocolate.jpg",
            n: "Quimbolitos de chocolate y vainilla",
            d: "",
            $: 1.00,
            grupo: "Envueltos"
        },
        {
            id: "27",
            img: "Imagenes/cafe_filtrado.jpg",
            n: "Café filtrado",
            d: "",
            $: 0.75,
            grupo: "Bebidas calientes"
        },
        {
            id: "28",
            img: "Imagenes/chocolate_casero.jpg",
            n: "Chocolate casero",
            d: "",
            $: 1.50,
            grupo: "Bebidas calientes"
        },
        {
            id: "29",
            img: "Imagenes/morocho.jpg",
            n: "Morocho",
            d: "",
            $: 1.00,
            grupo: "Bebidas calientes"
        },
        {
            id: "30",
            img: "Imagenes/taza_leche.jpg",
            n: "Taza de leche",
            d: "",
            $: 1.00,
            grupo: "Bebidas calientes"
        },
        {
            id: "31",
            img: "Imagenes/cafe_leche.jpg",
            n: "Café con leche",
            d: "",
            $: 1.00,
            grupo: "Bebidas calientes"
        },
        {
            id: "32",
            img: "Imagenes/leche_cocos.jpg",
            n: "Leche con cocos",
            d: "",
            $: 1.00,
            grupo: "Bebidas calientes"
        },
        {
            id: "33",
            img: "Imagenes/cafe_americano.jpg",
            n: "Café americano",
            d: "",
            $: 1.00,
            grupo: "Bebidas calientes"
        },
        {
            id: "34",
            img: "Imagenes/capuccino.jpg",
            n: "Capuccino",
            d: "",
            $: 1.50,
            grupo: "Bebidas calientes"
        },
        {
            id: "35",
            img: "Imagenes/mocaccino.jpg",
            n: "Mocaccino",
            d: "",
            $: 1.50,
            grupo: "Bebidas calientes"
        },
        {
            id: "36",
            img: "Imagenes/latte.jpg",
            n: "Latte",
            d: "",
            $: 1.50,
            grupo: "Bebidas calientes"
        },
        {
            id: "37",
            img: "Imagenes/cafe_express.jpg",
            n: "Café express",
            d: "",
            $: 1.00,
            grupo: "Bebidas calientes"
        },
        {
            id: "38",
            img: "Imagenes/batido_mora.jpg",
            n: "Batido de mora",
            d: "",
            $: 2.00,
            grupo: "Bebidas frías"
        },
        {
            id: "39",
            img: "Imagenes/batido_mango.jpg",
            n: "Batido de mango",
            d: "",
            $: 2.00,
            grupo: "Bebidas frías"
        },
        {
            id: "40",
            img: "Imagenes/batido_fresa.jpg",
            n: "Batido de fresa",
            d: "",
            $: 2.00,
            grupo: "Bebidas frías"
        },
        {
            id: "41",
            img: "Imagenes/batido_papaya.jpg",
            n: "Batido de papaya",
            d: "",
            $: 2.00,
            grupo: "Bebidas frías"
        },
        {
            id: "42",
            img: "Imagenes/batido_guanabana.jpg",
            n: "Batido de guanábana",
            d: "",
            $: 2.00,
            grupo: "Bebidas frías"
        },
        {
            id: "43",
            img: "Imagenes/batido_tomate_arbol.jpg",
            n: "Batido de tomate de árbol",
            d: "",
            $: 2.00,
            grupo: "Bebidas frías"
        },
        {
            id: "44",
            img: "Imagenes/limonada.jpg",
            n: "Limonada",
            d: "",
            $: 1.00,
            grupo: "Bebidas frías"
        },
        {
            id: "45",
            img: "Imagenes/jugo_mora.jpg",
            n: "Jugo de mora",
            d: "",
            $: 1.50,
            grupo: "Bebidas frías"
        },
        {
            id: "46",
            img: "Imagenes/jugo_mango.jpg",
            n: "Jugo de mango",
            d: "",
            $: 1.50,
            grupo: "Bebidas frías"
        },
        {
            id: "47",
            img: "Imagenes/jugo_fresa.jpg",
            n: "Jugo de fresa",
            d: "",
            $: 1.50,
            grupo: "Bebidas frías"
        },
        {
            id: "48",
            img: "Imagenes/jugo_papaya.jpg",
            n: "Jugo de papaya",
            d: "",
            $: 1.50,
            grupo: "Bebidas frías"
        },
        {
            id: "49",
            img: "Imagenes/jugo_guanabana.jpg",
            n: "Jugo de guanábana",
            d: "",
            $: 1.50,
            grupo: "Bebidas frías"
        },
        {
            id: "50",
            img: "Imagenes/jugo_tomate_arbol.jpg",
            n: "Jugo de tomate de árbol",
            d: "",
            $: 1.50,
            grupo: "Bebidas frías"
        },
        {
            id: "51",
            img: "Imagenes/selva_negra.jpg",
            n: "Selva negra",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        },
        {
            id: "52",
            img: "Imagenes/mojado_chocolate.jpg",
            n: "Mojado de chocolate",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        },
        {
            id: "53",
            img: "Imagenes/brazo_gitano.jpg",
            n: "Brazo gitano",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        },
        {
            id: "54",
            img: "Imagenes/tres_leches.jpg",
            n: "Tres leches",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        },
        {
            id: "55",
            img: "Imagenes/mousse_maracuya.jpg",
            n: "Mousse de maracuyá",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        },
        {
            id: "56",
            img: "Imagenes/mousse_oreo.jpg",
            n: "Mousse de Oreo",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        },
        {
            id: "57",
            img: "Imagenes/mousse_fresa.jpg",
            n: "Mousse de fresa",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        },
        {
            id: "58",
            img: "Imagenes/mousse_limon.jpg",
            n: "Mousse de limón",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        },
        {
            id: "59",
            img: "Imagenes/mousse_chocolate.jpg",
            n: "Mousse de chocolate",
            d: "",
            $: 1.50,
            grupo: "Porciones de Postres"
        }
    ],      
};
// Categorías
const T = {
    pas: "Pastelería",
    pan: "Panadería",
    caf: "Cafetería"
};
// Información de sucursales
const S = [
    {
        n: "Matriz",
        img: "Imagenes/matriz.jpg",
        a: "Imbabura entre Av. Universitaria y 18 de Noviembre.",
        h: "Lunes a Domingo: 7:00 – 21:00",
        t: "+593 99 809 3136",
        mapa: "https://maps.app.goo.gl/oL3bgfFJCCeb2uqW9"
    },
    {
        n: "Sucursal 2",
        img: "Imagenes/sucursal1.jpg",
        a: "Azuay y Ramón Pinto Esquina",
        h: "Lunes a Domingo: 7:00 – 21:00",
        t: "+593 99 809 3136",
        mapa: "https://maps.app.goo.gl/LkuQ4nKgAeDaWJM96"
    },
    {
        n: "Sucursal 3",
        img: "Imagenes/sucursal2.jpg",
        a: "18 de Noviembre y Celica",
        h: "Lunes a Domingo: 7:00 – 21:00",
        t: "+593 99 809 3136",
        mapa: "https://maps.app.goo.gl/S4g5bvRXHxN9esn37"
    }
];
// Variables y funciones generales
const $ = s => document.querySelector(s);
const m = n => "$" + n.toFixed(2);
let cart = [];
let tab = "pas";
// Mensajes emergentes
const say = t => {
    const o = $("#toast");
    o.textContent = t;
    o.classList.add("on");
    clearTimeout(say.t);
    say.t = setTimeout(
        () => o.classList.remove("on"),
        2200
    );
};
// Pestañas de categorías
$(".tabs").innerHTML = Object.keys(T)
    .map(k =>
        `<button role="tab" data-k="${k}" aria-selected="${k == tab}">
            ${T[k]}
        </button>`
    )
    .join("");
$(".tabs").onclick = e => {
    const k = e.target.dataset.k;
    if (!k) return;
    tab = k;
    document.querySelectorAll(".tabs button")
        .forEach(b =>
            b.setAttribute("aria-selected", b.dataset.k == k)
        );
    draw();
};
// Mostrar productos
function draw() {
    let grupoAnterior = "";
    $("#grid").innerHTML = M[tab].map((p, i) => {
        let encabezado = "";
        // Mostrar título y descripción al comenzar un grupo
        if (p.grupo && p.grupo != grupoAnterior) {
            if (tab == "pas") {
                encabezado = `
                    <div class="grupo-pasteleria">
                        <h2>${p.grupo}</h2>
                        <p>${p.descripcionGrupo}</p>
                    </div>
                `;
            } else if (tab == "caf") {
                encabezado = `
                    <div class="grupo-pasteleria">
                        <h2>${p.grupo}</h2>
                    </div>
                `;
            }
            grupoAnterior = p.grupo;
        }
        const im = p.img
            ? `<img src="${p.img}" alt="${p.n}" loading="lazy">`
            : `<span aria-hidden="true">${p.e}</span>`;
        let x = `
            ${encabezado}
            <article class="card" style="animation-delay:${i * .08}s">
                <div class="ph">
                    ${im}
                </div>
                <div class="bd">
                    <h3>${p.n}</h3>
        `;
        if (tab == "pas" && p.grupo) {
            x += `<p><b>Porciones:</b> ${p.p}</p>`;
        } else {
            x += `<p>${p.d || ""}</p>`;

            if (tab == "pas") {
                x += `
                    <p><b>Relleno:</b> ${p.r}</p>
                    <p><b>Sabor:</b> ${p.s}</p>
                    <p><b>Porciones:</b> ${p.p}</p>
                `;
            }
        }
        return x + `
                    <div class="ft">
                        <strong id="p${i}">
                            ${m(p.$)}
                        </strong>
                        <button
                            class="btn"
                            onclick="add(${i})"
                            aria-label="Agregar ${p.n} al carrito"
                        >
                            Agregar
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}
// Actualizar precio de tortas
const pr = i => {
    $("#p" + i).textContent =
        m(M.pas[i].p[$("#q" + i).value][1]);
};
// Agregar productos al carrito
function add(i) {
    const p = M[tab][i];
    let d = "";
    let c = p.$;
    if (tab == "pas") {
    d = p.grupo ? p.p : p.s + " · " + p.p;
    }
    const k = p.id + d;
    const f = cart.find(x => x.k == k);
    if (f) {
        f.q++;
    } else {
        cart.push({
            k,
            n: p.n,
            d,
            c,
            q: 1
        });
    }
    upd(1);
    say(p.n + " agregado al carrito");
}
// Modificar cantidades del carrito
function chg(i, v) {
    cart[i].q += v;
    if (cart[i].q < 1) {
        cart.splice(i, 1);
    }
    upd();
}
// Cambiar directamente la cantidad desde el teclado
function setQty(i, value) {
    const cantidad = parseInt(value, 10);
    if (!Number.isInteger(cantidad) || cantidad < 1) {
        upd();
        return;
    }
    cart[i].q = cantidad;
    upd();
}
// Calcular total
const tot = () =>
    cart.reduce((a, x) => a + x.c * x.q, 0);
// Actualizar información del carrito
function upd(b) {
    $("#cn").textContent =
        cart.reduce((a, x) => a + x.q, 0);
    if (b) {
        const c = $("#cb");
        c.classList.remove("bump");
        void c.offsetWidth;
        c.classList.add("bump");
    }
    $("#li").innerHTML = cart.length
        ? cart.map((x, i) => `
            <div class="it">
                <strong>${x.n}</strong>
                <div class="q">
                    <button
                        onclick="chg(${i},-1)"
                        aria-label="Quitar uno de ${x.n}"
                    >
                        −
                    </button>
                    <input
                    type="number"
                    min="1"
                    step="1"
                    value="${x.q}"
                    inputmode="numeric"
                    aria-label="Cantidad de ${x.n}"
                    onchange="setQty(${i}, this.value)"
                    >
                    <button
                        onclick="chg(${i},1)"
                        aria-label="Agregar uno de ${x.n}"
                    >
                        +
                    </button>
                </div>
                <small>
                    ${x.d ? x.d + " · " : ""}
                    ${m(x.c * x.q)}
                </small>
            </div>
        `).join("")
        : "<p>Tu carrito está vacío. Elige algo delicioso del menú 🥐</p>";
    $("#tt").textContent = m(tot());
    $("#go").disabled = !cart.length;
}
// Abrir y cerrar carrito
function box(o) {
    $("#cart").classList.toggle("on", o);
    $("#ov").classList.toggle("on", o);

    $("#cart").inert = false;

    if (o) {
        show(1);
        $("#cx").focus();
    } else {
        $("#cb").focus();
    }
}
// Cambiar entre pantallas del carrito
function show(n) {
    $("#cart-list-screen").hidden = n != 1;
    $("#checkout-screen").hidden = n != 2;
}
// Eventos del carrito
$("#cb").onclick = () => box(1);
$("#cx").onclick = $("#ov").onclick = () => box(0);
document.onkeydown = e => {
    if (e.key === "Escape") {
        box(0);
    }
};
// Volver al carrito desde el formulario
$("#bk").onclick = () => {
    show(1);
};
// Fecha mínima del pedido
$("#dt").min = new Date().toLocaleDateString("en-CA");
// Mostrar bancos disponibles
$("#bk2").innerHTML = CFG.banks.map(b => `
    <label class="po">
        <input
            type="radio"
            name="pay"
            value="${b.id}"
            required
        >
        ${b.n}
    </label>
`).join("");
// Mostrar datos bancarios
$("#bk2").onchange = e => {
    const b = CFG.banks.find(
        x => x.id == e.target.value
    );
    $("#pd").innerHTML = `
        <div class="pd">
            <strong>${b.n}</strong>
            <div class="qr">
                ${b.qr
                    ? `<img src="${b.qr}" alt="Código QR de ${b.n}">`
                    : "Aquí va tu QR"
                }
            </div>
            <span>${b.c}</span>
            <span>Cédula: ${b.d}</span>
            <span>${b.t}</span>
            <small>
                Total a transferir:
                <b>${m(tot())}</b>
            </small>
        </div>
    `;
};
// Procesar pedido y enviar a WhatsApp
$("#checkout-screen").onsubmit = e => {
    e.preventDefault();
    const f = e.target;
    const v = n => f.elements[n].value;
    const b = CFG.banks.find(
        x => x.id == v("pay")
    );
    const g = `Hola Tuttideli, quiero hacer este pedido:
` + cart.map(x =>
        `• ${x.q} x ${x.n}${x.d ? " (" + x.d + ")" : ""}: ${m(x.c * x.q)}`
    ).join("\n") + `
Total: ${m(tot())}
A nombre de: ${v("name")}
Para el día: ${v("date")} a las ${v("time")}
Pago: transferencia (${b.n})
Detalles: ${v("note") || "Ninguno"}
Te enviaré el comprobante de la transferencia por este chat.`;
    const a = document.createElement("a");
    a.href =
        "https://wa.me/" + CFG.wa + "?text=" + encodeURIComponent(g);
    a.target = "_blank";
    a.rel = "noopener";
    a.click();
};
// Mostrar sucursales
$("#suc").innerHTML = S.map(s => {
    return `
        <article class="card">
            <div class="ph">
                <img
                    src="${s.img}"
                    alt="Foto del local ${s.n}"
                >
            </div>
            <div class="bd">
                <h3>${s.n}</h3>
                <ul>
                    <li>📍 ${s.a}</li>
                    <li>🕒 ${s.h}</li>
                    <li>
                        📞
                        <a${s.t}">${s.t}</a>
                    </li>
                </ul>
                <a
                    class="map"
                    href="${s.mapa}"
                    target="_blank"
                    rel="noopener"
                >
                    🗺️ Ver en Google Maps
                </a>
            </div>
        </article>
    `;
}).join("");
// Pasar del carrito al formulario
$("#go").onclick = () => {
    show(2);
    $("#checkout-screen").scrollTop = 0;
};
// Iniciar la página
draw();
upd();