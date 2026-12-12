I18N.reg('en', {
ui: {
  skip: 'Skip to content',
  nav: { home: 'Home', article: 'Article', team: 'Research Team', inst: 'Institution', gallery: 'Gallery', dash: 'Dashboard', testi: 'Testimonials' },
  title: 'Implementation of a Pico-Hydro Generator as a Power Supply for LoRa Sensor Nodes and Reservoir Area Lighting',
  footer: '© 2026 KMI Pondok Modern Tazakka. A website built from the research article “Implementation of a Pico-Hydro Generator as a Power Supply for LoRa Sensor Nodes and Reservoir Area Lighting”.',
  close: 'Close', prev: 'Previous', next: 'Next', pause: 'Pause', play: 'Play', placeholder: 'Placeholder text'
},
home: {
  kicker: 'Research article · KMI Pondok Modern Tazakka · 2026',
  lead: 'The water that already leaves the reservoir every day can power both the LoRa monitoring nodes and the lighting around the reservoir. A pico-hydro generator turns that flow into electricity, with no new infrastructure.',
  cta1: 'Read the article', cta2: 'Meet the team', cta3: 'Open the dashboard',
  statsK: 'Key figures', statsT: 'What the measurements show',
  s: {
    head: 'Head used in the design', eff: 'Peak conversion efficiency (at 2.0 L/s)', pow: 'Most electrical energy per hour (at 2.5 L/s)',
    dem: 'Daily demand of lamps and LoRa node', hrs: 'Hours of flow at 2.0 L/s to cover it', bat: 'Battery backup with no flow'
  },
  u: { m: 'm', pct: '%', whh: 'Wh/h', wh: 'Wh/day', h: 'h', d: 'days' },
  glK: 'At a glance', glT: 'Problem, approach, finding',
  gl: [
    { t: 'The problem', p: 'Reservoir monitoring nodes sit far from the grid and need power around the clock. Solar panels stop at night, and long cables are costly and fault-prone.' },
    { t: 'The approach', p: 'A mini turbine with a 12 V generator on the reservoir outlet pipe, a charge controller and a 12.8 V 50 Ah LiFePO₄ battery feed an ESP32 + SX1276 LoRa node and two 10 W LED lamps.' },
    { t: 'The finding', p: 'At an 8 m head the generator delivered 11.0–76.6 Wh per hour at 28.0–42.0% efficiency. About 4.5 h of flow at 2.0 L/s covers the 296 Wh daily demand.' }
  ],
  canvasLabel: 'Animation: water falls from the reservoir through a turbine, charges a battery, lights a lamp and powers a LoRa node.'
},
art: {
  tabsLabel: 'Article sections', toc: 'On this page', refsTab: 'References', pdfTab: 'PDF pages',
  download: 'Download original PDF', dlFail: 'Could not start the download; opening the PDF in a new tab.',
  zoomIn: 'Zoom in', zoomOut: 'Zoom out', page: 'Page', of: 'of', fit: 'Reset zoom', pdfNote: 'The original pages of the article, as images.',
  compiled: 'Compiled by', cover: 'KMI Pondok Modern Tazakka · 2026',
  tabs: { abstract: 'Abstract', ch1: '1 · Introduction', ch2: '2 · Literature Review', ch3: '3 · Research Method', ch4: '4 · Results and Discussion', ch5: '5 · Conclusion' },
  eq: {
    ep: 'm = mass of water (kg), g = 9.81 m/s², h = head (m)',
    ek: 'v = flow velocity (m/s)',
    v: 'Q = flow rate (m³/s), A = cross-sectional area of the pipe (m²)',
    ee: 'V = voltage (V), I = current (A), t = time (h)',
    eta: 'Share of the water’s available energy that ends up as electricity'
  },
  fig: {
    f1: { cap: 'Figure 1. Block diagram of the pico-hydro generator and LoRa monitoring node', alt: 'Block diagram: reservoir, penstock with bypass, turbine and generator, rectifier and charge controller, LiFePO₄ battery, buck converter, LED lamps, ESP32 LoRa node and gateway.', cat: 'Diagram' },
    f2: { cap: 'Figure 2. System installation at the reservoir area of Pondok Modern Tazakka', alt: 'A technician kneels beside a blue concrete reservoir, working on the outlet pipe; an electrical enclosure and a lamp post are mounted on the wall.', cat: 'Photo' },
    f3: { cap: 'Figure 3. Estimated electrical power versus flow rate for three head values', alt: 'Line chart of electrical power against flow rate for heads of 5, 8 and 11 m, with a dashed line at the average load demand of about 12.3 W.', cat: 'Chart' }
  },
  tbl: {
    t1: { cap: 'Table 1. Main system components', head: ['Component', 'Specification', 'Function'],
      rows: [
        ['Mini water turbine + generator', '12 V DC, max. ±80 W, 1–2 inch pipe thread', 'Power generation'],
        ['Charge controller', 'Buck converter with overcurrent protection', 'Battery charging'],
        ['Battery', 'LiFePO₄ 12.8 V 50 Ah with BMS', 'Energy storage'],
        ['Microcontroller', 'ESP32 DevKit', 'Data processing'],
        ['Communication module', 'LoRa SX1276 433/920 MHz', 'Data transmission'],
        ['Water level sensor', 'JSN-SR04T ultrasonic (waterproof)', 'Reservoir level'],
        ['Flow sensor', 'Hall-effect flow sensor', 'Flow rate'],
        ['Current–voltage sensor', 'INA219', 'Generator power'],
        ['Lighting', '2 × 12 V 10 W LED + LDR and relay', 'Night lighting'],
        ['Pipes and valves', 'PVC, bypass valve, pressure gauge', 'Flow path and pressure testing']
      ] },
    t2: { cap: 'Table 2. Water energy and electrical energy per hour of operation (h = 8 m, 38 mm pipe)',
      head: ['Flow rate (L/s)', 'Water mass (kg)', 'Velocity (m/s)', 'Potential energy (Wh)', 'Kinetic energy (Wh)', 'Electrical energy (Wh)'] },
    t3: { cap: 'Table 3. Measured electrical energy and conversion efficiency (1 hour per flow rate)',
      head: ['Flow rate (L/s)', 'Voltage (V)', 'Current (A)', 'Electrical energy (Wh)', 'Efficiency (%)'] },
    t4: { cap: 'Table 4. Daily load energy demand', head: ['Load', 'Power (W)', 'Duration (h)', 'Energy (Wh)'],
      r1: 'ESP32 node + LoRa + sensors', p1: '0.5 (average, conservative)', r2: '2 × 10 W LED lamps', total: 'Total', loss: 'Total incl. conversion losses (85% efficiency)' },
    t5: { cap: 'Table 5. Daily energy balance by flow duration (measured output: 47.2 Wh/h at 1.5 L/s and 65.9 Wh/h at 2.0 L/s)',
      head: ['Flow duration (h/day)', 'Energy at 1.5 L/s (Wh)', 'Energy at 2.0 L/s (Wh)', 'Demand (Wh)'] }
  },
  sec: {
    abstract: { t: 'Abstract', b: [
      ['p', 'Internet of Things (IoT) water monitoring systems in Islamic boarding schools (pesantren) are usually installed around reservoirs that sit far from the electrical grid, so getting power to them is the main obstacle. We used the water flowing down from the reservoir of Pondok Modern Tazakka to generate electricity with a pico-hydro generator. Our aims were to calculate the energy the water carries when it reaches the turbine (potential and kinetic), measure the electrical energy produced, find the conversion efficiency, and use that electricity to light the reservoir area and run the LoRa nodes that monitor the water supply.'],
      ['p', 'The system combines a mini water turbine with a 12 V generator, a charge controller, a 12.8 V 50 Ah LiFePO₄ battery, an ESP32 node with an SX1276 LoRa module, a water level sensor, a flow sensor, an INA219 current–voltage sensor, and 12 V LED lamps. At a head of 8 m and flow rates of 0.5–2.5 L/s, the water carries 39.2–196.2 Wh of potential energy per hour, while its kinetic energy in the pipe is only 0.05–6.07 Wh per hour (less than 3.1%), so head matters far more than velocity.'],
      ['p', 'In tests, the generator produced 11.0–76.6 Wh per hour at a conversion efficiency of 28.0–42.0%, with the peak at 2.0 L/s. The lamps and the LoRa node together need about 296 Wh per day, which about 4.5 hours of flow at 2.0 L/s, or about 6.3 hours at 1.5 L/s, can supply; the battery holds about 1.7 days of backup. Water that already leaves the reservoir every day can therefore power both monitoring and lighting, with no new infrastructure.'],
      ['kw', 'Keywords', 'pico-hydro, reservoir, self-sufficient power supply, LoRa, ESP32, renewable energy']
    ] },
    ch1: { n: 'Chapter 1', t: 'Introduction', b: [
      ['p', 'Clean water is a basic need in an Islamic boarding school. It is used for ablution (wudu), bathing, washing, and cooking. To keep the supply secure, Pondok Modern Tazakka has built a reservoir monitoring system around the ESP32 microcontroller and LoRa radio, which sends water level and consumption data to a command center. LoRa was chosen because it covers long distances on very little power [1,2].'],
      ['p', 'The monitoring nodes draw little power, but they still need it around the clock. Reservoirs usually sit far from the main buildings, so running cables out to them is expensive and prone to faults. Solar panels depend on the weather and produce nothing at night [3], and the reservoir area needs lighting after dark as well.'],
      ['p', 'Meanwhile, large volumes of water flow by gravity from the reservoir into the distribution network every day, and the energy in that flow has so far been wasted. Several studies have shown that small turbines can recover energy from water pipe networks without getting in the way of their main job [4,5]. Generators rated below 5 kW, known as pico-hydro, are a good match for small loads such as IoT devices and lighting [6,7].'],
      ['p', 'This study puts the reservoir outflow to work as a power source through a pico-hydro generator. The electricity lights the reservoir area and powers the LoRa nodes that monitor the water supply, so the monitoring system runs on energy taken from the very water it watches.'],
      ['p', 'To get there, the research looks at four things: how much potential and kinetic energy the water carries as it falls from the reservoir to the turbine, how much electrical energy the turbine produces, how efficiently the water’s energy is converted into electricity, and whether that electricity is enough to light the reservoir area and run the LoRa nodes that monitor the water supply.'],
      ['p', 'Accordingly, the study aims to use the reservoir outflow as a source of electricity, to quantify the water’s energy, the turbine’s electrical output, and the conversion efficiency, and to use the electricity for lighting and for the LoRa monitoring nodes. The result is a clean, self-sufficient power supply that also gives students (santri) a hands-on way to learn about renewable energy.']
    ] },
    ch2: { n: 'Chapter 2', t: 'Literature Review', b: [
      ['h', 'I', 'Pico-Hydro Power Generation'],
      ['p', 'Hydropower plants are classed by capacity, and those below 5 kW are called pico-hydro [8]. Paish [6] describes small-scale hydropower as one of the most cost-effective and reliable renewable energy options for remote areas. Its output depends on two main factors, the head (how far the water falls) and the flow rate, along with the efficiency of the turbine and generator [7].'],
      ['p', 'Which turbine to use depends on the mix of head and flow rate. Williamson et al. [8] found propeller and Turgo turbines to be good choices for low-head pico-hydro. Crossflow turbines handle variable flow well, because their efficiency stays fairly steady at partial load [9]. Elbatran et al. [10] also point to the large potential of low-cost, low-head turbines for bringing electricity to rural and remote areas.'],
      ['h', 'II', 'Potential Energy, Kinetic Energy, and Conversion Efficiency'],
      ['p', 'Water in a reservoir stores potential energy because of its height:'],
      ['eq', 'ep'],
      ['p', 'As the water runs down the pipe, some of that potential energy becomes kinetic energy, where the flow velocity is found by dividing the flow rate by the pipe’s cross-sectional area [7]:'],
      ['eq', 'ek'], ['eq', 'v'],
      ['p', 'The kinetic energy is just potential energy in another form, so the total energy available in the water is equal to its initial potential energy.'],
      ['p', 'The turbine turns the water’s energy into rotation, and the generator turns that rotation into electricity:'],
      ['eq', 'ee'],
      ['p', 'Conversion efficiency is the share of the available water energy that ends up as electricity:'],
      ['eq', 'eta'],
      ['p', 'It is always below 100% because energy is lost to friction in the pipe and inside the turbine and generator. A well-designed micro-hydro plant can reach 70–90% [7], while simple, low-cost pico-hydro turbines usually fall well short of that [10].'],
      ['h', 'III', 'Energy Recovery in Water Networks (In-Pipe Hydro)'],
      ['p', 'Hydro energy does not have to come from rivers; existing pipe networks can supply it too. McNabola et al. [4] point out that water supply networks carry surplus pressure at many points. That pressure is usually burned off in pressure-reducing valves, although micro-turbines could turn it into electricity. Casini [5] shows that in-pipe hydro works at both city and building scale for small loads such as sensors and lighting, and Bousquet et al. [11] found similar potential in wastewater networks. None of this needs new dams or channels.'],
      ['h', 'IV', 'LoRa Communication and IoT Power Supply'],
      ['p', 'LoRa (Long Range) is a Low Power Wide Area Network (LPWAN) technology that can communicate over several kilometers on very little power [1,2]. Mekki et al. [12] compared LPWAN technologies and concluded that LoRa suits large private networks, since it can be deployed without a subscription. Low consumption does not remove the need for power, however; over the long term, an IoT device is only as reliable as its energy source. Raghunathan et al. [3] stress that energy harvesting systems for wireless devices need storage and careful power management, because renewable sources come and go.'],
      ['h', 'V', 'Research Position'],
      ['p', 'Most earlier work has looked at pico-hydro for household electricity along rivers, or at energy recovery in large urban water networks. This study fills the gap between the two. It uses the outflow of a pesantren reservoir, analyzes its energy and conversion efficiency, and links it to a LoRa monitoring system that also keeps track of the generator’s performance.']
    ] },
    ch3: { n: 'Chapter 3', t: 'Research Method', b: [
      ['h', 'I', 'Location and Research Workflow'],
      ['p', 'We carried out the study at the reservoir of Pondok Modern Tazakka, Sidayu, Bandar, Batang, Central Java, Indonesia, in October 2026, following a design-and-build approach in five stages.'],
      ['ol', [
        '<b>Field survey:</b> measuring the head (the height difference between the reservoir water surface and the turbine site), the flow rate at different times of day, and daily water use.',
        '<b>Design:</b> calculating the power potential, selecting the turbine and generator, calculating the load energy demand, and sizing the battery.',
        '<b>Assembly:</b> installing the turbine on the reservoir outlet pipe with a bypass line, and assembling the electrical panel, monitoring node, and lighting.',
        '<b>Testing:</b> checking the output power characteristics, battery charging, operating endurance, and the effect on water pressure at the taps.',
        '<b>Analysis:</b> drawing up a daily energy balance that compares the energy produced with the energy needed.'
      ]],
      ['h', 'II', 'System Design'],
      ['p', 'Figure 1 shows the system block diagram. Water from the reservoir runs through a penstock to a mini water turbine coupled to a 12 V generator. A rectifier and charge controller regulate the generator output before it is stored in a LiFePO₄ battery. The battery feeds two loads: the monitoring node, through a 5 V/3.3 V buck converter, and the 12 V LED lamps, which turn on by themselves when it gets dark. After the turbine, the water continues into the distribution line. A bypass valve can send the flow around the turbine during maintenance or whenever tap pressure needs to be kept up.'],
      ['fig', 'f1'],
      ['p', 'The ESP32 node also logs the generator’s voltage and current with an INA219 sensor, so the command center can follow the generator’s performance over the LoRa network.'],
      ['h', 'III', 'Tools and Materials'],
      ['p', 'The main components used in this build are listed in Table 1.'],
      ['tbl', 't1'],
      ['h', 'IV', 'Energy Measurement and Calculation'],
      ['ol', [
        '<b>Head (h):</b> the height difference between the reservoir water surface and the turbine, measured with a tape measure and a water-level hose.',
        '<b>Flow rate (Q):</b> read from the flow sensor and cross-checked by dividing a bucket’s volume by its filling time.',
        '<b>Flow velocity (v):</b> calculated by dividing the flow rate by the cross-sectional area of a pipe with a 38 mm (1.5 inch) inner diameter.',
        '<b>Water energy:</b> the mass of water over one hour is calculated from the flow rate, and its potential and kinetic energy are then calculated (Chapter 2, Section II).',
        '<b>Electrical energy and efficiency:</b> voltage × current × time from the INA219 sensor, then compared with the water’s potential energy.'
      ]],
      ['h', 'V', 'Testing Procedure'],
      ['p', 'Testing was planned in four parts. The first was a characteristic and efficiency test, in which we measured the generator’s voltage, current, and electrical energy over one hour at five valve openings, each giving a different flow rate. The second was a battery charging test, and the third an endurance test over 7–14 days to observe the LoRa node’s uptime and the lamps’ operating hours. The fourth was a tap water pressure test, comparing flow through the turbine with flow through the bypass. This paper reports the first test. The battery charging, endurance, and tap pressure tests are still under way, and their results will be reported once the observation period ends.'],
      ['p', 'The first round of analysis used design values of 8 m head, 0.5–2.5 L/s flow, and an assumed efficiency of 40%; these were later replaced with the measured results.']
    ] },
    ch4: { n: 'Chapter 4', t: 'Results and Discussion', b: [
      ['h', 'I', 'Prototype Results'],
      ['p', 'The finished system has three parts: (1) the generating unit, a mini water turbine on the reservoir outlet pipe with a bypass valve and pressure gauge; (2) a waterproof panel that houses the charge controller, battery, buck converter, and lamp relay; and (3) an ESP32-LoRa node that reads the water level sensor, the flow sensor, and the generator’s voltage and current, and sends the data to a gateway at the command center. To save energy, the node transmits every 5 minutes and stays in deep-sleep mode in between.'],
      ['fig', 'f2'],
      ['h', 'II', 'Initial Water Energy and Electrical Energy'],
      ['p', 'Table 2 gives the calculated energy of the water falling from the reservoir to the turbine over one hour at a head of 8 m, along with the electrical energy expected at the 40% design efficiency.'],
      ['tbl', 't2'],
      ['p', 'The kinetic energy of the water in the pipe is only about 0.1–3.1% of its potential energy. Almost all of the usable energy comes from the reservoir’s height, and the water’s speed in the pipe is only a passing form of that energy. Head is therefore the factor that matters most in the design, and the turbine should go at the lowest practical point below the reservoir.'],
      ['p', 'Figure 3 shows how head affects electrical power. At a 5 m head the output drops, but while water is flowing it still exceeds the average load demand (about 12.3 W) at flow rates above roughly 0.65 L/s. Since the flow is not continuous, a lower head mostly means that more hours of flow are needed each day to cover the demand. The system can still work at reservoirs that sit only modestly above the outlet.'],
      ['fig', 'f3'],
      ['h', 'III', 'Energy Conversion Efficiency'],
      ['p', 'We found the conversion efficiency from the characteristic test by comparing the measured electrical energy with the water’s potential energy in Table 2. Table 3 lists the measurements.'],
      ['tbl', 't3'],
      ['p', 'Take 1.5 L/s as an example. Over one hour, the water’s potential energy is 117.7 Wh. The generator delivered 13.1 V and 3.6 A for that hour, or 47.2 Wh, so the conversion efficiency is 47.2 / 117.7 × 100% ≈ 40.1%. The other 60% or so is lost to pipe friction, mechanical losses in the turbine, and heat in the generator. Efficiency climbs from 28.0% at 0.5 L/s to a peak of 42.0% at 2.0 L/s, then falls back to 39.0% at 2.5 L/s, once the turbine is running past its best operating point.'],
      ['h', 'IV', 'Load Energy Demand and Energy Balance'],
      ['p', 'Table 4 summarizes the daily load. The LED lamps take most of the energy, while the monitoring node needs only about 12 Wh per day. That figure is on the high side, since the node spends most of its time in deep-sleep mode.'],
      ['tbl', 't4'],
      ['p', 'Water flows only when someone is using it, so we worked out the energy balance in terms of how many hours a day the water flows, using the measured output from Table 3. As Table 5 shows, 6 hours of flow at 1.5 L/s produce about 283 Wh, just short of the 296 Wh demand; about 6.3 hours would cover it. At 2.0 L/s, about 4.5 hours of flow are enough, and 6 hours produce about 395 Wh, leaving a surplus to charge the battery.'],
      ['tbl', 't5'],
      ['p', 'The 12.8 V 50 Ah LiFePO₄ battery stores about 640 Wh, and about 512 Wh (80%) of that can be used safely. This keeps the loads running for about 1.7 days with no water flow at all, for example during a distribution outage or a spell of very low water use.'],
      ['h', 'V', 'Discussion'],
      ['p', 'The energy analysis shows that the reservoir’s height is where the energy comes from, while conversion efficiency decides how much of it becomes electricity. Efficiency could be raised by shortening the pipe, cutting down on bends, and choosing a turbine matched to the flow rate actually seen on site [8,9]. On the load side, the LoRa node needs only about 12 Wh per day and can always be supplied, while the lamps take the most. The monitoring node therefore has priority, and the lamps can be dimmed when the battery voltage runs low, as power management guidelines for energy harvesting systems recommend [3].'],
      ['p', 'The biggest difference from river-based pico-hydro, where water flows all day, is that our flow is intermittent [6,7]. Water use at the pesantren bunches up in the morning and before the daily prayers, so the battery has to bridge the gaps. The turbine also lowers the pressure at the taps [4,5]; the bypass valve is there to deal with that. The battery charging, endurance, and tap pressure tests are still running, so the system’s long-term reliability and its effect on tap pressure have yet to be confirmed by measurement.']
    ] },
    ch5: { n: 'Chapter 5', t: 'Conclusion', b: [
      ['p', 'This study shows that the water leaving the Pondok Modern Tazakka reservoir can be turned into useful electricity with a pico-hydro generator, without building any new water infrastructure. At an 8 m head and flow rates of 0.5–2.5 L/s, the water carries 39.2–196.2 Wh of energy per hour, almost all of it as potential energy; kinetic energy in the pipe accounts for only 0.1–3.1%, which confirms that head is the factor that matters most. The turbine produced 11.0–76.6 Wh of electricity per hour, a conversion efficiency of 28.0–42.0% with the best result at 2.0 L/s, and the rest of the energy was lost to friction in the pipe, turbine, and generator.'],
      ['p', 'Measured against its aims, the system worked. The lamps and the LoRa monitoring node need about 296 Wh per day, which about 4.5 hours of flow at 2.0 L/s or about 6.3 hours at 1.5 L/s can cover, and the battery keeps both loads running for about 1.7 days with no flow at all. The monitoring system can therefore run on energy taken from the very water it monitors. Two caveats remain: the efficiency is modest compared with well-designed micro-hydro plants, and the battery charging, endurance, and tap pressure tests are still under way, so long-term reliability and the effect on tap pressure have yet to be confirmed.'],
      ['p', 'Because the approach relies only on an existing gravity outflow, a low-cost turbine, and off-the-shelf electronics, it can be repeated at similar sites, such as other pesantren, schools, villages, or small water utilities that store water in an elevated reservoir far from the grid. What such a site needs is a head of a few meters and several hours of flow per day; at a lower head, such as 5 m, the system still works but needs more hours of flow to meet the same demand. Next steps are to finish the remaining tests, run the system over a longer period, compare several turbine types to raise efficiency, and develop a hybrid pico-hydro and solar system.']
    ] }
  }
},
team: {
  kicker: 'Starting line-up', title: 'The <em>Research Team</em>',
  lead: 'The six students who compiled the article, shown one by one. Each appears for six seconds.',
  label: 'Compiled by', role: 'Article compiler', inst: 'KMI Pondok Modern Tazakka',
  bio: 'Placeholder text: a short profile of this team member will be added here.',
  soon: 'Photo / video coming soon', of: 'of', list: 'Team members', stage: 'Team member stage'
},
inst: {
  kicker: 'Institution', title: 'Pondok Modern <em>Tazakka</em>', name: 'Pondok Modern Tazakka',
  sumT: 'About the institution',
  sum: 'Pondok Modern Tazakka is a pesantren (Islamic boarding school) in Bandar, Batang, Central Java. Its main program is KMI, and it also runs the madrasah ibtidaiyah MI Al-Asyraf Tazakka.',
  addrT: 'Address', addr: 'Ds. Sidayu, Kec. Bandar, Kab. Batang, Jawa Tengah 51254',
  srcT: 'Source', src: 'Official website, tazakka.or.id', srcNote: 'The summary and address come from the official website (a stored copy of the page, retrieved on 9 December 2026).',
  factsK: 'Facts from the article', factsT: 'The research site and its system',
  facts: [
    { v: 'Sidayu, Bandar, Batang', l: 'Location of the reservoir (Central Java, Indonesia)' },
    { v: 'October 2026', l: 'Time of the study' },
    { v: '8 m', l: 'Head from reservoir surface to turbine (design value)' },
    { v: '38 mm', l: 'Inner diameter of the pipe (1.5 inch)' },
    { v: '0.5–2.5 L/s', l: 'Flow rates tested' },
    { v: '12.8 V · 50 Ah', l: 'LiFePO₄ battery, about 640 Wh' }
  ],
  sysK: 'Monitored system', sysT: 'What is monitored and powered',
  sys: ['Reservoir water level (JSN-SR04T ultrasonic)', 'Flow rate (Hall-effect sensor)', 'Generator voltage and current (INA219)', 'Reservoir area lighting (2 × 10 W LED)', 'LoRa link (ESP32 + SX1276 to the gateway)', 'Command center (water level and consumption data)']
},
gal: {
  kicker: 'Gallery', title: 'Images from the <em>article</em>', lead: 'Every figure of the article, plus the institution logo from its cover.',
  all: 'All', Diagram: 'Diagram', Photo: 'Photo', Chart: 'Chart', Logo: 'Logo',
  logoCap: 'Logo of Pondok Modern Tazakka (article cover)', open: 'Open image'
},
dash: {
  kicker: 'Dashboard', title: 'Numbers you can <em>explore</em>',
  lead: 'Every value here comes from Tables 2–5, the equations of Chapter 2, or Figure 3 of the article. Hover or tap a mark to read it.',
  src: 'Source', calcK: 'Calculator', calcT: 'Energy balance calculator',
  calcLead: 'Try your own flow rate, head and hours of flow. Water energy is E<sub>p</sub> = m·g·h; electricity is that energy times the efficiency.',
  flow: 'Flow rate', head: 'Head', hours: 'Hours of flow per day', effMode: 'Efficiency',
  effMeasured: 'Measured (Table 3, interpolated)', effDesign: 'Design value (40%)', effCustom: 'Custom',
  effNote: 'Measured efficiencies were obtained at an 8 m head; at other heads they are an approximation.',
  o: { ep: 'Water potential energy per hour', ee: 'Electrical energy per hour', pw: 'Average electrical power while flowing', day: 'Electrical energy per day', dem: 'Daily demand (Table 4)', bal: 'Balance', need: 'Hours of flow needed per day', bat: 'Battery backup (512 Wh usable)' },
  ok: 'Surplus', short: 'Shortfall', enough: 'Demand covered', notEnough: 'Demand not covered',
  c1: { t: 'Water energy and electrical energy per hour', s: 'Table 2 · head 8 m, 38 mm pipe, design efficiency 40%', pot: 'Potential', kin: 'Kinetic', ele: 'Electrical (40%)', note: 'Kinetic energy is at most 3.1% of the potential energy: head matters far more than velocity.' },
  c2: { t: 'Measured conversion efficiency', s: 'Table 3 · η = E_elec / E_p', meas: 'Measured', des: 'Design (40%)', peak: 'Peak 42.0% at 2.0 L/s' },
  c3: { t: 'Electrical power versus flow rate and head', s: 'Figure 3 · power = 0.4 × ρ·g·Q·h', load: 'Average load ≈ 12.3 W', hLbl: 'Head', note: 'The 8 m line reproduces the electrical column of Table 2 (design efficiency 40%).' },
  c4: { t: 'Daily energy balance', s: 'Table 5 · measured output', dem: 'Demand 296 Wh', hoursLbl: 'h of flow per day' },
  c5: { t: 'Where the daily demand goes', s: 'Table 4', node: 'LoRa node', lamps: 'LED lamps', loss: 'Conversion losses', tot: 'Total ≈ 296 Wh/day' },
  axes: { flow: 'Flow rate (L/s)', wh: 'Energy (Wh per hour)', eff: 'Efficiency (%)', w: 'Power (W)', dwh: 'Energy (Wh per day)' }
}
});
