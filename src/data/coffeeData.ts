import { GalleryItem, LocationItem, MenuCategoryTeaser, MenuItem } from '../types';

export const ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEBrp1GhwXfa94nzln6hXKP-z9L_UFKW6VYLZumFrdWnzIU7i42ZtSbC7-DcpVCekocIF2bieCS-UB-iZGw_7snFQFAweHlOGNmVPyYW7k5MjW1JtjT3Z7b7DSMPHcN8GuoqitHw8CYpJnmvsB8W6ZRrImvH47MJta-WGgfc7IsR8KXDhO8TQ0BVccsZ3C8cyKM2ivyq-FomOx-lvYdfsC9s_CJmkEdpqomjNL589cZrlJUzEUAv4luCcIdteqXLpTt1zeQw9HWrQ',
  heroLatteMarble: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjO1g3E-tQ09FOswmjHe-puceL1KdeT2LsUCHRstY_OLNb11EsN4vEpQm8h3aNeFVV9NLxDu8POU3XF03QMs2sCIiog7FozHpavZxM9tgm6MOYOZiv1sTTDuRlhpbYVQyMHUrcZ1dgcayW1EzfEFuH9jt_20-dB9RBcmF3wRfQ7OJaYIYhEjBBzUI0nKOKYJvqT8HWTK4LSBRTZRYaptMtRFL-vkx5PUiYtNQmRjFMcPF94p-wsDcUGB9Qyma0QHjF7v7IwOGpjc8',
  heritageHeroBg: 'https://lh3.googleusercontent.com/aida/AP1WRLtuoVUNtdzyXolPYNyqXdrRcT5tbP-KR_Q-jDhpxzAkWsJKW4T3_BkIPBJrcxX09jJQ748o0isSiPjbIS3gLDPpKX1i8Jy3vI-gYVYJAc_EcFyvnYp6UF1XYEnhhAHMN6OWn7aYVmLJUY8DNMy6-WBblWZ7YhfCwUBTDiL4wBY2Cov24eLW-r3nd2BW8hyg2HWp2w2q2Gzh0raA7iv5mJyEyX49eEwOZ2tXGrIXA953725eRHtAwCuZlg',
  roasteryInterior: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzRZXu0QHiIHE3k-xtUZox4cYx6Mm9MgKsFV06F6p3PPLt6QqRIs6XSYkF-yVeN6mMRgy-3O1lo7cCMnVZ7sHXhB3wrwXB7PMVNI9TWo6UCm7vH7CZq8pyRcvscevKcYsq9eOMRjNZpInyJ_yWKyC8FwjfVEUD6qddtY6rcgj9rlewBd8zUrXG-2yPlE3fm-4wN_vQZmfciKv7Y9wXlyZ-zB8iItGvav4ERnPGBtNk3dh1fY8KsGL5sFNgNrOcD_JnZSF_A428YRI',
  baristaPourClose: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvuqQhddN_aY_47MRxp5MIIIjRldpBge38DhlfXZC4Jcd1w50q50TLHTtJDmagjReParP06S-PoSo3WfhIWwwbdynoPtt3wf5v7uG8dPGWhVECAEKN3Ks-uJbIsj_aInF1QWaoHbl7vHbA2RLk4TgXU7MWTJ5Ye8ixCy9Q0wabE7151GC2DqIx_gVUjelD3Ys31kZNKShOd0qXCaqv8zSl3Z-B3-gSU0BXGRyYAxyrzQmrWaG11gCnvQq2_Z0Z_mgcR7RB6Zon9KA',
  menuOverheadSlate: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKBr2YYJouiPUxyOOeBplWmM2EdHaayN6emuH4zcoxDAHM3-OUVwNR8PXGAt-GW1K3hdViSmUzHl7roo3712Z3fFzLr0NDCT0hGrOHRgO9RAb954oEefwjUGmAOM5vKvL6pteSOpQcJYG5dJzK1xEUTKK2QMv7cX3RrJ9haZQwOHJ6wNevSmYddUx7AgKe24wcolOSBFE5hW2_86QSUjrGhkG9BtE4knH-iyUew7l3Ic1cd8rrWlnkNiqznbXtI_6pkWrf9nmujKQ',
  wafflesNutella: 'https://lh3.googleusercontent.com/aida/AP1WRLvoT2R1iqKUaRcBL-LtK-k7YJb0Kvobxzr92I2pfv8cNYhI4DBnjxsda-_eTC1Fu7bv_LTaVu3IMEUL0mQcNYryy4BU8ErWxDXQjOthBb8OdGPrCO5TDNslxze7Wrb0TGJtn0dSBhCmta6nsVF_1yCV_UdrKjqdZGjBaPTjZNtj7WTU2KWMTRAi2g2LxmGS4R51tqipdA3qfpxrPdEN2bRjx7vTB9zRXdNLW5piXl7oIH-ofKiKh4IPoYY',
  icedCoffeeGlass: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDE0thggCyi1Ctsj4butHDGoB67p6Kl84vgZwUC6InKmQgqJI1ii18_YrKl7eFHjd0V5QFUUHZ3OoM8ljMAg8mhcXVi4yXGtuDw2fTBF1hwIVE8oY4RATP-RWPW7baQdQHIo9Mh04LUmVeOnkiQnMu7VTqx1I_jWPvgiWIlRhcZXr1bTb7fN34NtIKudivbJw1ilqh_TAD5JpEFs3pVo6ir9Rh3xLzBQIdjBTLvluBjWM5ec8QHFUvO56kZnCtR54U2Tqt0X2juTu4',
  breakfastAvocado: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDq2QqDfjsGj6yIfszV8lVpytkjk6_hYtgSANZK601SA111fbZ6uW0HG5brIKMZ2jcyUnJAktwW8vSmUGngFmN0-77Yip-rhxo0mNF6xlZ40VFIdC8P0NqZvA7XkozLqDIzHvHvp1hYIx4O1m8dA964QPC_FM07UXa9Bv2fXbAUFxX326ek9-Cr4EIvEqImtwuIlOFOP28KzWP9-t5tqVNkCD1gThH7d0q7NY8_guDf4Wq0Yi2f3AfdijdRb6QLdG38r-7BDrPda6s',
  sandwichesPanini: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaIsq5-3dtxfk6TXMj4W3Y5-AE7qOH9Z-ewPQTxAxvaZPkOPI0qfUHtIbTbgcWBm8wKc4blfkK3ZDoBgcQrW_Dg7gPCQxnwPsXl11CpxYIf_hMqAk4S71skqmSsPNhEsqskFEyGiXO_XUnpehnipG_BSj6x2I7EXuMiSJ-2q21mipQa32TyXm9rgXdrPlhsMV9wl616gqpG6E5tkTo_e134mb4GV5WOMcrSLWZzHljf3uoEAdo0oqVI-Z6CyhTvx_7MnuwJoZRlfc',
  dessertsTeaser: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcsOr3VOutWfiNE4wWBSMrYyFinsXE0oHo9Kruww5_YLylpBKEu7eHnG9DZOA5Za6xQu7lzUMBPYTuSvRoQi8uY2_gQTjTicOaz3LO5s46jJhpu1QA1w-CU5Dm0C1SE7LsyJerd1MOcUBoQ-tGylonQwTGWHYlhfEbpotmMai9OM9PxQkQt8QPpy25df8eqsgTJXk46TCFulEu9qCRVLNIbet5kuQMPa5D-dHsdWAYx_61vGyHfqOgShBnAY65jzCv715iJA-yudw',
  galleryCappuccino: 'https://lh3.googleusercontent.com/aida/AP1WRLtc7Fsd0fLMd4vRC7JBxKn36s7LXMGOXhcl1Nm_3SIs1B4cf5anwSK5QaB0oJKrqpqF3DEaqlr2Qxgde6bTXFJIF8Wm3dOgEvN1rzinTi58NXhn7sw69bVZWcj57lq14yC6wqR7vBH0TFgrdbRakXzwCyBnF0lr-iC9vSRCHTSNHfTK-IlT-pcjDfaIeqs0HaUArpmPVDFKKK81K7k5V8oM2REtCAQbUxV0yGOanL4QA3YBq4631daqTgk',
  morningRitualsBar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7bGm7CP2NcnW0mnzFxQqHq5dBtcWodGTwvIy1vlnI1VDf1HXjxFKfmbqop5wes1q67dlpdsLen4ErNKNcWs2XUWEttIkwSlMNIZYAyxCTs3UHgZz8tQ6EI-puoj_a62C1iCcv-sA4J0VKD9tYfOwjI3S66necdchCug4BFFST_wSigOhk4nGhhifyb8yISuH9CNIK6pklJxrMi8Oo3vTQblfWO3sTVJNOcNgiIgodjj3UYYoXbfYadAKAexWEyh80F0p8b0T_-Z4',
  vintageRoasterBeans: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtvizLJNqGXzSR2QUkiV3iTyVr7bQl4LaNS3BY6UaBFj5I_kV_2qb1lohq8VAEbIBhDKo94Smkhck8OeQ2Wipv4VXUnI6evLrItRw4qy2qUcXrHLuqQX0RaT5Cvg8KsOfphvrPDIhXwUoE3eY6EisNqOHlaL7cRU0wGZkdkfpVErIp-KDIE_45Y1GnlRU2ose3ypKm9VJEQBiexTEf9LJt3FyIm3h3MM6CwKx3XepOKWMBOJBlRgRBVfit6cTmvndkPFav7n_LjB4'
};

export const MENU_TEASERS: MenuCategoryTeaser[] = [
  {
    id: 'iced',
    title: 'Iced Coffee',
    image: ASSETS.icedCoffeeGlass,
    items: [
      { name: 'Vanilla Cold Brew', price: 'Rs 850' },
      { name: 'Caramel Macchiato', price: 'Rs 950' },
      { name: 'Spanish Latte', price: 'Rs 1100' }
    ]
  },
  {
    id: 'breakfast',
    title: 'Breakfast',
    image: ASSETS.breakfastAvocado,
    items: [
      { name: 'Avocado Smash', price: 'Rs 1450' },
      { name: 'Eggs Benedict', price: 'Rs 1600' },
      { name: 'Acai Bowl', price: 'Rs 1800' }
    ]
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    image: ASSETS.sandwichesPanini,
    items: [
      { name: 'Truffle Mushroom', price: 'Rs 1350' },
      { name: 'Smoked Turkey', price: 'Rs 1550' },
      { name: 'Caprese Panini', price: 'Rs 1200' }
    ]
  },
  {
    id: 'desserts',
    title: 'Desserts',
    image: ASSETS.dessertsTeaser,
    items: [
      { name: 'Berry Belgian Waffle', price: 'Rs 1400' },
      { name: 'Lotus Pancakes', price: 'Rs 1350' },
      { name: 'Classic Tiramisu', price: 'Rs 1150' }
    ]
  }
];

export const FULL_MENU_ITEMS: MenuItem[] = [
  // Specials
  {
    id: 'sp-1',
    name: 'Special Spanish Latte (Cold)',
    description: 'Iced latte with a Spanish sweet twist. Double ristretto shots with sweetened condensed milk.',
    priceFormatted: 'Rs: 1250',
    priceNum: 1250,
    category: 'specials',
    isSignature: true,
    image: ASSETS.menuOverheadSlate
  },
  {
    id: 'sp-2',
    name: 'Iced Cashew Coffee',
    description: 'Chilled specialty coffee crafted with a creamy roasted cashew sweet twist.',
    priceFormatted: 'Rs: 1150',
    priceNum: 1150,
    category: 'specials'
  },
  {
    id: 'sp-3',
    name: 'Raspberry Ice-Cream Shake',
    description: 'Raspberry fruit bliss blended into a rich, velvety creamy chill.',
    priceFormatted: 'Rs: 1199',
    priceNum: 1199,
    category: 'specials'
  },
  {
    id: 'sp-4',
    name: 'Blue Raspberry Rainbow Soda',
    description: 'Colorful sparkling soda infused with an invigorating blue raspberry zing.',
    priceFormatted: 'Rs: 1045',
    priceNum: 1045,
    category: 'specials'
  },
  {
    id: 'sp-5',
    name: 'Tiramisu Latte',
    description: 'Bold espresso harmonized with velvety, creamy Italian tiramisu flavor.',
    priceFormatted: 'Rs: 1350',
    priceNum: 1350,
    category: 'specials',
    isPopular: true
  },
  {
    id: 'sp-6',
    name: 'Espresso Evaporado (Over Iced)',
    description: 'Fresh espresso extraction poured over crystal ice with rich evaporated milk.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'specials'
  },
  {
    id: 'sp-7',
    name: 'Chocolate Cinnamon Shake',
    description: 'A sublime cool mix of Belgian chocolate harmonized with comforting cinnamon warmth.',
    priceFormatted: 'Rs: 1199',
    priceNum: 1199,
    category: 'specials'
  },
  {
    id: 'sp-8',
    name: 'Mint Chocolate Shake',
    description: 'Refreshing cool garden mint meets decadent, rich dark chocolate.',
    priceFormatted: 'Rs: 1199',
    priceNum: 1199,
    category: 'specials'
  },
  {
    id: 'sp-9',
    name: 'Choco Pistachio Latte',
    description: 'Creamy specialty espresso latte infused with choco-pistachio nutty bliss.',
    priceFormatted: 'Rs: 1145',
    priceNum: 1145,
    category: 'specials'
  },
  {
    id: 'sp-10',
    name: 'White Mocha Hot/Cold',
    description: 'Velvety espresso latte combined with smooth, sweet white chocolate mocha.',
    priceFormatted: 'Rs: 1250',
    priceNum: 1250,
    category: 'specials'
  },

  // Warm Sips
  {
    id: 'ws-1',
    name: 'Cafe Latte (Hot)',
    description: 'Rich espresso combined with freshly steamed organic whole milk.',
    priceFormatted: 'Rs: 750',
    priceNum: 750,
    category: 'hot-sips',
    isPopular: true
  },
  {
    id: 'ws-2',
    name: 'Cappuccino (Hot)',
    description: 'Classic equal parts espresso, steamed milk, and dense velvety microfoam.',
    priceFormatted: 'Rs: 750',
    priceNum: 750,
    category: 'hot-sips'
  },
  {
    id: 'ws-3',
    name: 'Classic Cortado',
    description: 'Intense espresso cut with an equal amount of warm silky milk.',
    priceFormatted: 'Rs: 550',
    priceNum: 550,
    category: 'hot-sips'
  },
  {
    id: 'ws-4',
    name: 'Cafe Macchiato',
    description: 'Single-origin espresso marked with a delicate dollop of foamed milk.',
    priceFormatted: 'Rs: 520',
    priceNum: 520,
    category: 'hot-sips'
  },
  {
    id: 'ws-5',
    name: 'Hot Spanish Latte',
    description: 'Sweetened condensed milk infused with double specialty Arabica espresso.',
    priceFormatted: 'Rs: 820',
    priceNum: 820,
    category: 'hot-sips',
    isSignature: true
  },
  {
    id: 'ws-6',
    name: 'Hot Hazelnut Latte',
    description: 'Warm toasted hazelnut notes harmonized with smooth espresso milk.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'hot-sips'
  },
  {
    id: 'ws-7',
    name: 'Hot Caramel Latte',
    description: 'Rich buttery caramel drizzle merged into hot espresso and milk.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'hot-sips'
  },
  {
    id: 'ws-8',
    name: 'Hot Vanilla Latte',
    description: 'Classic aromatic Madagascar vanilla bean syrup infused latte.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'hot-sips'
  },
  {
    id: 'ws-9',
    name: 'Hot Biscoff Latte',
    description: 'Creamy cookie butter speculoos infusion with hot specialty espresso.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'hot-sips',
    isPopular: true
  },
  {
    id: 'ws-10',
    name: 'Hot Mocha Latte',
    description: 'Rich Belgian dark chocolate melted into freshly pulled espresso and milk.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'hot-sips'
  },
  {
    id: 'ws-11',
    name: 'Hot Mint Chocolate',
    description: 'Invigorating peppermint paired with comforting hot dark cocoa.',
    priceFormatted: 'Rs: 750',
    priceNum: 750,
    category: 'hot-sips'
  },
  {
    id: 'ws-12',
    name: 'Espresso Shot (Black)',
    description: 'Pure double extraction of our flagship Faisalabad house roast.',
    priceFormatted: 'Rs: 550',
    priceNum: 550,
    category: 'hot-sips'
  },
  {
    id: 'ws-13',
    name: 'Hot Americano',
    description: 'Pure double espresso shots diluted over hot filtered water.',
    priceFormatted: 'Rs: 620',
    priceNum: 620,
    category: 'hot-sips'
  },

  // Coffee On Ice
  {
    id: 'ic-1',
    name: 'Iced Cafe Latte',
    description: 'Chilled espresso poured over fresh organic milk and ice cubes.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'iced-coffee',
    image: ASSETS.icedCoffeeGlass
  },
  {
    id: 'ic-2',
    name: 'Iced Cappuccino',
    description: 'Chilled espresso and milk topped with light cold foam.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'iced-coffee'
  },
  {
    id: 'ic-3',
    name: 'Cafe Over Iced Vanilla',
    description: 'Refreshing cold latte sweetened with Madagascar vanilla bean infusion.',
    priceFormatted: 'Rs: 970',
    priceNum: 970,
    category: 'iced-coffee'
  },
  {
    id: 'ic-4',
    name: 'Cafe Over Iced Caramel',
    description: 'Smooth iced latte layered with golden buttery caramel sauce.',
    priceFormatted: 'Rs: 970',
    priceNum: 970,
    category: 'iced-coffee'
  },
  {
    id: 'ic-5',
    name: 'Cafe Over Iced Hazelnut',
    description: 'Chilled espresso and milk with toasted hazelnut aromatic notes.',
    priceFormatted: 'Rs: 970',
    priceNum: 970,
    category: 'iced-coffee'
  },
  {
    id: 'ic-6',
    name: 'Iced Macchiato',
    description: 'Cold milk marked with rich floating double espresso shots.',
    priceFormatted: 'Rs: 970',
    priceNum: 970,
    category: 'iced-coffee'
  },
  {
    id: 'ic-7',
    name: 'Iced Biscoff Latte',
    description: 'Decadent iced latte swirled with speculoos cookie cream.',
    priceFormatted: 'Rs: 970',
    priceNum: 970,
    category: 'iced-coffee',
    isPopular: true
  },
  {
    id: 'ic-8',
    name: 'Chilled Mocha',
    description: 'Cold Belgian chocolate espresso over crushed ice.',
    priceFormatted: 'Rs: 970',
    priceNum: 970,
    category: 'iced-coffee'
  },
  {
    id: 'ic-9',
    name: 'Iced Americano',
    description: 'Crisp double espresso over chilled water and ice.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'iced-coffee'
  },

  // Boba Journey & Chillers
  {
    id: 'bj-1',
    name: 'Boba Latte',
    description: 'Creamy iced specialty coffee loaded with chewy brown sugar tapioca pearls.',
    priceFormatted: 'Rs: 900',
    priceNum: 900,
    category: 'boba-chillers',
    isPopular: true
  },
  {
    id: 'bj-2',
    name: 'Boba Espresso',
    description: 'Bold espresso shots over milk and sweet boba pearls.',
    priceFormatted: 'Rs: 900',
    priceNum: 900,
    category: 'boba-chillers'
  },
  {
    id: 'bj-3',
    name: 'Berrylicious Boba Blast',
    description: 'Vibrant mixed berry refresher bursting with sweet boba pearls.',
    priceFormatted: 'Rs: 990',
    priceNum: 990,
    category: 'boba-chillers'
  },
  {
    id: 'bj-4',
    name: 'Coco Mango Boba Terror',
    description: 'Tropical coconut and ripe mango fusion with chewy tapioca pearls.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'boba-chillers'
  },
  {
    id: 'bj-5',
    name: 'Hazelnut Chocolate Milky Boba',
    description: 'Rich hazelnut cocoa milk drink paired with brown sugar boba.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'boba-chillers'
  },
  {
    id: 'bj-6',
    name: 'Flavor Fusion Boba',
    description: 'Customizable boba craft: Choose Caramel, Hazelnut, Coconut, or Vanilla.',
    priceFormatted: 'Rs: 990',
    priceNum: 990,
    category: 'boba-chillers'
  },
  {
    id: 'bj-7',
    name: 'Mocha Coffee Boba Latte',
    description: 'Dark chocolate espresso latte harmonized with chewy boba pearls.',
    priceFormatted: 'Rs: 990',
    priceNum: 990,
    category: 'boba-chillers'
  },
  {
    id: 'bj-8',
    name: 'Peach Infusion Iced Tea',
    description: 'Freshly brewed black tea chilled with fragrant peach orchard essence.',
    priceFormatted: 'Rs: 750',
    priceNum: 750,
    category: 'boba-chillers'
  },
  {
    id: 'bj-9',
    name: 'Apple Twist Delight Iced Tea',
    description: 'Crisp orchard apple infusion steeped over chilled black tea.',
    priceFormatted: 'Rs: 750',
    priceNum: 750,
    category: 'boba-chillers'
  },
  {
    id: 'bj-10',
    name: 'Lemon / Mint Iced Tea',
    description: 'Zesty citrus and bruised fresh mint leaves steeped in chilled tea.',
    priceFormatted: 'Rs: 750',
    priceNum: 750,
    category: 'boba-chillers'
  },
  {
    id: 'bj-11',
    name: 'Fresh Smoothies Selection',
    description: 'Choice of Strawberry Fresh, Strawberry Punch, Peach Perfection, or Mango Smash.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'boba-chillers'
  },
  {
    id: 'bj-12',
    name: 'Fruit Chillers Selection',
    description: 'Blended icy fruit chillers: Wildberry, Strawberry, Peach, or Mixed Fruits.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'boba-chillers'
  },
  {
    id: 'bj-13',
    name: 'Signature Sodas Selection',
    description: 'Sparkling mocktail sodas: Lychee Breeze, Rum Pump Blu, or Green Goodness Kiwi.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'boba-chillers'
  },

  // Signature Sandwiches & Burgers
  {
    id: 'sb-1',
    name: 'Steakhouse Special Sandwich (Sourdough)',
    description: 'Prime seared beef tenderloin, caramelized onions, melted cheese on artisan toasted sourdough.',
    priceFormatted: 'Rs: 2650',
    priceNum: 2650,
    category: 'sandwiches-burgers',
    isSignature: true
  },
  {
    id: 'sb-2',
    name: 'Beef Pastrami Sourdough',
    description: 'Cured beef pastrami slices, mustard aioli, house pickles on toasted sourdough.',
    priceFormatted: 'Rs: 2500',
    priceNum: 2500,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-3',
    name: 'Beef French Onion Sandwich (Focaccia)',
    description: 'Braised beef brisket with French onion savory jus in herbed focaccia bread.',
    priceFormatted: 'Rs: 2500',
    priceNum: 2500,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-4',
    name: 'Buffalo Chicken Sandwich (Sourdough)',
    description: 'Crispy fried chicken tossed in fiery tangy buffalo glaze on sourdough.',
    priceFormatted: 'Rs: 1970',
    priceNum: 1970,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-5',
    name: 'Smoked Chicken Sandwich (Ciabatta)',
    description: 'Hickory smoked chicken breast, greens, herbed mayo in rustic ciabatta.',
    priceFormatted: 'Rs: 1920',
    priceNum: 1920,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-6',
    name: 'Roast Beef Sandwich',
    description: 'Slow-roasted sliced beef paired with zesty horseradish cream.',
    priceFormatted: 'Rs: 1750',
    priceNum: 1750,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-7',
    name: 'Multi Grain Sandwich',
    description: 'Wholesome multigrain loaf layered with seasoned chicken and fresh garden greens.',
    priceFormatted: 'Rs: 1550',
    priceNum: 1550,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-8',
    name: 'Pesto Fajita Sandwich',
    description: 'Grilled fajita chicken strips tossed in aromatic basil pesto reduction.',
    priceFormatted: 'Rs: 1550',
    priceNum: 1550,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-9',
    name: 'Roast Chicken Sandwich',
    description: 'Tender roasted chicken salad seasoned with cracked black pepper.',
    priceFormatted: 'Rs: 1550',
    priceNum: 1550,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-10',
    name: 'The Ultimate Grilled Chicken Sandwich',
    description: 'Char-grilled chicken fillet with melted cheddar and roastmaster signature sauce.',
    priceFormatted: 'Rs: 1550',
    priceNum: 1550,
    category: 'sandwiches-burgers',
    isPopular: true
  },
  {
    id: 'sb-11',
    name: 'Croissant Tikka Sandwich',
    description: 'Flaky buttery French croissant stuffed with spiced chicken tikka chunks.',
    priceFormatted: 'Rs: 1550',
    priceNum: 1550,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-12',
    name: 'Croissant Beef Sandwich',
    description: 'Fresh baked golden croissant stuffed with savory roast beef slices.',
    priceFormatted: 'Rs: 1850',
    priceNum: 1850,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-13',
    name: 'Build Your Own Sandwich',
    description: 'Custom creation: Choose Chicken Tikka, Spicy Fajita, Peri Peri, or Oven Roasted Chicken.',
    priceFormatted: 'Rs: 800',
    priceNum: 800,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-14',
    name: 'Crunchy Coop Burger',
    description: 'Extra crispy golden chicken fillet, crisp lettuce, signature burger sauce.',
    priceFormatted: 'Rs: 1050',
    priceNum: 1050,
    category: 'sandwiches-burgers'
  },
  {
    id: 'sb-15',
    name: 'The Original Burger',
    description: 'Gourmet smashed beef patty, cheddar slice, caramelized onions in brioche bun.',
    priceFormatted: 'Rs: 1395',
    priceNum: 1395,
    category: 'sandwiches-burgers',
    isPopular: true
  },

  // Gourmet Italian Pizza
  {
    id: 'pz-1',
    name: 'Buffalo Mozzarella Pizza',
    description: 'Authentic Italian thin crust topped with fresh buffalo mozzarella and fragrant basil.',
    priceFormatted: 'Rs: 1850',
    priceNum: 1850,
    category: 'pizza'
  },
  {
    id: 'pz-2',
    name: 'Fiery Smoked Chicken Pizza',
    description: 'Spicy smoked chicken chunks, jalapeños, red onions, melted mozzarella.',
    priceFormatted: 'Rs: 1950',
    priceNum: 1950,
    category: 'pizza'
  },
  {
    id: 'pz-3',
    name: 'Spicy Tex-Mex Pizza',
    description: 'Tex-Mex seasoned chicken/beef, bell peppers, golden corn on fiery salsa base.',
    priceFormatted: 'Rs: 1950',
    priceNum: 1950,
    category: 'pizza'
  },
  {
    id: 'pz-4',
    name: 'Sicilian Pizza',
    description: 'Classic Sicilian style pie with rich herbed tomato sauce and savory toppings.',
    priceFormatted: 'Rs: 1950',
    priceNum: 1950,
    category: 'pizza'
  },
  {
    id: 'pz-5',
    name: 'Coffee & Co Special Pizza',
    description: 'Our roastmaster loaded supreme pizza with assorted meats and gourmet cheese.',
    priceFormatted: 'Rs: 2200',
    priceNum: 2200,
    category: 'pizza',
    isSignature: true
  },
  {
    id: 'pz-6',
    name: 'Swiss Mushroom Pizza',
    description: 'Creamy garlic white sauce, sautéed Swiss mushrooms, thyme, melted cheese.',
    priceFormatted: 'Rs: 2250',
    priceNum: 2250,
    category: 'pizza'
  },

  // Fried Fantasy, Shawarma & Fries
  {
    id: 'ff-1',
    name: 'The Juicy Crispy Chicken (1 Piece)',
    description: 'Secret spice marinated fried chicken with crackling golden crust.',
    priceFormatted: 'Rs: 400',
    priceNum: 400,
    category: 'fried-fantasy'
  },
  {
    id: 'ff-2',
    name: 'The Juicy Crispy Chicken (2 Piece)',
    description: 'Two pieces of our signature golden crispy fried chicken.',
    priceFormatted: 'Rs: 800',
    priceNum: 800,
    category: 'fried-fantasy',
    isPopular: true
  },
  {
    id: 'ff-3',
    name: 'Golden Crispy Wings (6 Piece)',
    description: 'Six jumbo fried chicken wings served with house garlic toum dip.',
    priceFormatted: 'Rs: 750',
    priceNum: 750,
    category: 'fried-fantasy'
  },
  {
    id: 'ff-4',
    name: 'Chicken On Waffle',
    description: 'Crispy fried chicken tenders stacked on a warm Belgian waffle with maple drizzle.',
    priceFormatted: 'Rs: 1450',
    priceNum: 1450,
    category: 'fried-fantasy',
    image: ASSETS.wafflesNutella
  },
  {
    id: 'ff-5',
    name: 'The Shawarma Experience (Chicken)',
    description: 'Authentic spiced chicken shawarma wrapped in toasted pita with garlic toum.',
    priceFormatted: 'Rs: 1495',
    priceNum: 1495,
    category: 'fried-fantasy'
  },
  {
    id: 'ff-6',
    name: 'The Shawarma Experience (Beef)',
    description: 'Marinated tender beef strips, pickles, tahini sauce in grilled flatbread.',
    priceFormatted: 'Rs: 1595',
    priceNum: 1595,
    category: 'fried-fantasy'
  },
  {
    id: 'ff-7',
    name: 'Healthy Salad Bowl',
    description: 'Meat of your choice, crisp veggies & house dressing. Healthy combination (310 cal).',
    priceFormatted: 'Rs: 600',
    priceNum: 600,
    category: 'fried-fantasy'
  },
  {
    id: 'ff-8',
    name: 'Plain Fries',
    description: 'Golden crispy potato fries sprinkled with flaky sea salt.',
    priceFormatted: 'Rs: 750',
    priceNum: 750,
    category: 'fried-fantasy'
  },
  {
    id: 'ff-9',
    name: 'Masala Fries',
    description: 'Crispy fries tossed in zesty Pakistani chat masala spices.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'fried-fantasy'
  },
  {
    id: 'ff-10',
    name: 'BBQ / Garlic Mayo Fries',
    description: 'Loaded basket of golden fries drizzled with smoky BBQ or creamy garlic toum.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'fried-fantasy'
  },
  {
    id: 'ff-11',
    name: 'Chilli Garlic Fries',
    description: 'Spicy crispy fries tossed in fiery chili garlic reduction.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'fried-fantasy'
  },

  // Artisanal Desserts
  {
    id: 'ds-1',
    name: 'Classic Newyork Cheesecake',
    description: 'Buttery cookie crust with dense Philadelphia cream cheese filling.',
    priceFormatted: 'Rs: 1145',
    priceNum: 1145,
    category: 'desserts'
  },
  {
    id: 'ds-2',
    name: "Belgian Chocolate & Conaire's Profiterole",
    description: 'Delicate choux pastry with hot caramel sauce and vanilla ice cream.',
    priceFormatted: 'Rs: 1145',
    priceNum: 1145,
    category: 'desserts',
    isSignature: true
  },
  {
    id: 'ds-3',
    name: 'French Apple Pie',
    description: 'Warm spiced apple pie served with hot caramel sauce and ice cream.',
    priceFormatted: 'Rs: 985',
    priceNum: 985,
    category: 'desserts'
  },
  {
    id: 'ds-4',
    name: 'Warm Bread Pudding',
    description: 'Traditional baked bread pudding with warm chocolate sauce and ice cream.',
    priceFormatted: 'Rs: 1145',
    priceNum: 1145,
    category: 'desserts'
  },
  {
    id: 'ds-5',
    name: 'Lotus Donut Madness',
    description: 'Warm speculoos donut dessert served with vanilla ice cream and sauce.',
    priceFormatted: 'Rs: 1145',
    priceNum: 1145,
    category: 'desserts',
    isPopular: true
  },
  {
    id: 'ds-6',
    name: 'Heavenly Baklava',
    description: 'Flaky filo layers with nuts, served with vanilla ice cream and custard sauce.',
    priceFormatted: 'Rs: 1050',
    priceNum: 1050,
    category: 'desserts'
  },
  {
    id: 'ds-7',
    name: 'Artisanal Donuts (Nutella or Lotus)',
    description: 'Fluffy glazed yeast donuts filled generously with Nutella or Lotus spread.',
    priceFormatted: 'Rs: 650',
    priceNum: 650,
    category: 'desserts'
  },
  {
    id: 'ds-8',
    name: 'Lotus Madness Pancake',
    description: 'A delicious fluffy pancake stack experience of Lotus speculoos madness.',
    priceFormatted: 'Rs: 1150',
    priceNum: 1150,
    category: 'desserts',
    image: ASSETS.wafflesNutella
  },
  {
    id: 'ds-9',
    name: 'Nutella Pancake',
    description: 'An indulgent warm pancake experience drenched in rich Nutella hazelnut spread.',
    priceFormatted: 'Rs: 950',
    priceNum: 950,
    category: 'desserts'
  },
  {
    id: 'ds-10',
    name: 'Classic Pancake',
    description: 'A timeless favorite golden pancakes with perfect butter & maple syrup toppings.',
    priceFormatted: 'Rs: 850',
    priceNum: 850,
    category: 'desserts'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Signature Cappuccino',
    category: 'The Craft',
    image: ASSETS.galleryCappuccino,
    caption: 'Silky microfoam crafted with single-origin espresso.'
  },
  {
    id: 'gal-2',
    title: 'Faisalabad Roastery',
    category: 'The Space',
    image: ASSETS.heritageHeroBg,
    caption: 'Arched windows and golden hour light streaming across our main lounge.'
  },
  {
    id: 'gal-3',
    title: 'Artisanal Waffles',
    category: 'The Cuisine',
    image: ASSETS.wafflesNutella,
    caption: 'Freshly pressed Belgian waffles with speculoos and fresh seasonal berries.'
  },
  {
    id: 'gal-4',
    title: 'Morning Rituals',
    category: 'The Community',
    image: ASSETS.morningRitualsBar,
    caption: 'Our artisan baristas preparing morning pours with precision.'
  },
  {
    id: 'gal-5',
    title: 'Roasting Process',
    category: 'The Craft',
    image: ASSETS.vintageRoasterBeans,
    caption: 'Meticulously roasting single-origin beans in our vintage industrial drum.'
  },
  {
    id: 'gal-6',
    title: 'The Roastery Lounge',
    category: 'The Space',
    image: ASSETS.roasteryInterior,
    caption: 'Sanctuary of warm sophistication where heritage meets contemporary lifestyle.'
  }
];

export const LOCATIONS: LocationItem[] = [
  {
    id: 'loc-1',
    name: 'Faisalabad Roasters Flagship',
    address: '24-B Kohinoor City, Faisalabad',
    hours: 'Mon – Sun: 8:00 AM – 1:00 AM',
    phone: '+92 (41) 8721104',
    image: ASSETS.roasteryInterior
  },
  {
    id: 'loc-2',
    name: 'D Ground Reserve Bar',
    address: '76 Peoples Colony No 1, D Ground, Faisalabad',
    hours: 'Mon – Sun: 7:30 AM – 12:00 AM',
    phone: '+92 (41) 8540922',
    image: ASSETS.morningRitualsBar
  }
];
