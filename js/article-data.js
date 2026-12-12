/* Language-independent data taken from the article (numbers, equations, references, team) */
window.DATA = {
  pdf: { file: 'media/article.pdf', name: 'Pico-Hydro-LoRa-Article.pdf', pages: 15 },
  eq: {
    ep: 'E<sub>p</sub> = m · g · h',
    ek: 'E<sub>k</sub> = ½ · m · v²',
    v: 'v = Q / A',
    ee: 'E<sub>elec</sub> = V · I · t',
    eta: 'η = (E<sub>elec</sub> / E<sub>p</sub>) × 100%'
  },
  /* Table 2: flow L/s, mass kg, velocity m/s, Ep Wh, Ek Wh, E elec Wh (40%) */
  t2: [
    [0.5, 1800, 0.44, 39.2, 0.05, 15.7],
    [1.0, 3600, 0.88, 78.5, 0.39, 31.4],
    [1.5, 5400, 1.32, 117.7, 1.31, 47.1],
    [2.0, 7200, 1.76, 157.0, 3.11, 62.8],
    [2.5, 9000, 2.20, 196.2, 6.07, 78.5]
  ],
  /* Table 3: flow, V, A, Wh, efficiency % */
  t3: [
    [0.5, 12.6, 0.87, 11.0, 28.0],
    [1.0, 12.9, 2.13, 27.5, 35.0],
    [1.5, 13.1, 3.60, 47.2, 40.1],
    [2.0, 13.4, 4.92, 65.9, 42.0],
    [2.5, 13.6, 5.63, 76.6, 39.0]
  ],
  /* Table 4 */
  t4: { node: [0.5, 24, 12], lamps: [20, 12, 240], total: 252, withLoss: 296 },
  /* Table 5: hours, Wh at 1.5, Wh at 2.0, demand */
  t5: [[2, 94, 132, 296], [4, 189, 264, 296], [6, 283, 395, 296], [8, 378, 527, 296]],
  battery: { nominalWh: 640, usableWh: 512 },
  loadAvgW: 12.3,
  refs: [
    'Centenaro M., Vangelista L., Zanella A., and Zorzi M., Long-range communications in unlicensed bands: The rising stars in the IoT and smart city scenarios, <i>IEEE Wireless Communications</i>, 23 (2016) 60–67.',
    'Augustin A., Yi J., Clausen T., and Townsley W.M., A study of LoRa: Long range &amp; low power networks for the Internet of Things, <i>Sensors</i>, 16 (2016) 1466.',
    'Raghunathan V., Kansal A., Hsu J., Friedman J., and Srivastava M., Design considerations for solar energy harvesting wireless embedded systems, <i>Proceedings of the 4th International Symposium on Information Processing in Sensor Networks (IPSN)</i>, (2005) 457–462.',
    'McNabola A., Coughlan P., Corcoran L., Power C., Williams A.P., Harris I., Gallagher J., and Styles D., Energy recovery in the water industry using micro-hydropower: An opportunity to improve sustainability, <i>Water Policy</i>, 16 (2014) 168–183.',
    'Casini M., Harvesting energy from in-pipe hydro systems at urban and building scale, <i>International Journal of Smart Grid and Clean Energy</i>, 4 (2015) 316–327.',
    'Paish O., Small hydro power: Technology and current status, <i>Renewable and Sustainable Energy Reviews</i>, 6 (2002) 537–556.',
    'Nasir B.A., Design considerations of micro-hydro-electric power plant, <i>Energy Procedia</i>, 50 (2014) 19–29.',
    'Williamson S.J., Stark B.H., and Booker J.D., Low head pico hydro turbine selection using a multi-criteria analysis, <i>Renewable Energy</i>, 61 (2014) 43–50.',
    'Sinagra M., Sammartano V., Aricò C., Collura A., and Tucciarelli T., Cross-flow turbine design for variable operating conditions, <i>Procedia Engineering</i>, 70 (2014) 1539–1548.',
    'Elbatran A.H., Yaakob O.B., Ahmed Y.M., and Shabara H.M., Operation, performance and economic analysis of low head micro-hydropower turbines for rural and remote areas: A review, <i>Renewable and Sustainable Energy Reviews</i>, 43 (2015) 40–50.',
    'Bousquet C., Samora I., Manso P., Rossi L., Heller P., and Schleiss A.J., Assessment of hydropower potential in wastewater systems and application to Switzerland, <i>Renewable Energy</i>, 113 (2017) 64–73.',
    'Mekki K., Bajic E., Chaxel F., and Meyer F., A comparative study of LPWAN technologies for large-scale IoT deployment, <i>ICT Express</i>, 5 (2019) 1–7.'
  ],
  images: [
    { id: 'f1', src: 'img/fig1.webp', w: 1122, h: 573, cat: 'Diagram' },
    { id: 'f2', src: 'img/fig2.webp', w: 1036, h: 774, cat: 'Photo' },
    { id: 'f3', src: 'img/fig3.webp', w: 833, h: 443, cat: 'Chart' },
    { id: 'logo', src: 'img/logo.webp', w: 395, h: 395, cat: 'Logo' }
  ],
  /* Team: order of the article cover. video/poster are filled in when the clips arrive. */
  team: [
    { first: 'Richmanero', last: 'Mizwar', ac: '#86e07a', anim: 'rise', video: null, poster: null },
    { first: 'Farhan', last: 'Alviansyah', ac: '#ff9a4d', anim: 'flip', video: null, poster: null },
    { first: 'Fadhil Hanif', last: 'Al Qodri', ac: '#5ec8ff', anim: 'slide', video: null, poster: null },
    { first: 'Aufa Nawaf', last: 'El Tsaqif', ac: '#ffd84d', anim: 'reveal', video: null, poster: null },
    { first: 'Muhammad Azwar', last: 'Madjid', ac: '#ff7aa8', anim: 'flicker', video: null, poster: null },
    { first: 'Mochamad Afta Setyanata', last: 'Jaya', ac: '#b79bff', anim: 'drop', video: null, poster: null }
  ],
  teamSeconds: 6,
  inst: { url: 'https://tazakka.or.id/' }
};
