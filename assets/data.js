// Portfolio content — edit this file to update the site.
window.PORTFOLIO = {
  profile: {
    name: 'George Kopf V',
    role: 'Robotics & Controls',
    status: 'Princeton University · Class of 2027 · Electrical & Computer Engineering · Minor in Robotics',
    location: 'Princeton, NJ',
    intro:
      "I'm a senior in Electrical & Computer Engineering at Princeton University with a minor in Robotics, focusing on interdisciplinary robotics and controls engineering involving the electrical, mechanical, and biological. My passion is for all things that climb, swim, fly, and even orbit!",
    email: 'georgekopf5@gmail.com',
    portrait: 'media/portrait.jpg',
    phoneDisplay: '(609) 608-2119',
    phoneHref: 'tel:+16096082119',
    links: {
      linkedin: 'https://linkedin.com/in/george-kopf-v-a0b895270',
      resume: 'files/Kopf_George_Aerospace_Engineer.pdf',
    },
  },

  skillGroups: [
    {
      title: 'Controls & Autonomy',
      items: ['Optimal Control (iLQR, Partially Observable MDPs, Q Learning)', 'Trajectory Optimization', 'State Estimation, Sensor Feedback, and PID', 'Path Planning'],
    },
    {
      title: 'Robotics',
      items: ['ROS', 'LiDAR & Camera Perception', 'Mechatronics & Actuation', 'Aerospace Applications', 'Soft & Bioinspired Mechanisms'],
    },
    {
      title: 'Modeling & Tools',
      items: ['MATLAB', 'Python & Java', 'CAD (Solidworks, Fusion, NX)', 'Circuits (LTspice, Plecs, Altium, EasyEda, KiCad, Verilog)', 'Adjoint-Based Gradient Descent Optimization'],
    },
    {
      title: 'Hardware',
      items: ['Embedded C / C++', 'PCB & Power Electronics', 'Sensors & Integration', 'Bench Debugging (Oscilloscope, AFG, DMM, PLC)', 'Machining (Lathe, Mill, CNC, Additive Manufacturing)'],
    },
  ],

  projects: [
    {
      id: 'flying-fish',
      index: '01',
      title: 'Bioinspired Flying Fish RMO (In Progress)',
      summary:
        'A Robotic Model Organism (RMO) inspired by Exocotidae flying fish, able to swim in 3 DOF, actuate pectoral fins in 2 DOF, and transmit live telemetry data for experimental analysis.',
      image: 'images/flying-fish/FishOpen.jpg',
      tags: ['Bioinspired', 'Mechatronics', 'Controls', 'Custom PCB', 'CAD'],
      specs: [
        { label: 'Modes', value: 'Swim / Taxi / Glide' },
        { label: 'Components', value: 'Custom PCBs, Servo & Brushless DC Motors, 9 DoF IMU, FPC Antenna, RS-422 Communication' },
        { label: 'Microcontroller', value: 'ESP32 S3' },
      ],
      timeline: 'Feb 2026 - Present · Research project',
      role: 'Independent Work Project & Thesis',
      overview: [
        'The Exocoetidae family of flying fish is famous for its members’ fantastical ability to leap from the waves and glide vast distances. These fish engage in complex and powerful fluid interactions near the surface of the water, but these hydronamics very difficult to study using traditional natural biology methods.',
        'To investigate the physical principles behind taxiing behaviors in flying fish, we develop a robotic model organism (RMO) of a flying fish designed to replicate this hard-to-study behavior in a controlled setting. The RMO focuses heavily on body morphology to study flow dynamics, focusing on anatomical fidelity. Field data and morphological analysis of actual fish samples were used to develop an accurate representation of the flying fish. The purpose of this project is to integrate electrical design elements to improve the functionality of the RMO as a bio-relevant tool via untethering and remote-control, focusing on controllable caudal and pectoral fins for swimming and taxiing. Here, we were able to successfully integrate electrical control and demonstrate tether-less swimming at higher DoF, trading raw swimming power for precision control. The RMO has wireless connectivity and internal positional sensing, allowing accelerometer and gyroscope data to be exported from the fish onto a computer remotely teleoperating the RMO, where motor speed and sensor configurations can be controlled. The RMO can swim at up to 11 cm/s at a tail beat frequency of 2 Hz, as well as deploy pectoral fins to stabilize swimming gait and engage in turning.',
      ],
      highlights: [
        'Iterative CAD prototyping and space-limited circuit design optimize for weight and volume constraints.',
        'Servo-actuated folding pectoral fin mechanism that doubles as deployable gliding wings and actuatable swimming fins for rotational adjustment.',
        'Integrated IMU regulates control feedback loop to maintain stability.',
        'Biologically relevant morphology allows for RMO’s use as a hydronamical model of Exocotidae flying fish in swimming and taxiing.',
      ],
      milestones: [
        { phase: 'Phase 1', title: 'Biomechanics study - Feb 2026', detail: 'Studied flying-fish gait and morphology to determine design goals for RMO.' },
        { phase: 'Phase 2', title: 'Electrical integration - Mar:Apr 2026', detail: 'Designed and implemented microcontroller circuitry and custom PCB to operate the RMO remotely on battery power.' },
        { phase: 'Phase 3', title: 'Test-tank trials - May 2026', detail: 'Ran repeated swimming trials to characterize RMO swim speed and stability.' },
        { phase: 'Phase 4', title: 'Pectoral fin deployment - June:July 2026', detail: 'Designed and built deployable pectoral fins with TPU rays and silicon membranes. Servo-driven fishing line tendons actuate ray flexion.' },
        { phase: 'Phase 5', title: 'Test-tank trials - July 2026', detail: 'Ran characterization trials on swimming behavior using simple pectoral fin actuations.' },
        { phase: 'Phase 6', title: 'Waterproofing Mechanics - Sep:Oct 2026', detail: 'Earlier methods of waterproofing involved a coat of silicone-epoxy, which interfered with pectoral fin actuation at the shoulders. Redesigned the chassis to function with a sealed drybox and a flooded wetbox with open shoulder joints.' },
        { phase: 'Phase 7', title: 'Electrical Redesign - Nov:Dec 2026', detail: 'Reworking the electrical system to handle more power, switch to a brushless motor, improve sensors, and improve communications. ' },
      ], 
      reports: [
        {title: 'Spring 2026 Independent Study Report', file: 'files/Functional_Enhancement_of_a_Bio_Inspired_Flying_Fish_Robotic_Model_Organism.pdf', pages: '34 pages', size: 'PDF'  },
        {title: 'Fall 2026 Thesis Mid-Year Report', file: 'files/Fins_and_Wings__Designing_a_Bio_Inspired_Flying_Fish_Robotic_Model_Organism.pdf', pages: '31 pages', size: 'PDF' }
      ],
      
      gallery: [
        { src: 'images/flying-fish/FishDiagram.jpg', caption: 'Diagram showing the stages of flight, from swimming to taxiing to gliding. The RMO focuses on studying the swimming and taxiing stages.' },
        { src: 'images/flying-fish/FishCADPic1.png', caption: 'Solidworks CAD model of pectoral fin deployment and finning mechanism.' },
        { src: 'images/flying-fish/FishClosed.jpg', caption: 'Folding wing mechanism in the stowed swimming configuration.' },
        { src: 'images/flying-fish/FullCircuit2.jpg', caption: "First prototype's circuit schematics for PCB and hard disconnect switch using magnetic-sensitive reed switch and MOSFET." },
        { src: 'images/flying-fish/PCB_Good2.png', caption: 'First prototype\'s PCB Gerber rendering, includes feedback moderated voltage regulator and motor driver circuitry.' },
        { src: 'images/flying-fish/FishTracker.jpg', caption: 'Tracked swimming gait path at 2Hz speed.' },
        { src: 'images/flying-fish/WetboxDesign.png', caption: 'Fall 2026: Design of improved waterproofing system for the upgraded prototype, replacing the outer silicone-epoxy coating with an inner drybox and open-water pectoral joint. ' },
        { src: 'images/flying-fish/Resin1.jpg', caption: 'Resin printed fuselage is waterproof, an upgrade over the porous PLA previously used.' },
        { src: 'images/flying-fish/CADSeeThrough.png', caption: 'CAD model showing the design of upgraded prototype, with stacked circuit boards nestled in the drybox and the improved brushless motor. ' },
        { src: 'images/flying-fish/PCB_CB_Schematic.png', caption: 'New power board circuit diagram, pulling 15V down to 5V for the MCU, servos, and sensors. Heavy decoupling caps prevent voltage sag in the lines.' },
        { src: 'images/flying-fish/PCB_CB_3D.png', caption: 'Power board Gerber rendering. Note the compact form of the TPSM63606 DC/DC Converter.' },
        { src: 'images/flying-fish/PCB_XB_Schematic.png', caption: 'New logic board circuit diagram, taking 5V from the power board to run the MCU, 9-axis IMU, pectoral fin servos, and a MAX3488 transceiver translating UART to RS-422 for communication over the long tether.' },
        { src: 'images/flying-fish/PCB_XB_3D.png', caption: 'Logic board Gerber rendering. The IMU and data cable plug into the JST connectors.' },
        { src: 'images/flying-fish/PCB_XB_3D_Back.png', caption: 'Underside view of the logic board. Both servos and the PWM control for the brushless motor attach to compact pins on the underside of the PCB.' },
      ],

      videos: [  
          {
           youtubeId: 'CSTuG3WQ93k', // your YouTube video ID
           caption: 'My initial versions of the RMO had no pectoral fins but could swim effectively with the aid of a buoyant rod.',
          },
          {
           youtubeId: 'qeWnH5_I7Iw', // your YouTube video ID
           caption: 'Adjusting weight distribution and buoyancy helped the RMO swim freely on its own, although roll stability could use some improvements. ',
          },
          {
           youtubeId: 'eb-ZYu7g_Zw',
           caption: 'Rapid prototyping allowed me to quickly identify the designs best suited towards the actuation I wanted.',
          },
          {
           youtubeId: 'sYIIYmhH6aQ',
           caption: 'Dry actuation of pectoral fins demonstrates wireless controlability.',
          },
          {
           youtubeId: 'D-TbZ9wqJSA',
           caption: 'Actuation of pectoral fins to induce turning - note how the waterproofing material limits the pectoral fins\' ranges of motion. This is the first thing to fix in the next model!',
          },
      ],
    },


      {
      id: 'pocketqube-satellite',
      index: '02',
      title: 'TigerCub Satellite (In Progress)',
      summary:
        'A 5 cm-class PocketQube pico-satellite with a stacked custom-PCB avionics bus, solar power harvesting, and a novel Iridium RockBLOCK antenna.',
      image: 'images/sat/tigercub.jpg',
      tags: ['Aerospace', 'PCB', 'Power', 'RF'],
      specs: [
        { label: 'Format', value: '1P PocketQube' },
        { label: 'Downlink', value: 'Iridium Satellite Network' },
        { label: 'Microcontroller', value: 'Teensy 4.0 & ATSAMD21E18' },
      ],
      timeline: 'Fall 2026 - Spring 2027 · Student team',
      role: 'Deployable Burnwire Module, EPS firmware',
      overview: [
        'TigerCub is Princeton\'s PocketQube-class pico-satellite — a 5 cm cube that is an eigth the size of a CubeSat — built as a low-cost platform for an orbital technology demonstration. The whole spacecraft is a stack of PCBs sharing a custom PQ10 bus. I joined the project as part of Princeton\'s new class MAE 348 this semester, so work is ongoing. There are not many electrical engineers on our team, so I have been given multiple broad roles. My main role in the upcoming semester is to debug existing firmware issues with the DynOSSAT-EPS board currently being used.',
        "In order to achieve radar-visibility, our satellite needs to increase its cross sectional area. I am also designing and testing the custom PCB for the burnwire module, which involves a triple-MOSFET switch for redundancy and a nichrome wire cutter, as well as assisting with the design and soldering of our scientific payload module, BitFlipper.",
      ],
      highlights: [
        'Deployable retroreflector for crosssectional radar standards.',
        'Regulated multi-rail bus feeding the stacked avionics boards.',
        'EPS firmware that manages power modes across orbital eclipse and sunlight.',
        "BitFlipper - TigerSat's scientific payload module studying the rad hardness of a suite of commerical RAM chips.",
        'Iridium RockBLOCK antenna module for a novel downlink approach in PocketQube sats.',
      ],
      milestones: [
        { phase: 'Weeks 1-3', title: 'Deployable Retroreflector', detail: 'Designed and tested the custom PCB for a burn wire release deployable mechanism for radar cross sectional area.' },
        { phase: 'Weeks 2-6', title: 'EPS Firmware', detail: 'Repaired open-source DynOSSAT-EDU KiCAD files (copper/edge tolerancing, pad overlaps, incorrect passive part values). Worked with PCBWay support to tweak the KiCAD files to their manufacturing preferences. Updated firmware for low-power safe mode.' },
        { phase: 'Current Work', title: 'Integration Testing', detail: 'Integrating EPS with the avionics stack (onboard computing, science payload, comm systems) and validating power modes under simulated load.' },
        { phase: 'Current Work', title: 'Powerstack Inhibits', detail: "Adding MOSFET inhibits into the power stack to meet electrical safety standards during launch. Rerouting power distribution to inhibit EPS power before OBC." },
        { phase: 'Next Steps', title: 'Scientific Payload', detail: 'Finalizing design and assembling BitFlipper module.' },
      ],
      report: { title: 'Burnwire Verification Report', file: 'files/MAE_348__Burnwire_PCB_Interim_Report.pdf', pages: '26 pages', size: 'PDF' },
      gallery: [
        { src: 'images/sat/CAD1.png', caption: 'CREO Top Assembly CAD of TigerCub.' },
        { src: 'images/sat/CAD2.png', caption: 'A look into the current belly of the beast. From top to bottom are the Coms, EPS, and OBC modules.' },
        { src: 'images/sat/Candace5.1PayloadLocation.png', caption: 'Hightlighted is the payload board, to be replaced by the deployable retroreflector to meet FAA radar cross-section specifications. The burn wire mechanism must fit within its established envelope in TigerCub.' },
        { src: 'images/sat/BurnwireSim2.png', caption: 'Ideal simulation of the burn wire circuit, used to calulate power dissipated by resistive elements including the nichrome wire itself. Parallel resistors in series with the wire allow for nichrome wire output adjustment.' },
        { src: 'images/sat/BurnwirePCBSchematic2.png', caption: 'Simple burn wire PCB schematic with triple-MOSFET inhibits.' },
        { src: 'images/sat/PCBFixed.png', caption: 'PCB Layout of burn wire board.' },
        { src: 'images/sat/TestingSerup.jpg', caption: 'Verification setup of burn wire board against nylon wire at light tension. Arduino program cycles through all combinations of inhibit activation to verify functionality and safety.' },
        { src: 'images/sat/DynoSSAT.png', caption: 'PCB Layout of updated EPS board. Passive component values were adjusted, pads were reshaped for manufacturing tolerances, and some minor rerouting helped tune the EPS for our purposes.' },
        { src: 'images/sat/DynoSSAT Render.png', caption: '3D Render of updated EPS board.' },
      ],
      video: { src: 'images/sat/burnwirecutting.mp4', caption: "Testing of burn wire board against braided fishing line. Series resistance may need to be adjusted depending on thermal vacuum testing results."},
    },
    
    {
      id: 'search-rescue-robot',
      index: '03',
      title: 'Search and Rescue Robot',
      summary:
        'A Search and Rescue Robot (SaRR) designed to navigate through difficult environments and deliver a specific payload to a target. The SaRR is capable of navigating a 15 degree incline, breaching a 1 foot wall, and delivering a payload via closed loop sensor detection.',
      image: 'images/wall_breach.jpg',
      tags: ['Robotics', 'Machining', 'Sensors & Feedback', 'Teleop', 'CAD'],
      specs: [
        { label: 'Role', value: 'Electrical Lead' },
        { label: 'Components', value: 'DC CIM Motors, CAN Communication Procedures, Finite State programming, 12v Power Harness, Photoresistors & IR Distance Sensors, 3D Prints, Plastic CNC, Metal Machining' },
        { label: 'Microcontroller', value: 'Teensy 4.1' },
      ],
      timeline: 'Fall 2025 · Team project',
      role: 'Electrical Lead: Wiring, Firmware, Sensor Integration, Electrical Enclosures and Hardware',
      overview: [
        "As part of MAE 322: Mechanical Design with Professor Daniel Nosenchuck, I worked in a group of 11 people on an 8-week project to design, manufacture, and automate a Search-and-Rescue-Robot (SaRR) capable of surviving a 1-foot drop test, tracking via light, navigating a 3-foot wide ramp and chute, breaching a 1-foot high wall, and delivering a rescue payload to a randomized drop point. Our group was given broad creative freedom in the design and construction of the SaRR, allowing us to develop novel solutions to the engineering challenges posed by the course.",
        "We broke the task down into two separate robots, dividing the challenges posed by the course between the two. Inspired by pouched marsupials, MotherBot and BabyBot work as a team, allowing each subsystem to optimize for different tasks. MotherBot uses her bulk to handle the drop test and ramp, then navigates the chute, reaches over the wall, and places BabyBot safely on the other side, ready to identify the drop point and deliver the medkit. This dual design avoids compromises on durability or stability that more typically built wall-breach methods require. MotherBot protects BabyBot during the drop test using a tensioned line so the large moment is applied through the reinforced drivetrain rather than the more fragile medkit launcher mechanism.",
        "Choosing a more complex design posed a serious risk in terms of exposure to more failure points and a higher workload, but our team felt confident making the choice to move forward. With a solid project management structure and 11 hands on deck, we wanted to appropriately challenge ourselves and build a SaRR that was novel and reliable. As the only Electrical Engineer on the team, I took point on the Electrical Subteam, including the design and assembly of the full wiring harnesses for both robots and various systems issues during programming, testing, and debugging.",     
      ],
      highlights: [
        'Belt driven drivetrain with tensioners allow the 220 lb SaRR to absorb the impact of a 1 ft fall while protecting BabyBot inside.',
        'Photoresistors and distance sensors guide the robot to through a Finite State Machine based control system.',
        'Low-latency wireless teleoperation link with closed and open loop modes.',
        'Deployable BabyBot communicates with MotherBot and can be retrieved after successful task completion.',
      ],
      milestones: [
        { phase: 'Week 1–4', title: 'Machine Shop Training', detail: 'Time spent building a practice robot to teach us fundamentals of machine shop fabrication, including 3D Printing, CNC Machining, Laser Cutting, Milling, and using Lathes.' },
        { phase: 'Week 5–6', title: 'Brainstorming and Design', detail: 'Brainstorming focused on feasibility, reliability, and uniqueness. Initial designs were CADed in Creo and iterated aggressively through prototyping and failure. Our project motto was \"Fail fast and fail forward!\" We also took this time to set a semester-long timeline according to an Agile model.' },
        { phase: 'Week 7–9', title: 'Manufacturing and Redesign', detail: 'Robots were constructed from laser-cut acrylic, 3D-printed PET, welded steel, and machined aluminum using Princeton’s MAE machine shop. Manufacturing took place on a rolling basis as CAD designs were finalized, oftentimes circling back to prototyping and redesign as project needs shifted. As an Electrical Engineer, it is very unusual to get access to the machine shop, and I really enjoyed the hands on process.' },
        { phase: 'Week 8–10', title: 'Electrical and Software', detail: "Both robots used their own Teensy 4.1. Schematics, wiring harnesses, and software were built in parallel with manufacturing to enable rapid integration. Each robot had its own unique sensor arrays and power requirements." },
        { phase: 'Week 11–12', title: 'Testing and Debugging', detail: "In the last two weeks before the deadline, we hit the ground running with rapid testing and debugging. The goal was to identify and fix any issues through sheer volume of repetition, and the robots succesfully fully completed the course during testing by the final day. Some key fixes included rebuilding the pulley shaft attached to the BabyBot extension mechanism, adding spacers to the wheels to stop the belt drive from grinding into them, tuning BabyBot's payload launcher's spring tension, and integrating recalibration code into the sensor systems to allow for automated calibration at different light levels." },
      ],
      report: { title: 'Final Design Report', file: 'files/sarr_report.pdf', pages: '60 pages', size: 'PDF' },
      gallery: [
        { src: 'images/cad_design_1.png', caption: "BabyBot's final CAD design in CREO." },
        { src: 'images/wiring_diagram_1.png', caption: "MotherBot's wiring diagram drawn up in Fritzing." },
        { src: 'images/baby_electricals.jpg', caption: "BabyBot's naked wiring harness in place." },
        { src: 'images/medkitlaunch_problem.gif', caption: 'Not everything worked right on the first try! Iterative prototyping was the lifeblood of this project.' },
        { src: 'images/baby_medkit_test.gif', caption: 'Testing BabyBot\'s updated delivery mechanism.' },
        { src: 'images/motherbot_full.jpg', caption: 'MotherBot pictured hoisting BabyBot.' },
        { src: 'images/wall_test.png', caption: 'Testing and debugging the delivery mechanism were critical to minimizing failure modes.' },
        { src: 'images/sarr_hero.jpg', caption: 'Loaded SaRR on Demo Day!' },
      ],
       videos: [  
          {
           youtubeId: '_BIuc2J6lpQ', // your YouTube video ID
           caption: 'With time up and robots ready, it was time for Demo Day! Here the SaRR successfully navigates the chute.',
          },
          {
           youtubeId: 'KER3P4G4rRA', // your YouTube video ID
           caption: 'MotherBot raises BabyBot, lifts it over the wall, and safely lowers it down. Wall breach successful!',
          },
          {
           youtubeId: 'WtNiErJ64EE',
           caption: 'By identifying the light source and tracking towards it, BabyBot successfully delivers the payload to the goal target!',
          },
      ],
    },

    {
      id: 'ostraciiform-swim',
      index: '04',
      title: 'Ostraciiform Swim Gait Simulation & Optimization',
      summary:
        "A simulation study of boxfish-style ostraciiform swimming, coupling a hydrodynamic model with an Adjoint-Based Gradient Descent optimizer to find tail-beat gaits that maximize thrust efficiency.",
      image: 'images/fish/real_fish.png',
      tags: ['Simulation', 'Optimization', 'MATLAB', 'Fluid Dynamics'],
      specs: [
        { label: 'Optimization Modes', value: 'Efficiency / Thrust' },
        { label: 'Method', value: 'Fluid Model + Optimizer' },
        { label: 'System', value: 'Princeton Adroit Supercomputer Cluster' },
      ],
      timeline: 'Summer 2025 · Research Study',
      role: 'Modeling, Characterization, Analysis',
      overview: [
        "As part of the Kent State University 2025 REU Program, I worked closely with Professor Xuanhong An, using an adjoint-based gradient descent optimization algorithm to optimize the swim gait of stiff-fin Ostraciiform fish. My work focused on three areas: characterization of the algorithm, establishment of a biological baseline swim gait, and optimization tests for comparison against the baseline.",
        "The optimization algorithm is built around a custom-written CFD program. It simulates the caudal tail fin as a stiff board fixed in place as incompressible fluid is moved across it. The simulation design is twofold: choosing a simplified model allows for the supercomputer cluster to complete full depth optimization runs in a matter of hours instead of days, and the stiff fin can be easily adapted to a robotic model for physical confirmation of simulated results.",
        "The math behind the optimization algorithm is better referenced in the attached report, but to create a brief overview, a set of fourier modes have parameters which represent the amplitude and period of the pitch and heave of the fin. These discretized vorticity equations can be plugged into a 2D incompressible Navier Stokes solver and solved using gradient descent. However, our parameter had too many dimensions for traditional methods to be feasible, even with a supercomputer cluster. To combat this, an adjoint system was derived to solve for the gradient cost function. By looping through the algorithm, we continually output the gradient with respect to our pitch and heave parameters, which are reinserted into the algorithm as inputs. Eventually, we descend on a local minima (hopefully the global minima) and end the loop.",
      ],
      highlights: [
        'Reduced-order hydrodynamic model of an oscillating-tail swimmer.',
        'Optimization loop adjusting tail-beat amplitude and frequency by adjusting pitch and heave values.',
        'Swimming-efficiency objective balancing thrust against actuation energy to optimize for effieciency.',
        'Flow-field visualization to interpret the optimized gaits.',
      ],
      milestones: [
        { phase: 'Week 1-2', title: 'Understanding the Code', detail: 'Spent time studying the simluation and optimization code, the math behind the adjoint-based gradient descent algorithm, and the math involved in Navier Stokes/fluid particle dynamics.' },
        { phase: 'Week 3-5', title: 'Debugging', detail: 'Adjusted algorithm to improve run times and reduce convergence failures. Lots of minor bugs would cause the program to crash mid-run.' },
        { phase: 'Week 6-7', title: 'Characterization', detail: 'Ran large array of optimization trails under various initial paremeter conditions to characterize the effective resolution of the optimizer.' },
        { phase: 'Week 8-9', title: 'Analysis & Presentation', detail: 'Processed large volumes of data using MATLAB to create comprehensive graphs and visualizations of the vorticity fields. Presented work as one of two speakers at an interprogram REU conference.' },
      ],
      report: { title: 'Study & Results Report', file: 'files/fish_paper.pdf', pages: '13 pages', size: 'PDF' },
      gallery: [
        { src: 'images/fish/diagram.png', caption: 'Diagram of 2D simulation of the caudal fin.' },
        { src: 'images/fish/cycle.png', caption: 'Diagram of the core logic loop behind the optimization algorithm. See report for in-depth explanation of the math involed.' },
        { src: 'images/fish/fish_graphic_1.png', caption: "Example flow-field visualization and optimized drag graph. The algorithm was first run with a single fourier mode. The \"drag value\" calculated here is more accurately a measure of inefficiency. As it decreases, our fish uses less energy per stroke. Units are arbitrary. " },
        { src: 'images/fish/fish_graphic_5.png', caption: 'Inputting the results of our single fourier mode run into five fourier modes expands the depth of our optimization. We see a marked decrease in drag, although it is less impactful than the single fourier mode run was.' },
        { src: 'images/fish/fish_graphic_10.png', caption: 'At ten fourier modes, we see once again the change in drag is another order of magnitude smaller. The algorithm is close to done optimizing here, and only runs six cycles before reaching a minima and exiting.' },
        { src: 'images/fish/fish_graphic_30.png', caption: "Thirty fourier modes basically does nothing to our efficiency. The program waffles about for a few cycles before exiting, indicating the algorithm's resolution is too rough to continue to refine the optimization." },
        { src: 'images/fish/initial_conditions.png', caption: 'Initial Drag and Lift values set into the algorithm.' },
        { src: 'images/fish/conditions_FINAL.png', caption: 'Final Drag and Lift values after complete optimization. A large negative \"Drag\" represents a decrease relative to initial conditions.' },
        { src: 'images/fish/biology_compare.png', caption: "Comparison of Drag and Lift values to Coe & Gutscmidt's (2023) biological model - see report for further detail." },
      ],
      
      video: { src: 'images/fish/10FT_Vorticity_Model.mp4', caption: 'Optimized Vorticity Field Animation: Note the triple vorticies; it appears the algorithm has developed this unique swimming gait to take advantage of this trailing edge triple-vortice behavior, allowing for small increases in efficiency compared to the simpler, single-vortex gait it started out with.' },
    },
    
    {
      id: 'carlab-navigation',
      index: '05',
      title: 'CarLab: Robotics and Autonomous Systems Lab',
      summary:
        'As part of Junior design class ECE 302, this project involves autonomous controls for a sensor-equipped R/C car capable of PID speed control and autonomous line navigation.',
      image: 'images/carlab/carlab_wide.jpg',
      tags: ['Autonomy', 'PID', 'Analog Circuitry', 'PSoC'],
      specs: [
        { label: 'Role', value: 'Two Person Project Team' },
        { label: 'Components', value: 'Analog Circuit Design, Finite State programming, 9.6v & 7.4v Power Harnesses, Camera and Hall Effect sensors, PsoC Creator C & Top Level Design, XBee UART Radio Modules' },
        { label: 'Microcontroller', value: 'PSoC 5LP' },
      ],
      timeline: 'Fall 2025 · Lab project',
      role: 'Two Person Project Team,  ',
      overview: [
        "As Princeton's Junior year design class, ECE 302 is the main lab course Electrical Engineers take. Involved in the course is lots of hands-on hardware engineering and feedback controls. PSoC 5LP microcontrollers test analog logic design, and our car succesfully completed speed control and line following benchmarks. ",
        "See the attached design reports for in-depth explanation of circuit logic and signal data. ",
      ],
      highlights: [
        'PSoC Creator programming and top design heavily based in analog logic.',
        'PID control systems regulate driving speed and turning angle.',
        'Foundational hardware skills, including use of AFGs, DMMs, Oscilloscopes, and Logic Analyzers for data collection.',
      ],
      milestones: [
        { phase: 'Week 1', title: 'Voltage Regulator Board', detail: 'Built out the foundation of the car and added voltage regulator board for handling the PSoC, motors, and sensors.' },
        { phase: 'Week 2', title: 'Motor Driver Board', detail: 'Motor driver board using PSoC-driven MOSFET switching to control motor PWM.' },
        { phase: 'Week 3-4', title: 'Speed Control Software & Tuning', detail: 'Main PID control software written and manually tuned using an adjusted Ziegler–Nichols method.' },
        { phase: 'Week 5', title: 'Camera Board', detail: 'We used a PTC08 v3.3.1 camera breakout with an LM1881 video sync separator chip to break CSYNC and VSYNC signals into separate lines for PSoC.' },
        { phase: 'Week 6-7', title: 'Line Following Software & Tuning', detail: 'Integrated servo-driven steering control into a secondary PD loop. Many hours in this phase were spent debugging mysterious glitching in the camera feed that kept tripping voltage thresholds for line detection until the problem was utlimately solved with a third camera replacement.' },
      ],
      reports: [
        { title: 'PID Speed Control Report', file: 'files/Speed Control Report.pdf', pages: '15 pages', size: 'PDF' },
        { title: 'Line Following Report', file: 'files/Navigation Report.pdf', pages: '11 pages', size: 'PDF' }
      ],
      gallery: [
        { src: 'images/carlab/MotorDriverBoard.jpg', caption: 'Close up of the finalized motor driver board. The 7.2V motors run on their own battery supplied to the IRLZ44N MOSFET, with switching driven by PSoC.' },
        { src: 'images/carlab/PowerDistributionBoard.jpg', caption: 'Close up of the finalized voltage regulator board. Three voltage regulators break our 9.6V supply into a 5V rail for the camera, a 5V rail for the hall effect wheel encoder, and a 6V rail for the servo motors controlling steering.' },
        { src: 'images/carlab/SpeedControlSchematic.png', caption: 'Altium schematic of the car\'s circuit layout for speed control.' },
        { src: 'images/carlab/CameraBoardSchematic.png', caption: 'Altium schematic of camera board layout.' },
        { src: 'images/carlab/topdesign.png', caption: 'Our finalized PSoC Creator Top Design for the analog logic running speed control and line following. The core logic of line following centers around identifying regular intervals in the camera signal stream which represent new lines in an image and comparing their filtered voltage values to a threshold value between white floors and black line. See the design reports for a more in depth breakdown of the analog logic.' },
        { src: 'images/carlab/rawvid_and_csync.png', caption: 'Sample oscilloscope data, this one showing the raw video feed compared to the separated CSYNC signal by the LM1881 sync separator chip. See the design reports for more data.' },
      ],
      videos: [  
          {
             youtubeId: 'iHkwRFToN2Y', // your YouTube video ID
             caption: 'By building a wheel encoder using a hall effect sensor, we could control speed with feedback PID control.',
          },
          {
             youtubeId: 'nf9ySxd8Plg', // your YouTube video ID
             caption: 'Our line-following car succesfully completes the track with camera-based sensing, requiring speed and steering control.',
          },
      ],
    },

    
    {
      id: 'trucklab-ilqr',
      index: '06',
      title: 'TruckLab Self-Driving iLQR Algorithm',
      summary:
        'As part of ECE 346: Intelligent Robotics, we built and designed an iterative LQR trajectory optimizer for a scale R/C truck, with path planning and obstacle avoidance. ROS2 april tag localization runs a real-time localization and path planner on onboard compute.',
      image: 'images/trucklab/truck.jpg',
      tags: ['Optimal Control', 'iLQR', 'ROS2', 'Python', 'Trajectory'],
      specs: [
        { label: 'Processor', value: 'Jetson Orin Nano' },
        { label: 'Path Planner', value: 'iLQR' },
        { label: 'Software', value: 'ROS2, Python' },
        { label: 'Modes', value: 'Assistive Safety Filter / Full Self-Driving' },
      ],
      timeline: 'Spring 2026 · Optimal Controls project',
      role: 'Four Person Project Team',
      overview: [
        "Our system used two ILQR functions running concurrently. The first ILQR ran as a safety monitor. From an input, the monitor considered the human input and applied the 5D bicycle kinematics to predict the vehicle’s trajectory under human control. At the termination of a 12 step (1.2 s) dynamic trajectory simulated from the input control, the monitor would run receding horizon ILQR from the end of the trajectory. If the monitor predicted that the simulated dynamic trajectory or ILQR entered a failure state, the monitor would consider the human’s input to be unsafe, and revert to the fallback policy. See the attached report for further detail on the design of the fallback policy, goalpost positioning, safety filter design, and ROS node architecture.",
      ],
      highlights: [
        'iLQR optimizer over the simple truck kinematic model.',
        'Can drive autonomously or act as a safety-filter for manual driving.',
        'Prevents obstacle collisions and road line violations.',
        'ROS2 architecture localizes the truck, runs simulations, and handles the burden of the running logic.',
      ],
      milestones: [
        { phase: 'Week 1', title: 'ROS2 Setup', detail: 'Established ROS2 on the Jetson with localization via april tags and node architecture.' },
        { phase: 'Week 2', title: 'iLQR Solver', detail: 'Implemented the iterative LQR optimizer with physics-based models of the car and track.' },
        { phase: 'Week 3-4', title: 'Safety Filter', detail: 'Built two-layer iLQR safety filter with safety monitor on layer one and fallback policy on layer two.' },
        { phase: 'Week 5', title: 'Tuning', detail: 'Verified maneuvers in simulation and deployed them on the TruckLab scale truck. Tuned the algorithm\'s physical models and safety gains.' },
      ],
      report: { title: 'Project Report', file: 'files/ECE346 Report.pdf', pages: '9 pages', size: 'PDF' },
      gallery: [
        { src: 'images/trucklab/ilqr diagram.png', caption: 'iLQR logic loop diagram. Note the sequencing of the forward pass line search and backwards pass policy calculation.' },
        { src: 'images/trucklab/ros nodes architecture.png', caption: 'ROS2 nodes architecture. The safety filter node acts as the core of the logic block, using branch nodes to localize the track, predict system dynamics, and estimate actuation error.' },
      ],
      videos: [  
          {
             youtubeId: 'RCPHTLpMS2Y', // your YouTube video ID
             caption: 'The second-layer iLQR algorithm works as an effective self-driving algorithm without obstacles on the track.',
          },
          {
             youtubeId: '7VjDNxjxyCo', // your YouTube video ID
             caption: 'ROS2 graphic demonstrating the safety filter algorithm taking over during manual driving to slam the brakes before a collision in the forward reachable horizon becomes unavoidable.',
          },
          {
             youtubeId: 'm-QncJ7ivXQ', // your YouTube video ID
             caption: 'Another example of the safety filter. Here it succesfully takes control, steers around an obstacle, then hands control to the driver. When the unavoidable three-block wall enters the forward reachable horizon, the safety filter slams the brakes.',
          },
          {
             youtubeId: '7KZxNe5Iyiw', // your YouTube video ID
             caption: 'Our full self-driving ILQR algorithm attempts to drive around the obstacle. It\'s a little tentative to leave the roadlines, but eventually makes the decision to drive over the lines and around obstacle.',
          },
      ],  
    },

    {
      id: 'programmable-lightsaber',
      index: '07',
      title: 'Programmable Lightsaber',
      summary:
        'A programmable LED lightsaber with an addressable RGB blade, motion-reactive sound and lighting effects driven by an IMU, and a machined aluminum hilt.',
      image: 'images/lightsaber/lightsaber.png',
      tags: ['Embedded C', 'PID Controls', 'IMU', 'Audio'],
      specs: [
        { label: 'Role', value: 'Two Person Project Team' },
        { label: 'Components', value: 'Breadboard Circuit Design, Feedback Controls, Reactive to swinging and clashing, UART-controlled audio DFPlayer' },
        { label: 'Microcontroller', value: 'Arduino Nano' },
      ],
      timeline: 'Fall 2025 · Lab project',
      role: 'Two Person Project Team,  ',
      overview: [
        "As Princeton's Junior year design class, ECE 302 is the main lab course Electrical Engineers take. Involved in the course is a final project of our own choosing. My partner and I decided to build a programmable lightsaber.",
        'The lightsaber boasts an addressable RGB LED strip which lights the blade with animated ignite, retract, and clash effects. An onboard, pre-offset IMU makes the light and sound react to swings and clashes in real-time.',
        "The passive flickering of the blade is driven by a sinoidal feedback algorithm based on the average swing speed.",
        'I designed the electronics, wrote the firmware for the LED animations and motion detection, and machined the aluminum hilt to house the battery, board, and speaker.',
        "See the attached design reports for in-depth explanation of circuit logic, breadboard communication protocols, and signal data. ",
      ],
      highlights: [
        'Addressable RGB blade with animated ignite, retract, flicker, and clash effects.',
        'IMU-driven motion detection triggering swing and clash sound/light effects.',
        'Onboard audio playback synchronized to blade state.',
        'Machined aluminum hilt fully housing the battery, MCU, speaker, and other circuitry.',
      ],
      milestones: [
        { phase: 'Week 1', title: 'Electronics', detail: 'Selected the MCU, LED strip, IMU, and audio parts and prototyped the critical circuits.' },
        { phase: 'Week 1-2', title: 'Fabrication and Construction', detail: 'Machined the aluminum hilt and integrated the electronics into the assembly. Assembled the final circuit.' },
        { phase: 'Week 2', title: 'Blade firmware', detail: 'Wrote the addressable-LED animations for ignite, retract, and idle flicker.' },
        { phase: 'Week 4', title: 'Motion effects', detail: 'Added and tuned IMU-based swing and clash detection driving synchronized light and sound.' },
      ],
      report: { title: 'Project Report', file: 'files/lightsaber.pdf', pages: '17 pages', size: 'PDF' },
      gallery: [
        { src: 'images/lightsaber/lightsaber schematic.png', caption: 'Fritzing schematic of the final design. The large cap on the audo player stopped voltage sag from the LEDs from affecting the audio quality.' },
        { src: 'images/lightsaber/IMU communication oscope.png', caption: 'Oscope signal data from the IMU\'s I2C communication while playing audio. See the report for more detailed signal data and analysis.' },
        { src: 'images/lightsaber/lightsaber swinging data.png', caption: 'IMU data used to characterize swinging motions.' },
        { src: 'images/lightsaber/lightsaber striking data.png', caption: 'IMU data used to characterize striking motions. This allowed us to tune the audio effects based on swing speed thresholds.' },
      ],
    videos: [  
          {
             youtubeId: 'J2BTiwhTlY4', // your YouTube video ID
             caption: 'The internals of the lightsaber\'s circuitry.',
          },
          {
             youtubeId: 'ewV28aPC_g0', // your YouTube video ID
             caption: 'Ryan showing off the completed saber!',
          },
      ],   
    },

    
    {
      id: 'origami-swimmer',
      index: '08',
      title: 'Bioinspired Origami Swimmer',
      summary:
        'A soft aquatic robot using an origami-folded Kresling structure that expands and contracts, translating rotational actuation into linear motion, exploring compliant folding mechanisms for underwater propulsion.',
      image: 'images/origami/robot_compact.jpg',
      tags: ['Soft Robotics', 'Origami', 'Novel Mechanism', 'Prototyping'],
      specs: [
        { label: 'Role', value: 'Four Person Project Team' },
        { label: 'Structure', value: 'Kresling Origami Metamaterial' },
        { label: 'Actuation', value: 'Rotational to Linear Transfer' },
        { label: 'Microcontroller', value: 'Arduino Nano' },
      ],
      timeline: 'Fall 2025 · Lab project',
      role: 'Mechanism & Electrical design, testing, simulation',
      overview: [
        "As part of CEE 345: Origami Engineering with Professor Glaucio Paulino, I worked in a group of 4 people on an 3-week project to create an engineering project utilizing the unique toolkit provided by origami structures. Our project ended up being the design and construction of a bioinspired swimmer. The salp (salpidae) is a gelatinous marine invertebrate related to jellyfish. They move through the water using a propulsion system where they contract and relax muscle bands that ring their bodies. Inspired by these creatures, our project aimed to replicate this kind of movement with the bistable snapping of Kresling tubes to create an efficient model water propulsion system for robotic applications.",
        "My main focus was on building the electrical actuation. However, in such a small group we naturally ended up working together heavily, and my component was completed rather quickly, leaving me to overlap on mechanical prototyping of the shaft, origami materials testing, and simulation software work.",
      ],
      highlights: [
        'Origami crease patterns that convert rotational actuation into volume change, causing a propulsive swimming stroke.',
        'Compliant origami structure uses Kresling geometry as a mechanical metamaterial.',
        'Kresling simulation and volume tracking software.',
      ],
      milestones: [
        { phase: 'Week 1', title: 'Robot Design', detail: 'Designed candidate Kresling actuation methods.' },
        { phase: 'Week 2', title: 'Materials Prototyping', detail: 'Prototyped materials for Kresling construction.' },
        { phase: 'Week 2-3', title: 'Actuation', detail: 'Built arduino-driven servo actuator and 3D printed body components.' },
        { phase: 'Week 4', title: 'Assembly and Testing', detail: 'Assembled final product and tested functionality.' },
      ],
      reports: [
        { title: 'Project Poster', file: 'images/origami/CEE 345 Final Poster.pptx.pdf', pages: 'Poster', size: 'PDF' },
        { title: 'Project Report', file: 'files/CEE 345 Final Report.pdf', pages: '22 pages', size: 'PDF' },
      ],
      
      gallery: [
        { src: 'images/origami/OrigamiDesign.png', caption: "Initial sketch designs of our origami swimmer. The Kresling structure translates rotational motion into linear extension (and a subsequent increase in volume)." },
        { src: 'images/origami/OrigamiVolume.png', caption: "We built a program to generate volume simulations of the Kresling structure as it actuated, allowing us to calculate water displacement with each stroke." },
        { src: 'images/origami/salp_cad.png', caption: "CAD model of the robot." },
        { src: 'images/origami/OrigamiMold.png', caption: "Testing different materials for our Kresling structure. We ultimately decided even the stiffest silicones didn't have the structural integrity to replicate the Kresling's bistable nature." },
        { src: 'images/origami/lasercut.jpg', caption: 'Lasercutting the Kresling creaselines into PETG sheets for ease of folding.' },
        { src: 'images/origami/kreslings.jpg', caption: "Updated Kresling prototypes from various thicknesses of PETG sheet (in order: 0.0075, 0.005, 0.001 in). We ultimately decided the 0.005 in sheet was the best, as it was important for the servo motor to have enough torque to actuate the Kresling structure between its two bistable states."},
        { src: 'images/origami/robot_compact.jpg', caption: 'Compacted configuration of the robot (smaller volume).' },
        { src: 'images/origami/robot_expanded.jpg', caption: "Expanded configuration of the robot (larger volume)." },
      ],
      video: { src: 'images/origami/kresling_vid.mp4', caption: 'Kresling structure folding example' },
    },


    
  ],
}
