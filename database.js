const PRODUCT_DB = [
    {
        maquina: "Panadería",
        items: [
            { id: "pan", n: "Pan", t: 5, img: "7/77/Bread.png" },
            { id: "p_maiz", n: "Pan de maíz", t: 45, img: "3/3d/Corn_Bread.png" },
            { id: "galleta", n: "Galleta", t: 60, img: "d/d1/Cookie.png" },
            { id: "m_fram", n: "Muffin de frambuesa", t: 45, img: "2/23/Raspberry_Muffin.png" },
            { id: "m_mora", n: "Muffin de mora", t: 45, img: "e/e0/Blackberry_Muffin.png" },
            { id: "pizza", n: "Pizza", t: 15, img: "4/4e/Pizza.png" },
            { id: "p_pic", n: "Pizza picante", t: 15, img: "f/f8/Spicy_Pizza.png" },
            { id: "p_pata", n: "Pan de patata", t: 45, img: "e/ef/Potato_Bread.png" },
            { id: "p_rell", n: "Pan relleno", t: 60, img: "5/51/Stuffed_Bread.png" }
        ]
    },
    {
        maquina: "Lácteos",
        items: [
            { id: "nata", n: "Nata", t: 20, img: "f/f2/Cream.png" },
            { id: "mant", n: "Mantequilla", t: 30, img: "1/1e/Butter.png" },
            { id: "queso", n: "Queso", t: 60, img: "d/df/Cheese.png" },
            { id: "q_cabra", n: "Queso de cabra", t: 120, img: "3/3b/Goat_Cheese.png" }
        ]
    },
    {
        maquina: "Azucarera",
        items: [
            { id: "az_mor", n: "Azúcar moreno", t: 20, img: "d/d0/Brown_Sugar.png" },
            { id: "az_bla", n: "Azúcar blanca", t: 40, img: "3/30/White_Sugar.png" },
            { id: "almibar", n: "Almíbar", t: 90, img: "d/d3/Syrup.png" }
        ]
    },
    {
        maquina: "Parrilla",
        items: [
            { id: "panc_hue", n: "Panceta con huevos", t: 60, img: "1/14/Bacon_and_Eggs.png" },
            { id: "hamb", n: "Hamburguesa", t: 120, img: "b/be/Hamburger.png" },
            { id: "pat_as", n: "Patata asada", t: 35, img: "d/df/Baked_Potato.png" },
            { id: "pes_as", n: "Pescado asado", t: 30, img: "5/52/Fish_and_Chips.png" },
            { id: "tom_as", n: "Tomate asado", t: 90, img: "a/a2/Roasted_Tomatoes.png" },
            { id: "hamb_pes", n: "Hamburguesa de pescado", t: 90, img: "7/70/Fish_Burger.png" },
            { id: "lang_as", n: "Cola de langosta asada", t: 60, img: "e/e5/Grilled_Lobster.png" },
            { id: "pin_tom", n: "Pincho de tomate", t: 60, img: "4/4b/Tomato_Skewer.png" }
        ]
    },
    {
        maquina: "Hornos de tartas",
        items: [
            { id: "t_zan", n: "Tarta de zanahoria", t: 90, img: "2/23/Carrot_Pie.png" },
            { id: "t_cal", n: "Tarta de calabaza", t: 120, img: "5/5e/Pumpkin_Pie.png" },
            { id: "t_panc", n: "Tarta de panceta", t: 180, img: "6/60/Bacon_Pie.png" },
            { id: "t_pes", n: "Tarta de pescado", t: 120, img: "1/13/Fish_Pie.png" },
            { id: "t_feta", n: "Tarta de queso feta", t: 90, img: "2/24/Feta_Pie.png" },
            { id: "t_man", n: "Tarta de manzana", t: 150, img: "a/a2/Apple_Pie.png" },
            { id: "t_pas", n: "Tarta de pastor", t: 100, img: "e/ef/Shepherd%27s_Pie.png" }
        ]
    },
    {
        maquina: "Tejedora",
        items: [
            { id: "suet_az", n: "Suéter azul", t: 60, img: "3/36/Blue_Sweater.png" },
            { id: "gorro", n: "Gorro de lana", t: 60, img: "9/93/Wooly_Hat.png" },
            { id: "buf_az", n: "Bufanda azul", t: 120, img: "a/a5/Blue_Scarf.png" },
            { id: "camisa", n: "Camisa de algodón", t: 45, img: "8/87/Cotton_Shirt.png" },
            { id: "suet_rojo", n: "Suéter rojo", t: 120, img: "2/21/Red_Sweater.png" },
            { id: "pantalones", n: "Pantalones de algodón", t: 90, img: "9/93/Cotton_Trousers.png" },
            { id: "manta", n: "Manta", t: 180, img: "3/32/Blanket.png" }
        ]
    },
    {
        maquina: "Exprimidora",
        items: [
            { id: "z_zan", n: "Zumo de zanahoria", t: 30, img: "7/70/Carrot_Juice.png" },
            { id: "z_man", n: "Zumo de manzana", t: 120, img: "f/f6/Apple_Juice.png" },
            { id: "z_nar", n: "Zumo de naranja", t: 120, img: "d/d0/Orange_Juice.png" },
            { id: "z_bay", n: "Zumo de bayas", t: 180, img: "4/4b/Berry_Juice.png" },
            { id: "z_cer", n: "Zumo de cereza", t: 150, img: "6/6d/Cherry_Juice.png" }
        ]
    },
    {
        maquina: "Heladería",
        items: [
            { id: "h_vai", n: "Helado de vainilla", t: 120, img: "d/d1/Vanilla_Ice_Cream.png" },
            { id: "h_fre", n: "Helado de fresa", t: 120, img: "3/36/Strawberry_Ice_Cream.png" },
            { id: "h_cho", n: "Helado de chocolate", t: 150, img: "e/e0/Chocolate_Ice_Cream.png" },
            { id: "sor_man", n: "Sorbete de manzana", t: 150, img: "a/a2/Apple_Sorbet.png" }
        ]
    },
    {
        maquina: "Mermeladería",
        items: [
            { id: "mer_man", n: "Mermelada de manzana", t: 360, img: "5/5e/Apple_Jam.png" },
            { id: "mer_fra", n: "Mermelada de frambuesa", t: 420, img: "5/52/Raspberry_Jam.png" },
            { id: "mer_mora", n: "Mermelada de mora", t: 480, img: "b/b2/Blackberry_Jam.png" },
            { id: "mer_fre", n: "Mermelada de fresa", t: 450, img: "6/64/Strawberry_Jam.png" },
            { id: "mer_cer", n: "Mermelada de cereza", t: 420, img: "9/9d/Cherry_Jam.png" }
        ]
    },
        {
        maquina: "Joyería",
        items: [
            { id: "brazalete", n: "Brazalete", t: 120, img: "7/7b/Bracelet.png" },
            { id: "collar", n: "Collar", t: 180, img: "0/0a/Necklace.png" },
            { id: "anillo", n: "Anillo de diamantes", t: 240, img: "a/a0/Diamond_Ring.png" },
            { id: "pend_hierro", n: "Pendientes de hierro", t: 90, img: "e/eb/Iron_Bracelet.png" }
        ]
    },
    {
        maquina: "Cafetería",
        items: [
            { id: "espresso", n: "Espresso", t: 5, img: "a/a5/Espresso.png" },
            { id: "caffe_latte", n: "Caffe Latte", t: 10, img: "c/ce/Caff%C3%A8_Latte.png" },
            { id: "caffe_mocha", n: "Caffe Mocha", t: 15, img: "5/53/Caff%C3%A8_Mocha.png" },
            { id: "chocolate_cal", n: "Chocolate caliente", t: 20, img: "d/d0/Hot_Chocolate.png" },
            { id: "frappuccino", n: "Frappuccino", t: 30, img: "3/31/Raspberry_Mocha.png" }
        ]
    },
    {
        maquina: "Sopera",
        items: [
            { id: "sopa_tom", n: "Sopa de tomate", t: 90, img: "5/51/Tomato_Soup.png" },
            { id: "sopa_cal", n: "Sopa de calabaza", t: 120, img: "5/5a/Pumpkin_Soup.png" },
            { id: "sopa_pes", n: "Sopa de pescado", t: 180, img: "4/49/Fish_Soup.png" },
            { id: "sopa_ceb", n: "Sopa de cebolla", t: 150, img: "5/50/Onion_Soup.png" },
            { id: "sopa_fideos", n: "Sopa de fideos", t: 120, img: "5/5b/Noodle_Soup.png" }
        ]
    },
    {
        maquina: "Sushi Bar",
        items: [
            { id: "sushi_roll", n: "Sushi roll", t: 60, img: "d/d4/Sushi_Roll.png" },
            { id: "sashimi", n: "Sashimi", t: 75, img: "7/72/Sashimi.png" },
            { id: "sushi_lang", n: "Sushi de langosta", t: 60, img: "9/9a/Lobster_Sushi.png" },
            { id: "sushi_huevo", n: "Sushi de huevo", t: 120, img: "2/21/Egg_Sushi.png" }
        ]
    },
    {
        maquina: "Ensaladería",
        items: [
            { id: "ens_feta", n: "Ensalada feta", t: 90, img: "2/29/Feta_Salad.png" },
            { id: "ens_mar", n: "Ensalada de marisco", t: 120, img: "7/72/Seafood_Salad.png" },
            { id: "ens_fres", n: "Ensalada de frutas", t: 150, img: "a/a3/Fruit_Salad.png" },
            { id: "ens_ver", n: "Ensalada veraniega", t: 180, img: "3/32/Summer_Salad.png" },
            { id: "ens_pasta", n: "Ensalada de pasta", t: 150, img: "1/10/Pasta_Salad.png" }
        ]
    },
    {
        maquina: "Sandwichería",
        items: [
            { id: "sand_veggie", n: "Sándwich vegetal", t: 30, img: "e/ef/Veggie_Sandwich.png" },
            { id: "sand_toc", n: "Sándwich de tocino", t: 45, img: "3/3e/Bacon_Toast.png" },
            { id: "sand_huevo", n: "Sándwich de huevo", t: 60, img: "b/b5/Egg_Sandwich.png" },
            { id: "sand_miel", n: "Sándwich de miel", t: 60, img: "c/c6/Honey_Toast.png" }
        ]
    },
    {
        maquina: "Puesto de batidos",
        items: [
            { id: "bat_bayas", n: "Batido de bayas", t: 45, img: "d/d5/Berry_Smoothie.png" },
            { id: "bat_verde", n: "Batido verde", t: 45, img: "9/93/Green_Smoothie.png" },
            { id: "bat_yogur", n: "Batido de yogur", t: 60, img: "5/51/Yogurt_Smoothie.png" }
        ]
    },
    {
        maquina: "Puesto de pasta",
        items: [
            { id: "fresca", n: "Pasta fresca", t: 15, img: "2/24/Fresh_Pasta.png" },
            { id: "lasana", n: "Lasaña", t: 105, img: "2/2a/Lasagna.png" },
            { id: "pasta_lang", n: "Pasta con langosta", t: 120, img: "4/45/Lobster_Pasta.png" },
            { id: "espagueti", n: "Espaguetis a la carbonara", t: 150, img: "c/cf/Spaghetti_Carbonara.png" }
        ]
    },
    {
        maquina: "Sombrerería",
        items: [
            { id: "cloche", n: "Cloche", t: 150, img: "b/b5/Cloche_Hat.png" },
            { id: "bombin", n: "Bombín", t: 210, img: "7/70/Bowler_Hat.png" },
            { id: "sombrero_sol", n: "Sombrero para el sol", t: 180, img: "9/9d/Sun_Hat.png" }
        ]
    },
        {
        maquina: "Extractor de flores",
        items: [
            { id: "ramo_rust", n: "Ramo rústico", t: 45, img: "7/70/Rustic_Bouquet.png" },
            { id: "ramo_bril", n: "Ramo brillante", t: 20, img: "a/a1/Bright_Bouquet.png" },
            { id: "ramo_sua", n: "Ramo suave", t: 180, img: "d/d4/Soft_Bouquet.png" },
            { id: "corona_car", n: "Corona de caramelos", t: 120, img: "2/21/Candy_Wreath.png" }
        ]
    },
    {
        maquina: "Puesto de perritos calientes",
        items: [
            { id: "perrito_cl", n: "Perrito caliente", t: 30, img: "d/d1/Hot_Dog.png" },
            { id: "perrito_to", n: "Perrito con tofu", t: 45, img: "f/f7/Tofu_Dog.png" },
            { id: "perrito_ma", n: "Perrito de maíz", t: 60, img: "a/a8/Corn_Dog.png" }
        ]
    },
    {
        maquina: "Puesto de tacos",
        items: [
            { id: "taco", n: "Taco", t: 45, img: "8/84/Taco.png" },
            { id: "quesadilla", n: "Quesadilla", t: 60, img: "a/a0/Quesadilla.png" },
            { id: "nachos", n: "Nachos", t: 90, img: "f/f1/Nachos.png" }
        ]
    },
    {
        maquina: "Taller de té",
        items: [
            { id: "te_verde", n: "Té verde", t: 30, img: "e/ec/Green_Tea.png" },
            { id: "te_con_leche", n: "Té con leche", t: 45, img: "a/a0/Milk_Tea.png" },
            { id: "te_miel", n: "Té con miel", t: 30, img: "5/51/Honey_Tea.png" },
            { id: "te_limon", n: "Té de limón", t: 20, img: "1/10/Lemon_Tea.png" },
            { id: "te_naranja", n: "Té de naranja", t: 30, img: "e/eb/Orange_Tea.png" }
        ]
    },
    {
        maquina: "Olla de fondue",
        items: [
            { id: "fondue_que", n: "Fondue de queso", t: 20, img: "a/a9/Cheese_Fondue.png" },
            { id: "fondue_cho", n: "Fondue de chocolate", t: 20, img: "6/63/Chocolate_Fondue.png" },
            { id: "fondue_toc", n: "Fondue de tocino", t: 20, img: "2/20/Bacon_Fondue.png" }
        ]
    },
    {
        maquina: "Freidora",
        items: [
            { id: "patatas_fr", n: "Patatas fritas", t: 20, img: "e/eb/French_Fries.png" },
            { id: "aros_ceb", n: "Aros de cebolla", t: 30, img: "a/a1/Onion_Rings.png" },
            { id: "pollo_fr", n: "Pollo frito", t: 120, img: "6/6e/Fried_Chicken.png" },
            { id: "barrita_pes", n: "Barritas de pescado", t: 45, img: "e/e0/Fish_Sticks.png" }
        ]
    },
    {
        maquina: "Puesto de donuts",
        items: [
            { id: "donut_gl", n: "Donut glaseado", t: 15, img: "c/c6/Plain_Donut.png" },
            { id: "donut_cho", n: "Donut de chocolate", t: 20, img: "5/52/Chocolate_Donut.png" },
            { id: "donut_rell", n: "Donut relleno", t: 25, img: "2/2c/Filled_Donut.png" },
            { id: "donut_toc", n: "Donut de tocino", t: 45, img: "d/d4/Bacon_Donut.png" }
        ]
    },
    {
        maquina: "Wafflería",
        items: [
            { id: "waffle_cl", n: "Waffle clásico", t: 30, img: "1/1c/Plain_Waffle.png" },
            { id: "waffle_bay", n: "Waffle de bayas", t: 45, img: "d/d1/Berry_Waffle.png" },
            { id: "waffle_cho", n: "Waffle de chocolate", t: 60, img: "a/a5/Chocolate_Waffle.png" }
        ]
    },
    {
        maquina: "Confitería",
        items: [
            { id: "caramelo", n: "Caramelo", t: 120, img: "5/5c/Toffee.png" },
            { id: "piruleta", n: "Piruleta", t: 360, img: "4/46/Lollipop.png" },
            { id: "gominola", n: "Gominola", t: 480, img: "5/5e/Jelly_Beans.png" },
            { id: "barrita_cho", n: "Barrita de chocolate", t: 600, img: "8/8d/Chocolate_Bar.png" }
        ]
    },
        {
        maquina: "Tejedora",
        items: [
            { id: "suet_az", n: "Suéter azul", t: 60, img: "3/36/Blue_Sweater.png" },
            { id: "gorro", n: "Gorro de lana", t: 60, img: "9/93/Wooly_Hat.png" },
            { id: "buf_az", n: "Bufanda azul", t: 120, img: "a/a5/Blue_Scarf.png" },
            { id: "camisa", n: "Camisa de algodón", t: 45, img: "8/87/Cotton_Shirt.png" },
            { id: "suet_rojo", n: "Suéter rojo", t: 120, img: "2/21/Red_Sweater.png" },
            { id: "pantalones", n: "Pantalones de algodón", t: 90, img: "9/93/Cotton_Trousers.png" },
            { id: "manta", n: "Manta", t: 180, img: "3/32/Blanket.png" }
        ]
    },
    {
        maquina: "Máquina de Pasta",
        items: [
            { id: "pasta_fresca", n: "Pasta fresca", t: 15, img: "2/24/Fresh_Pasta.png" },
            { id: "lasana", n: "Lasaña", t: 105, img: "2/2a/Lasagna.png" },
            { id: "pasta_lang", n: "Pasta con langosta", t: 120, img: "4/45/Lobster_Pasta.png" },
            { id: "espagueti", n: "Espaguetis", t: 150, img: "c/cf/Spaghetti_Carbonara.png" },
            { id: "fideos_arroz", n: "Fideos de arroz", t: 20, img: "2/2a/Rice_Noodles.png" },
            { id: "pasta_picante", n: "Pasta picante", t: 120, img: "d/d9/Spicy_Pasta.png" }
        ]
    },
    {
        maquina: "Puesto de Yogur",
        items: [
            { id: "yogur_nat", n: "Yogur natural", t: 60, img: "0/0a/Plain_Yogurt.png" },
            { id: "yogur_fresa", n: "Yogur de fresa", t: 45, img: "1/10/Strawberry_Yogurt.png" },
            { id: "yogur_tropical", n: "Yogur tropical", t: 60, img: "d/d0/Tropical_Yogurt.png" }
        ]
    },
    {
        maquina: "Prensa de Aceite",
        items: [
            { id: "aceite_oliva", n: "Aceite de oliva", t: 45, img: "c/c6/Olive_Oil.png" },
            { id: "aceite_mayo", n: "Mayonesa", t: 15, img: "1/19/Mayonnaise.png" },
            { id: "aceite_limon", n: "Aceite de limón", t: 30, img: "d/d1/Lemon_Oil.png" }
        ]
    }
    
];
