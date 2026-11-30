// ---------------------------------------------------------------------------
// This is the only file you need to edit to fill in the site.
// One fish is generated per entry in PROJECTS.
// ---------------------------------------------------------------------------

window.SITE = {
  name: "Arvin Islam-Gomes",
  role: "Computer engineer, University of Notre Dame",
  // Your photo. Until this file exists, the frame shows your initials instead.
  photo: "assets/profile.jpg",
  about: [
    "I just finished a B.S. in Computer Engineering at Notre Dame (May 2026) with a minor in Engineering Corporate Practice, and I am finishing a Master's in Computer Science and Engineering in December 2026. I work at the hardware–software boundary: SystemVerilog and RISC-V SoCs, RTL-to-GDSII, embedded systems, and signal processing.",
    "I am a research assistant on Google-funded TPU research at Notre Dame, working on fault-aware machine learning for TPUs and edge devices. I built a crater-detection orbiter, where a Raspberry Pi 5 and Hailo-8 classify Mars landmarks as a camera scans a terrain map, and I train its model on Cloud TPUs with TorchTPU while injecting faults to study silent data corruption. I also help develop Google-supported coursework on fault-aware ML and TA Intro to Computing for EE majors. I care about digital electronics, satellite systems, and robotics in space.",
  ],
  contact: [
    { label: "email", text: "aislamg2@nd.edu", href: "mailto:aislamg2@nd.edu", or: { text: "aislamgomes04@gmail.com", href: "mailto:aislamgomes04@gmail.com" } },
    { label: "github", text: "github.com/a1tempo", href: "https://github.com/a1tempo" },
    { label: "linkedin", text: "linkedin.com/in/arvin-islam-gomes-atemp", href: "https://www.linkedin.com/in/arvin-islam-gomes-atemp" },
    // When you replace assets/resume.pdf, change the date after ?v= so browsers
    // fetch the new file instead of showing a saved copy of the old one.
    { label: "resume", text: "Resume (PDF)", href: "assets/resume.pdf?v=2026-11-30b" },
  ],
};

// Fields:
//   slug         used in the URL (project.html?p=slug); letters, numbers, dashes
//   title        shown in the fish's bubble and at the top of the subpage
//   tagline      one line under the title
//   description  array of paragraphs
//   start        when it began, as "YYYY-MM" (for example "2026-01")
// Optional:
//   end          when it finished, as "YYYY-MM"; leave it out to show "Present"
//   listLast     true to keep it at the bottom of the list, whatever its dates
//   role, stack (array), links (array of {label, href}),
//   facts        more rows for the info box (array of {label, value})
//   stats        headline numbers (array of {value, label})
//   diagram      an ASCII drawing ({title, text})
//   sections     more boxes after the README (array of {title, paragraphs, items, images,
//                wide}); wide shows one image per row, for charts
//   images (array of {src, alt, caption}), code ({title, text})
window.PROJECTS = [
  {
    slug: "ascii-pond-portfolio",
    listLast: true,
    title: "ASCII_Pond_Portfolio",
    tagline: "This site: a terminal-style portfolio over a koi pond drawn entirely in characters, where every koi is a project.",
    start: "2026-11",
    role: "Design and development",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Canvas 2D",
      "GitHub Pages"
    ],
    links: [
      {
        label: "live site",
        href: "https://a1tempo.github.io/"
      },
      {
        label: "source on GitHub",
        href: "https://github.com/a1tempo/a1tempo.github.io"
      }
    ],
    stats: [
      {
        value: "0",
        label: "dependencies or build steps"
      },
      {
        value: "60 fps",
        label: "target frame rate"
      },
      {
        value: "8",
        label: "characters shade everything"
      },
      {
        value: "6",
        label: "koi coats"
      },
      {
        value: "1",
        label: "file holds all the content"
      },
      {
        value: "~4,100",
        label: "lines of code"
      }
    ],
    description: [
      "A personal portfolio built as a living ASCII scene. It opens with a TEMPO intro and a terminal-style home page, and scrolling down reveals a koi pond with one fish per project. Hovering over a koi stops it and shows the project's name and dates, and clicking it opens the project's page.",
      "Everything in the pond is drawn with eight characters, from a space to @, in a few muted colours. The site is plain HTML, CSS and JavaScript with no libraries and no build step, so GitHub Pages serves the files as they are."
    ],
    diagram: {
      title: "how the site fits together",
      text: "+------------------------- index.html -------------------------+\n|                                                              |\n| TEMPO intro           canvas, plays once per visit           |\n| home                  whoami, about, contact, photo          |\n|         |  scroll                                            |\n|         v                                                    |\n| pond, on stacked canvases:                                   |\n|   floor    pebbles and swaying weed          slow layer      |\n|   water    waves, ripples, rain, light       every frame     |\n|   art      koi, lily pads, flowers           every frame     |\n|   shore    bank, stones and reeds            drawn once      |\n|   links    one <a> per koi, for keyboards and screen readers |\n|                                                              |\n+--------------------------------------------------------------+\n         |  click a koi\n         v\n  project.html?p=slug       built from js/content.js"
    },
    sections: [
      {
        title: "the koi",
        items: [
          "Each koi is a chain of points that bends as it swims. Its body is sampled into a character grid, where denser characters shade the middle of the body and the tail trails through each turn.",
          "Six coats based on real varieties: Kohaku, Tancho, Sanke, Ogon, Showa and Asagi.",
          "They swim in moods (thrust, glide, rest and dart), sink and surface, and now and then two of them circle each other.",
          "Hovering over a koi stops it, makes it glow and shows a card with the project's name and dates. On a phone, the first tap shows the card and the second opens the page."
        ],
        images: [
          {
            src: "assets/portfolio/pond.webp",
            alt: "The pond: ASCII koi, lily pads and stones on navy water, with the list of projects in the corner.",
            caption: "The pond, with the project list in the corner."
          },
          {
            src: "assets/portfolio/koi-card.webp",
            alt: "A glowing koi with a card above it showing Blackjack_Accelerator, started Aug 2026, finished Dec 2026.",
            caption: "Hovering over a koi shows its project's card."
          }
        ]
      },
      {
        title: "the water",
        items: [
          "A height-field simulation on a coarse grid: every patch is pulled toward its neighbours' height, so ripples spread, cross and fade.",
          "Clicking the water drops a ripple, and light rain falls in showers, with drops of different sizes.",
          "The bank and lily pads are solid, so waves reflect off them, and the water beside them absorbs most of a wave so the reflections stay soft.",
          "Lily pads float on springs with drag. Waves push and tilt them, and they settle back without bouncing.",
          "A faint web of light drifts across the water and bends where the waves are.",
          "The pond is seen from about 35° off straight down: round shapes are drawn 80% as tall as they are wide, and the far side 15% smaller."
        ]
      },
      {
        title: "keeping it at 60 fps",
        items: [
          "Each character is drawn once into a sprite sheet, then copied into place, which is much faster than drawing text every frame.",
          "The scene is split across stacked canvases, so the shore is drawn once and only the moving layers are redrawn.",
          "The wave simulation sleeps when the water is flat and only wakes for a new ripple or raindrop.",
          "Frames are paced to a steady 60 fps. On a slow device the pond turns off its least visible details one step at a time.",
          "Adding ?fps to the address shows the frame rate, the work per frame and the current quality level."
        ]
      },
      {
        title: "the rest of the site",
        items: [
          "A TEMPO intro, with letters built from changing characters and an ASCII loading bar. It plays once per visit.",
          "A terminal-style home page, with commands like whoami and cat about.txt, contact icons and a photo with a glowing frame.",
          "Project pages built from a single content file, sorted newest first, with outlined sections, diagrams, image galleries and the project's own koi swimming in the header.",
          "The layout scales from phones to ultrawide monitors."
        ],
        images: [
          {
            src: "assets/portfolio/intro.webp",
            alt: "Three frames of the intro: an ASCII letter forming above a loading bar at 53% and 79%, then the TEMPO logo.",
            caption: "The intro: letters form from characters, then the TEMPO logo."
          },
          {
            src: "assets/portfolio/home.webp",
            alt: "The home page: terminal-style about and contact text on the left, a round photo on the right.",
            caption: "The home page."
          },
          {
            src: "assets/portfolio/project-page.webp",
            alt: "A project page with outlined README, info and results sections and a block diagram.",
            caption: "A project page."
          },
          {
            src: "assets/portfolio/phone.webp",
            alt: "The home page and the pond side by side at phone size.",
            caption: "On a phone."
          }
        ]
      },
      {
        title: "accessibility",
        items: [
          "Every koi is a real link with a label, so the pond works with a keyboard and a screen reader. Keyboard focus shows the same card as hovering.",
          "The corner list links to every project, so nothing depends on catching a fish.",
          "With reduced motion turned on, the intro is skipped and the animation is calmer."
        ]
      }
    ],
    code: {
      title: "the water, one step",
      text: "// js/pond.js: one step of the water. Each 7-pixel patch\n// is pulled toward its neighbours, so waves travel.\n\nfor (let row = 1; row < rows - 1; row++) {\n  const end = row * cols + cols - 1;\n  for (let i = row * cols + 1; i < end; i++) {\n    if (solid[i]) continue;        // bank and pads reflect\n    const pull = height[i - 1] + height[i + 1]\n      + height[i - cols] + height[i + cols]\n      - 4 * height[i];\n    speed[i] = (speed[i] + pull * WAVE_PULL) * calm[i];\n  }\n}\nfor (let i = 0; i < height.length; i++) {\n  height[i] += speed[i];\n}\n\n// Once the water is flat, stop until the next touch.\nif (largest < 0.002 && !bobbing.length) {\n  wavesMoving = false;\n}"
    }
  },
  {
    slug: "blackjack-accelerator",
    title: "Blackjack_Accelerator",
    tagline: "A blackjack engine in hardware: a memory-mapped accelerator on a 5-stage RISC-V SoC, taken from SystemVerilog to a routed Intel 16 nm layout at 500 MHz.",
    start: "2026-08",
    end: "2026-12",
    role: "Solo: RTL, verification, synthesis, place and route",
    facts: [
      {
        label: "course",
        value: "CSE 60762 Advanced SoC Design, University of Notre Dame"
      }
    ],
    stack: [
      "SystemVerilog",
      "RISC-V",
      "Verilator",
      "Cadence Xcelium",
      "Cadence Genus",
      "Cadence Innovus",
      "Intel 16 nm",
      "Python"
    ],
    stats: [
      { value: "500 MHz", label: "clock, post-route" },
      { value: "+70.2 ps", label: "worst slack (WNS)" },
      { value: "0", label: "DRC violations" },
      { value: "62.4 mW", label: "SoC power" },
      { value: "1,157 µm²", label: "accelerator, 1.9% of chip" },
      { value: "~85", label: "cycles per deal" },
    ],
    description: [
      "A memory-mapped peripheral that takes three blackjack jobs off a 5-stage RISC-V core: dealing cards with running hand math, Hi-Lo card counting, and live deck statistics. The CPU starts every operation with an APB store and reads every result with an APB load. The accelerator never acts on its own.",
      "I built it alone, from RTL through verification to a routed layout in Intel 16 nm. The full SoC closes timing at 500 MHz with +70.2 ps of slack, 0 DRC violations and 62.4 mW, and the accelerator itself takes 1,157 µm², under 2% of the chip."
    ],
    diagram: {
      title: "block diagram",
      text: "+------------------------ final_soc -------------------------+\n|                                                            |\n| boot ROM ---> 5-stage RISC-V core (core_wrapper)           |\n|                      | sw / lw                             |\n|                      v                                     |\n|                 APB bridge          ACCEL_BASE 0x5000_0000 |\n|                      |                                     |\n+------------------------------------------------------------+\n                      |\n                      v\n+------------------ blackjack accelerator -------------------+\n|                                                            |\n| register file   CONTROL  STATUS  LFSR_SEED  DECK_CONFIG    |\n|       |                                                    |\n|       v                                                    |\n| top FSM   IDLE -> DEAL -> UPDATE -> STATS -> DONE          |\n|       |                                                    |\n|       +--> game engine    16-bit LFSR, card decode,        |\n|       |                   hand total + ace fixup           |\n|       +--> card counter   Hi-Lo running count              |\n|       +--> deck stats     13 rank counters, cards dealt,   |\n|                           1 divider x 5 (stats sub-FSM)    |\n|                                                            |\n| read mux --> APB          done_o / busy_o --> SoC          |\n+------------------------------------------------------------+"
    },
    sections: [
      {
        title: "how a deal works",
        paragraphs: [
          "Each deal request walks the top FSM through IDLE -> DEAL -> UPDATE -> STATS -> DONE, about 85 cycles in all:"
        ],
        items: [
          "DEAL: a 16-bit Fibonacci LFSR (taps 16, 15, 13, 4) shifts once, and its low four bits become a card from ace to king.",
          "UPDATE: the card is added to the hand, and while the total is over 21 with an ace still counted as 11, that ace drops to 1. The Hi-Lo count moves +1 for 2-6, 0 for 7-9 and -1 for tens and aces, and the card's rank counter goes up.",
          "STATS: a 12-state sub-FSM runs one 16-bit restoring divider five times, about 80 cycles, to get the decks remaining, the true count, and the share of high cards, low cards and aces left in the shoe.",
          "DONE: done_o pulses for one cycle and the sticky STATUS.done bit is set for the CPU to poll."
        ]
      },
      {
        title: "design decisions",
        items: [
          "One divider, used five times in a row. Five dividers would cost about five times the area and gain nothing, because the CPU polls between deals anyway.",
          "One deal per store. The SoC's APB bridge can hold a write for several cycles, which would restart a deal partway through. An edge detect on the access phase sets a pending bit once per sw, and the FSM consumes it as it leaves IDLE.",
          "A done flag that can't be missed: busy_o while working, a one-cycle done_o pulse, and a sticky STATUS.done bit that clears when the CPU reads it.",
          "The card count survives hand resets. Only a separate reshuffle command clears it, so a session can run over many hands.",
          "A one-cycle dealer: three of the sixteen 4-bit LFSR codes are folded into valid ranks, a slight bias in exchange for simple logic.",
          "The planned basic-strategy advisor moved from hardware to the testbench. In hardware it would have added decode area without changing what the demo does."
        ]
      },
      {
        title: "a bug from bring-up",
        paragraphs: [
          "The divider's divisor was first driven combinationally from the sub-FSM's DIV state, so it fell back to 0 one cycle after each division started. Latching it on the start cycle fixed it, and the results then matched a Python golden model."
        ]
      },
      {
        title: "verification",
        items: [
          "make test: a direct-APB unit testbench with three scenarios: a normal hand, an ace-heavy hand that forces a leading ace, and a 4-deck shoe reconfiguration.",
          "make test-cpu: the CPU runs the boot ROM and drives the accelerator with real sw and lw instructions, exercising the pipeline's load-use stall, forwarding and branch resolution. It ends with a hand total of 27, 3 cards dealt, a running count of -2 and a bust, matching the direct-APB run with the same seed.",
          "make play-simple and make play-basic: 20 dealer-versus-player hands, with each bet sized from the true count the chip reports.",
          "Simulated in Verilator and Cadence Xcelium, with a Python golden model of the LFSR and hand math."
        ]
      },
      {
        title: "physical design",
        items: [
          "Synthesis in Cadence Genus: 65,377 cells and +16.7 ps of slack at 500 MHz, with no unmapped cells.",
          "Floorplan, placement, clock tree and routing in Cadence Innovus: +70.2 ps of slack, 0 ps total negative slack and 0 DRC violations after routing, in 61,209 µm².",
          "Clock tree: 383 buffers driving 34,952 flip-flops, with a maximum insertion delay of 0.30 ns.",
          "Critical path after routing: the bus readback, from the accelerator's address register through its read mux into the CPU's MEM/WB register. Before placement it was the EX-stage adder.",
          "Power: 62.4 mW, about 71% in flip-flops and 23% in the clock network.",
          "Area: about 82% is flip-flops, because the CPU's register file and RAM are built from them. The accelerator is 1.9% of the chip.",
        ],
        images: [
          {
            src: "assets/blackjack-layout.webp",
            alt: "The routed final_soc die in Cadence Innovus: dense rows of standard cells and metal routing filling a square core.",
            caption: "The full SoC after routing, in Cadence Innovus. Click to open it full size."
          }
        ]
      },
      {
        title: "what I'd improve",
        items: [
          "Clock skew: worst-case skew across the tree is 215 ps, over the 50 ps target. Timing still closes, because Innovus spreads latency where it helps slack, but a tighter tree would leave more margin.",
          "Randomized, coverage-driven tests, with the Python model checked automatically on every run instead of only during bring-up.",
          "A custom RISC-V instruction to start a deal, instead of memory-mapped registers.",
          "Timing across more corners, and experiments with different cell choices to trade area against speed."
        ]
      }
    ],
    code: {
      title: "register map and poll loop",
      text: "ACCEL_BASE = 0x5000_0000\n\n0x00  CONTROL      W  bit0 deal, bit1 reset hand, bit2 reshuffle\n0x04  STATUS       R  bit0 busy, bit1 done (sticky), bit2 bust,\n                      bit3 blackjack, bit4 hand active\n0x08  LFSR_SEED    W  nonzero seed, loaded before the first deal\n0x10  HAND_TOTAL   R  hand total after ace fixup\n0x14  LAST_CARD    R  rank of the last card, 1 = A ... 13 = K\n0x18  CARD_COUNT   R  cards dealt this hand\n0x20  RUNNING_CT   R  Hi-Lo running count, signed\n0x24  DECK_CONFIG  W  number of decks, 1..8\n0x28  CARDS_DEALT  R  cards dealt since the last reshuffle\n0x2C  TRUE_COUNT   R  running count / decks remaining\n0x30  HIGH_PCT     R  % of remaining cards that are 10..K\n0x34  LOW_PCT      R  % of remaining cards that are 2..6\n0x38  ACE_PCT      R  % of remaining cards that are aces\n\n# deal a card, then wait for it\n    sw    <bits>, CONTROL     # start the deal\n1:  lw    t0, STATUS          # poll\n    andi  t0, t0, 2           # done bit\n    beq   t0, x0, 1b          # spin until set\n                              # (reading STATUS clears done)"
    }
  },
  {
    slug: "auto-guitar-tuner",
    title: "Auto_Guitar_Tuner",
    tagline: "A Raspberry Pi device that listens to each guitar string and turns the tuning peg with a stepper motor until the string is in tune.",
    start: "2025-09",
    end: "2025-12",
    role: "Product design, mechanical design and 3D printing, UI design, electronics hardware",
    facts: [
      {
        label: "team",
        value: "with Luke Guenthner and Malik Mashigo"
      },
      {
        label: "course",
        value: "CSE 40522 Capstone Design, University of Notre Dame"
      }
    ],
    stack: [
      "Python",
      "NumPy",
      "SciPy",
      "Raspberry Pi 3 B+",
      "NEMA 17 + A4988",
      "SolidWorks",
      "3D printing"
    ],
    links: [
      {
        label: "source on GitHub",
        href: "https://github.com/a1tempo/guitarTuner"
      }
    ],
    stats: [
      {
        value: "6",
        label: "strings, tuned in order"
      },
      {
        value: "±6¢",
        label: "in-tune window"
      },
      {
        value: "82–330 Hz",
        label: "low E to high E"
      },
      {
        value: "16 kHz",
        label: "audio sample rate"
      },
      {
        value: "3",
        label: "coupler designs"
      },
      {
        value: "3",
        label: "people on the team"
      }
    ],
    description: [
      "A device that tunes a guitar by itself. It tells you which peg to put it on, you pluck the string, and a microphone picks up the note. A Raspberry Pi works out how far the string is from its target in cents, and a stepper motor turns the peg until the string is within ±6 cents. Then it moves on to the next string.",
      "This was a Fall 2025 capstone project for a team of three. I led product design, the mechanical design of the 3D-printed peg couplers, the user interface design and the electronics hardware. Luke led the tuning and motor-control software, and Malik led the display software and hardware integration."
    ],
    diagram: {
      title: "how it tunes",
      text: "+------------------------- tuning loop --------------------------+\n|                                                                |\n| 1. show the next string to tune     E2 A2 D3 G3 B3 E4          |\n| 2. listen             microphone, 16 kHz audio                 |\n| 3. find the pitch     autocorrelation -> parabola fit -> Hz    |\n| 4. compare            cents = 1200 * log2(f / target)          |\n|                                                                |\n|      flat   ->  turn the peg counter-clockwise  ->  back to 2  |\n|      sharp  ->  turn the peg clockwise          ->  back to 2  |\n|      within +/-6 cents  ->  stop the motor                     |\n|                                                                |\n| 5. next string        back to 1; after high E, \"complete\"      |\n|                                                                |\n+----------------------------------------------------------------+"
    },
    sections: [
      {
        title: "the peg coupler",
        paragraphs: [
          "The coupler is the part that grips the tuning peg and turns it. Pegs come in different shapes and sizes, so it has to slide on without the peg being lined up exactly, grip it in both directions, and stay clear of the pegs next to it. I sketched, modelled and printed each version."
        ],
        items: [
          "Concepts: a four-pronged grip, a plain peg socket and a two-pronged slot, compared for fit and grip.",
          "V1: a rounded rectangular socket on a shaft, sized around the peg's flat wing.",
          "V2: a cross-shaped socket that takes the peg at more angles.",
          "V3: a slotted cylinder, from the two-pronged idea, that slides over the peg's wing.",
          "Final parts: the V3 coupler with a hex-shaped adapter, printed and tested on the motor and on both an electric and an acoustic guitar."
        ],
        images: [
          {
            src: "assets/guitar-tuner/coupler-sketch.webp",
            alt: "Hand sketch of the four-pronged coupler concept from the side and the front.",
            caption: "Concept sketch: the four-pronged coupler, side and front views."
          },
          {
            src: "assets/guitar-tuner/coupler-v1.webp",
            alt: "CAD render of the V1 coupler: a rounded rectangular socket on a round shaft.",
            caption: "V1: a rectangular socket on a shaft."
          },
          {
            src: "assets/guitar-tuner/coupler-v2.webp",
            alt: "CAD render of the V2 coupler: a cross-shaped socket seen from the open end.",
            caption: "V2: a cross-shaped socket."
          },
          {
            src: "assets/guitar-tuner/coupler-v3.webp",
            alt: "CAD render of the V3 coupler: a blue slotted cylinder.",
            caption: "V3: a slotted cylinder."
          },
          {
            src: "assets/guitar-tuner/coupler-final.webp",
            alt: "CAD render of the hex-shaped adapter with a round bore.",
            caption: "The hex-shaped adapter."
          },
          {
            src: "assets/guitar-tuner/coupler-on-motor.webp",
            alt: "The printed blue V3 coupler mounted on a NEMA 17 stepper motor.",
            caption: "The printed coupler on the NEMA 17 motor."
          },
          {
            src: "assets/guitar-tuner/coupler-electric.webp",
            alt: "The motor and coupler fitted to a tuning peg on an electric guitar headstock.",
            caption: "On an electric guitar, with all six pegs on one side."
          },
          {
            src: "assets/guitar-tuner/coupler-acoustic.webp",
            alt: "The motor and coupler fitted to a tuning peg on an acoustic guitar headstock.",
            caption: "On an acoustic guitar, with three pegs per side."
          }
        ]
      },
      {
        title: "pitch detection",
        paragraphs: [
          "The tuner's software runs in Python on the Pi. Luke led this part. It has to find the true note of a plucked string, whose harmonics can fool a simple frequency peak."
        ],
        items: [
          "Audio capture: the microphone is sampled at 16 kHz in short frames, and quiet frames are skipped.",
          "Autocorrelation: comparing the signal with shifted copies of itself gives the string's vibration period.",
          "Period search: only periods possible for the chosen string are considered, and the strongest peak is taken.",
          "Pitch refinement: a parabola through the peak and its two neighbours finds the period between samples.",
          "Clean-up: octave and harmonic errors are folded back to the target, and a median filter steadies the reading.",
          "Motor tuning: the pitch becomes a cents offset that sets the motor's direction, and the motor keeps going until the string stays within ±6 cents."
        ],
        images: [
          {
            src: "assets/guitar-tuner/spectrogram.webp",
            alt: "Power spectrogram of a plucked string, showing the fundamental and many harmonics fading over time.",
            caption: "Spectrogram of a plucked string: the fundamental and a stack of harmonics."
          },
          {
            src: "assets/guitar-tuner/spectrum.webp",
            alt: "Frequency spectrum of one note with a series of evenly spaced peaks.",
            caption: "Spectrum of one note. The harmonics are why the code checks for octave errors."
          },
          {
            src: "assets/guitar-tuner/autocorrelation.webp",
            alt: "Autocorrelation of the signal: a decaying series of evenly spaced peaks.",
            caption: "Autocorrelation: the spacing of the peaks is the string's period."
          },
          {
            src: "assets/guitar-tuner/parabolic-fit.webp",
            alt: "A parabola fitted through three sample points around a peak.",
            caption: "A parabola fit finds the true peak between samples."
          }
        ]
      },
      {
        title: "user interface",
        paragraphs: [
          "I designed the flow in our proposal: pick a tuning, put the device on the peg it asks for, pluck, and watch the screen until the string is in tune. Then it moves on to the next string. The final interface shows:"
        ],
        items: [
          "The target note, large, with the detected frequency in real time underneath.",
          "Red ▲ and ▼ arrows for flat and sharp, so the direction is clear at a glance.",
          "The offset in cents (±X.X¢): positive is sharp and negative is flat.",
          "The planned LCD kept freezing on a white or setup screen, so the final demo ran the interface on a monitor."
        ],
        images: [
          {
            src: "assets/guitar-tuner/ui-sketch.webp",
            alt: "Hand-drawn screen flow: choosing Standard, Drop D or Open C tuning, then 'time to tune', pluck, tuning and complete screens.",
            caption: "Screen flow from the proposal: choose a tuning, pluck, tune, then the next string."
          },
          {
            src: "assets/guitar-tuner/ui-screen.webp",
            alt: "The tuner screen showing E4, 329.2 Hz and the status PERFECT.",
            caption: "The final screen: E4 at 329.2 Hz, in tune."
          },
          {
            src: "assets/guitar-tuner/ui-complete.webp",
            alt: "The tuner screen showing D3 with the status COMPLETE.",
            caption: "A string finished."
          },
          {
            src: "assets/guitar-tuner/demo.webp",
            alt: "A guitar being tuned in front of a monitor showing E2 and the status FLAT.",
            caption: "The final demo: tuning the low E string."
          }
        ]
      },
      {
        title: "electronics hardware",
        items: [
          "A Raspberry Pi 3 Model B+ runs the audio and tuning code and drives a NEMA 17 stepper through an A4988 driver.",
          "Separate supplies power the logic (5 V) and the motor (12 V).",
          "We started on a Raspberry Pi Zero 2 W, but it couldn't keep up with the audio processing, so we moved to the Pi 3 B+.",
          "Wiring was harder than expected. Two drivers and a motor burned out along the way, and we ran from a bench supply while debugging."
        ],
        images: [
          {
            src: "assets/guitar-tuner/prototype.webp",
            alt: "Breadboard prototype: a Raspberry Pi wired to a stepper driver and a NEMA 17 motor with a blue coupler.",
            caption: "The working prototype: Pi, driver and motor."
          }
        ]
      },
      {
        title: "challenges",
        paragraphs: [
          "The hardest part was the motor's step size. One step at a time was very slow, but two or more overshot and swung back and forth around the target, so the string rarely settled inside ±6 cents. The planned case was also dropped so we could focus on getting tuning to work."
        ],
        images: [
          {
            src: "assets/guitar-tuner/step-size.webp",
            alt: "Diagram of a peg being turned in small steps that approach a green target position.",
            caption: "Small steps reach the target precisely, but slowly."
          }
        ]
      },
      {
        title: "what I learned",
        items: [
          "Build the essentials first. A physical start button mattered more than extras.",
          "Check that each part works before building on it, especially the motor.",
          "Ask for help early. Advice from our professor got us past several blocks.",
          "Be ready to change parts and plans: the battery pack, the LCD, the Pi model and the motor all changed."
        ]
      }
    ],
    code: {
      title: "pitch detection, simplified",
      text: "# from checkTuneOOP.py: find the string's period, then its pitch\n\ncorr = np.correlate(windowed, windowed, mode=\"full\")\ncorr = corr[len(corr) // 2:]          # autocorrelation\n\nmin_period = int(fs / 450)            # search ~65-450 Hz\nmax_period = int(fs / 65)\n# ... pick the strongest peak in that range: best ...\n\n# fit a parabola through the peak and its two neighbours\na, b, c = corr[best - 1], corr[best], corr[best + 1]\np = 0.5 * (a - c) / (a - 2 * b + c)\nfreq = fs / (best + p)                # sub-sample accurate\n\n# an octave or a harmonic off? fold it back to the target\nif abs(1200 * np.log2(freq / target)) > 100:\n    if abs(1200 * np.log2(freq / (target * 2))) < 50:\n        freq = freq / 2\n\ncents = 1200 * np.log2(freq / target)  # + sharp, - flat"
    }
  },
  {
    slug: "crater-detection-orbiter",
    title: "Crater_Detection_Orbiter",
    tagline: "An orbiter-style camera on a Raspberry Pi 5 that scans a printed Mars map, classifies each patch on a Hailo-8 NPU, and keeps only the frames with craters. Then it tests how the system holds up when bits flip.",
    start: "2026-09",
    role: "Camera motion and scanning system, fault injection, test suite",
    facts: [
      {
        label: "team",
        value: "EfficientRAAM: with Reem Shehayib, Michael Bai and Arnav Cherukuthota"
      },
      {
        label: "course",
        value: "CSE 60685 Machine Learning for Embedded Systems, University of Notre Dame"
      }
    ],
    stack: [
      "Python",
      "Raspberry Pi 5",
      "Hailo-8 (AI HAT+)",
      "MobileNetV2",
      "TFLite / ONNX / HEF",
      "picamera2",
      "PCA9685 over I²C",
      "pytest"
    ],
    links: [
      {
        label: "source on GitHub",
        href: "https://github.com/a1tempo/main-orbiter"
      },
      {
        label: "classifier (Reem Shehayib)",
        href: "https://github.com/reemshehayib/mars-landmark-classification"
      }
    ],
    stats: [
      {
        value: "~2.2 ms",
        label: "per inference on the Hailo-8"
      },
      {
        value: "8",
        label: "Mars landmark classes"
      },
      {
        value: "0.40 mm",
        label: "per pixel at 1.5 m"
      },
      {
        value: "99%",
        label: "answers unchanged, 1-bit output faults"
      },
      {
        value: "110",
        label: "hardware-free unit tests"
      },
      {
        value: "4",
        label: "people on the team"
      }
    ],
    description: [
      "On a spacecraft, sending every image back to Earth is slow and expensive, so the useful work is deciding on board which frames matter. This project simulates that on a desk. A camera on a pan-tilt mount walks across a printed map of Mars, a MobileNetV2 classifier runs on a Hailo-8 NPU attached to a Raspberry Pi 5, and the system saves a photo only when it finds a crater.",
      "Because radiation in orbit can flip bits in memory, we also inject bit flips into the data going into and out of the NPU, live, and measure how often the answer changes. This is a team project of four for a graduate course. I built the camera motion and scanning system and the live fault-injection tools, and wrote the test suite and demo documentation."
    ],
    diagram: {
      title: "how the scan works",
      text: "+-------------------------- board scan --------------------------+\n|                                                                |\n| once:  teach the board corners -> measure the servo step       |\n|        -> plan a grid of squares that covers the board         |\n|                                                                |\n| scan   at each stop, in a snake pattern:                       |\n|        move pan/tilt -> wait until the image is still          |\n|        -> crop 0.2 of the frame -> grayscale 224 x 224         |\n|        -> MobileNetV2 on the Hailo-8 (~2.2 ms)                 |\n|        crater score >= 0.15  ->  point of interest             |\n|                                                                |\n| revisit  nearest point of interest first:                      |\n|        re-aim -> watch until the score settles                 |\n|        -> search nearby squares, re-aim at the best            |\n|        score >= threshold  ->  save the photo                  |\n|        otherwise           ->  log a near miss                 |\n|                                                                |\n+----------------------------------------------------------------+"
    },
    sections: [
      {
        title: "hardware",
        items: [
          "Raspberry Pi 5 with the Raspberry Pi AI HAT+, a 26 TOPS Hailo-8 NPU on PCIe.",
          "A camera on a two-servo pan-tilt bracket, driven by a PCA9685 servo board over I²C.",
          "The driver talks to the PCA9685 directly through the I²C bus, so it needs no GPIO library and never touches the pins the AI HAT+ uses.",
          "The servos run from their own 5–6 V supply. Taking servo current from the Pi's 5 V rail, which the NPU already loads, caused brown-outs.",
          "The board is a set of printed HiRISE images about 1.5 m from the camera, where it resolves at about 0.40 mm per pixel."
        ],
        images: [
          {
            src: "assets/orbiter/hardware.webp",
            alt: "The Raspberry Pi 5 with the AI HAT+, and a camera on a pan-tilt bracket on top of a small box.",
            caption: "The Pi 5 with the AI HAT+, and the camera on its pan-tilt mount."
          },
          {
            src: "assets/orbiter/demo-setup.webp",
            alt: "Diagram of the setup: a camera on a pan-tilt gimbal above an enclosure, aimed at a printed planetary map with craters, scanning it row by row.",
            caption: "The setup as planned in our proposal: the gimbal walks the camera across the map."
          }
        ]
      },
      {
        title: "the classifier",
        paragraphs: [
          "Reem led the model. It is a MobileNetV2 trained on the HiRISE Mars landmark dataset, with a TFLite baseline, exported to ONNX and compiled to HEF to run on the Hailo-8."
        ],
        items: [
          "Eight classes: crater, bright dune, dark dune, slope streak, impact ejecta, spider, swiss cheese and other.",
          "Each frame is cut to a centred square, turned to grayscale, resized to 224 x 224 and passed to the NPU as 8-bit values.",
          "Averaging the last few predictions keeps the label from flickering."
        ],
        images: [
          {
            src: "assets/orbiter/hirise-craters.webp",
            alt: "Three grayscale HiRISE images of Martian craters.",
            caption: "Crater samples from the HiRISE dataset the model was trained on."
          }
        ]
      },
      {
        title: "camera motion and scanning (my part)",
        items: [
          "Wrote the PCA9685 servo driver: angle limits, pulse calibration, smooth eased moves, and waiting until the mount settles.",
          "Built pantilt, a command-line tool with separate commands for checking the hardware, aiming, raster scans, live classification and cleanup, all sharing one config file.",
          "Laid the scan grid out in millimetres on the board and converted it to pan and tilt angles, correcting for the tilt axis being turned by the pan. Even steps in angle aren't even steps across a flat board.",
          "Built the gated survey: step to a tile, wait until two frames match, classify, and save the image only if the crater score clears a threshold. Every tile is logged with all eight probabilities, so the threshold can change later without rescanning.",
          "Then rebuilt it into a two-stage scan. The first pass walks the whole board and flags likely craters. The second goes back to each one, re-aims at the best-scoring square, and keeps watching until the score settles before taking a photo.",
          "Teach and calibrate commands: mark the board's corners once, and measure how far a 5° servo step moves the image so the squares tile the board with no gaps.",
          "Diagnostic tools: a live view of the exact 224 x 224 image the model sees, and an offline classifier for saved images."
        ],
        images: [
          {
            src: "assets/orbiter/live-view.webp",
            alt: "Live camera view of the printed crater board with a red box around the square being judged, the model's 224 x 224 input in the corner, and an overlay reading class other 77.6%, 14 fps, hailo 2.3 ms.",
            caption: "The live view: the square being judged, the model's input and its top three answers."
          },
          {
            src: "assets/orbiter/scan-overview.webp",
            alt: "Overview image of the whole board with the scan outline, the stops, and green and orange boxes around revisited spots.",
            caption: "A run's overview: scan stops, saved craters (green) and near misses (orange)."
          },
          {
            src: "assets/orbiter/gui.webp",
            alt: "A monitor showing the pan-tilt window with the camera view and control buttons, with the camera and Pi in front of it.",
            caption: "The graphical control window, built by Michael, that I extended for board scans and fault runs."
          }
        ]
      },
      {
        title: "fault injection",
        paragraphs: [
          "A single event upset is a bit flipped by radiation, which can corrupt the data an NPU reads or produces. With Reem, I designed live fault injection that leaves the compiled model untouched. Bits are flipped in the 8-bit image going into the Hailo-8 or in its raw 8-bit output, and every frame is also run clean, so each faulty answer is compared with the correct answer on the same image."
        ],
        items: [
          "Tools: pantilt fi for live aiming with the clean and faulty answers side by side, a raster scan with faults, and board-scan --fault for a full scan.",
          "Metrics I defined: how often the answer changed, agreement with the clean model, confidence change, accuracy against a true label, craters found or lost, and sensitivity by bit position.",
          "1 bit flipped in the output: 1.0% of 867 frames changed answer, and the clean answer's confidence dropped by 0.8 points on average.",
          "2 bits in the output: 14.5% of 484 frames changed. Most changes came from bit 7, which moves a class score by half.",
          "1 bit in the input image: 11.2% of 456 frames changed. Even bit 0, a change of 1 in one pixel, changed 7.5%, a sign that those frames were already close to the decision boundary.",
          "Most changed answers swapped between crater and other, the frames where the model was least sure.",
          "These are first runs, aimed at different parts of the board with different clean confidence, so they aren't directly comparable yet.",
          "Reem's experiments on the compiled model itself found rare catastrophic weights: one bit in a depthwise convolution cost 66 points of accuracy."
        ]
      },
      {
        title: "what's next",
        items: [
          "Model confidence on the printed board is lower than on the original images, because lighting, focus, print quality and scale all differ. Cropping to 0.2 of the frame raised crater confidence by about 5–10%.",
          "Next: find where confidence is lost, improve lighting and focus, average predictions over rotations, and fine-tune the model on camera images using Cloud TPUs before recompiling it for the Hailo-8.",
          "Repeat the fault benchmarks once confidence improves, on the same scene with a true label, over more frames and several random seeds.",
          "Measure the cost of inference with the Pi's built-in power monitor by running the same scan three times: model off, gated, and always on. The servos follow the same path each time, so their power cancels out."
        ]
      }
    ],
    code: {
      title: "fault injection, simplified",
      text: "# pantilt/fault.py: run every frame clean and faulty\n\ndef flip_bits(arr, k, rng):\n    \"\"\"Copy of a uint8 array with k random bits flipped.\"\"\"\n    a = np.array(arr, dtype=np.uint8, copy=True)\n    flat = a.reshape(-1)\n    flips = []\n    for p in rng.choice(flat.size * 8, size=k, replace=False):\n        byte, bit = int(p) // 8, int(p) % 8\n        flat[byte] ^= np.uint8(1 << bit)\n        flips.append((byte, bit))\n    return a, flips\n\ndef classify(self, x):\n    golden_q = self.clf.infer_raw(x) # clean answer\n    if self.mode == \"input\":         # corrupt the image\n        xf, flips = flip_bits(x, self.bits, self.rng)\n        faulty_q = self.clf.infer_raw(xf)\n    else:                            # corrupt the output\n        faulty_q, flips = flip_bits(\n            golden_q, self.bits, self.rng)\n    golden = self.clf.dequant(golden_q)\n    faulty = self.clf.dequant(faulty_q)\n    self._record(golden, faulty, ...) # compare, log\n    return faulty"
    }
  },
  {
    slug: "lm-sdc-detectors",
    title: "LM_SDC_Detectors",
    tagline: "Can a small language model catch silent data corruption in an edge CNN? A bit-flip study on a ResNet-18 satellite classifier, comparing Qwen3 detectors with classical ones on a Raspberry Pi 5.",
    start: "2026-10",
    role: "Fault injection, classical detectors, evaluation and Pi overhead measurement",
    facts: [
      {
        label: "team",
        value: "with Reem Shehayib and Micah Brody, Notre Dame"
      }
    ],
    stack: [
      "Python",
      "PyTorch",
      "PyTorchFI",
      "LiteRT / TFLite",
      "llama.cpp",
      "Qwen3",
      "scikit-learn",
      "Raspberry Pi 5",
      "pytest"
    ],
    links: [
      {
        label: "source on GitHub",
        href: "https://github.com/a1tempo/lm-sdc-detectors"
      }
    ],
    stats: [
      {
        value: "0.999",
        label: "AUROC, boosted trees (white-box)"
      },
      {
        value: "~13 ms",
        label: "added per run by that detector"
      },
      {
        value: "0.99",
        label: "AUROC, LM probe (Qwen3-0.6B)"
      },
      {
        value: "2.5–11 s",
        label: "added per run by the LM probe"
      },
      {
        value: "55,036",
        label: "faulty runs evaluated"
      },
      {
        value: "27,000",
        label: "EuroSAT images"
      }
    ],
    description: [
      "Radiation and hardware faults can flip bits inside a neural network while it runs. Most flips change nothing or crash loudly, but some silently change the answer. These silent data corruptions (SDCs) are the dangerous ones. This project asks whether a small language model, given the same observations as a classical detector, can catch them as well, and at what cost on edge hardware.",
      "The monitored model is a ResNet-18 that classifies EuroSAT satellite images into 10 land-cover classes, like an Earth-observation satellite would on board. Every run flips one bit, and every detector scores every run. In our results, simple classical detectors match or beat the language models, at a small fraction of the cost."
    ],
    diagram: {
      title: "how the study works",
      text: "+-------------------------- the study ---------------------------+\n|                                                                |\n| EuroSAT image -> ResNet-18 (land-cover classifier)             |\n|                                                                |\n| flip one bit per run, in a weight or an activation             |\n|         |                                                      |\n|         v                                                      |\n| compare with the fault-free run on the same image              |\n|    masked   prediction unchanged                               |\n|    SDC      prediction silently changed     <- the target      |\n|    crash    error or non-finite output                         |\n|         |                                                      |\n|         v                                                      |\n| observations   black-box: top-1 probability, entropy           |\n|                white-box: + min, max, mean, std at 6 layers    |\n|         |                                                      |\n|         v                                                      |\n| detectors score every run                                      |\n|    classical  sanity, entropy, range, quantile,                |\n|               logistic regression, boosted trees               |\n|    language   Qwen3 0.6B / 1.7B: single-pass, generative,      |\n|    model      and a probe on its hidden state                  |\n|         |                                                      |\n|         v                                                      |\n| AUROC, recall at 5% false alarms, cost on the Pi 5             |\n|                                                                |\n+----------------------------------------------------------------+"
    },
    sections: [
      {
        title: "my part",
        paragraphs: [
          "The study is a team of three. Reem and I own fault injection, the classical detectors and overhead measurement. Micah owns the language-model detectors, and the ResNet-18 comes from Reem's earlier work."
        ],
        items: [
          "Fault injection: single bit flips in FP32 weights (persistent) and activations (transient), sampled by sign, exponent and mantissa bit and by layer.",
          "A resumable campaign that can be stopped at any time. Before saving each batch it checks that the weights are bit-for-bit restored.",
          "Labelling each faulty run against the fault-free run on the same image: masked, SDC or crash.",
          "Observation statistics at 6 points in the network, and normal ranges computed from fault-free runs.",
          "Classical detectors: a sanity check, entropy, range and quantile checks, logistic regression and boosted trees.",
          "Evaluation: AUROC and recall at 5% false alarms, with 95% bootstrap intervals over images, broken down by fault site, bit and layer, plus all the figures on this page.",
          "Overhead on the Raspberry Pi 5: the time and memory each detector adds to one classification."
        ]
      },
      {
        title: "detection quality",
        paragraphs: [
          "On the same runs, the white-box classical detectors are the strongest. Boosted trees reach an AUROC of 0.999. The language-model probe, a logistic regression on Qwen3's hidden state, comes close at about 0.99. Asking the language model directly (single-pass) does no better than chance or worse: 0.14 black-box and 0.64 white-box."
        ],
        wide: true,
        images: [
          {
            src: "assets/sdc/auroc-classical-vs-lm.webp",
            alt: "Dot plot of AUROC for each detector, white-box and black-box, with 95% intervals. Boosted trees, logistic regression and the LM probe sit near 1.0, and LM single-pass sits far below 0.5.",
            caption: "AUROC of every detector on the same runs. 0.5 is chance."
          },
          {
            src: "assets/sdc/roc-classical-vs-lm.webp",
            alt: "ROC curves for black-box and white-box detectors on the 400-run evaluation subset. Boosted trees and the LM probe rise steeply near zero false alarms, while LM single-pass follows the chance line.",
            caption: "ROC curves on the 400-run language-model subset."
          }
        ]
      },
      {
        title: "cost on the Raspberry Pi 5",
        paragraphs: [
          "One ResNet-18 classification takes about 73 ms on the Pi's CPU. The classical detectors add 0.05–13 ms. The language-model detectors add seconds to minutes, so even the 0.6B probe costs about 35–146 times one classification, and needs about 1.7 GB of memory against 0.5 GB."
        ],
        wide: true,
        images: [
          {
            src: "assets/sdc/overhead.webp",
            alt: "Two charts: detection quality against time added per run on a log scale, and the cost of every detector. Classical detectors cluster at under 15 ms, and language-model detectors at 1 second and above.",
            caption: "Quality against cost on the Pi 5, CPU only, no fan."
          }
        ]
      },
      {
        title: "where detectors miss",
        items: [
          "Mantissa flips caused no SDCs. In the evaluation split, every SDC came from an exponent bit (723) or the sign bit (44).",
          "The range check struggles with sign flips (AUROC 0.79) and with faults in the final fully connected layer (0.80), where a flip changes the answer without pushing any value out of its normal range.",
          "31 SDCs stayed inside the normal ranges entirely. The range check can't see them, but the learned detectors and the LM probe still catch most of them.",
          "More training data barely helps: the learned detectors level off at 1–2 faults per image."
        ],
        wide: true,
        images: [
          {
            src: "assets/sdc/strata.webp",
            alt: "AUROC by fault site (activation, weight) and by flipped bit (exponent, sign) for boosted trees, logistic regression and range check. The range check drops to about 0.79 on sign flips.",
            caption: "By fault site and by flipped bit."
          },
          {
            src: "assets/sdc/layers.webp",
            alt: "AUROC by faulted layer from conv1 to fc. All three detectors stay near 1.0 until fc, where the range check falls to about 0.80.",
            caption: "By faulted layer, with the number of SDCs per layer."
          },
          {
            src: "assets/sdc/data-size.webp",
            alt: "AUROC against faults per image used for training, from 1 to 10. All four lines are nearly flat.",
            caption: "Detection quality against the amount of training data."
          }
        ]
      },
      {
        title: "what's next",
        items: [
          "Finish the language-model runs on the Pi for the 1.7B model, which were only timed on a few runs.",
          "Final-layer checksums and redundant execution as stronger baselines, and an INT8 version of the classifier.",
          "The poster and final paper: \"Can Small Language Models Detect Silent Data Corruption on the Edge? An Evaluation on an Embedded CNN.\""
        ]
      }
    ],
    code: {
      title: "flipping one bit",
      text: "# src/sdc/injection/bitflip.py\n# FP32: bit 31 = sign, bits 30..23 = exponent, 22..0 = mantissa\n\nBIT_GROUP_POSITIONS = {\n    BitGroup.SIGN: [31],\n    BitGroup.EXPONENT: list(range(23, 31)),\n    BitGroup.MANTISSA: list(range(0, 23)),\n}\n\ndef flip_bit_fp32(value, bit_position):\n    \"\"\"Return value with one bit flipped: view as uint32,\n    XOR, view back. Keeps NaN payloads intact.\"\"\"\n    bits = np.array(value, dtype=np.float32).view(np.uint32)\n    flipped = bits ^ np.uint32(1 << bit_position)\n    return flipped.view(np.float32)[()]"
    }
  },
  {
    slug: "reaction-time-game",
    title: "Reaction_Time_Game",
    tagline: "A reaction-time game built as an ASIC: a Verilog state machine taken to a GF180 layout and approved for tapeout on a multi-project wafer.",
    start: "2024-08",
    end: "2024-12",
    role: "FSM RTL, testbench and verification, layout and tapeout flow, standard cells",
    facts: [
      {
        label: "team",
        value: "with Javier Garcia-Renteria and Luke Guenthner"
      }
    ],
    stack: [
      "Verilog",
      "GF180MCU (open-source PDK)",
      "Caravel user project",
      "KLayout",
      "Cadence Virtuoso / Layout GXL",
      "DRC / LVS / extraction"
    ],
    stats: [
      {
        value: "5",
        label: "FSM states"
      },
      {
        value: "15-bit",
        label: "reaction time in ms"
      },
      {
        value: "5 s",
        label: "timeout"
      },
      {
        value: "4",
        label: "testbench scenarios"
      },
      {
        value: "GF180",
        label: "multi-project wafer"
      },
      {
        value: "3",
        label: "people on the team"
      }
    ],
    description: [
      "A digital game that measures how fast a player reacts. After the player presses start, the chip waits a random, unpredictable delay, gives a cue, and counts the milliseconds until the button press. If no press comes within 5 seconds, it times out.",
      "We wrote the game as a Verilog state machine, verified it in simulation, and hardened it into a layout in the open-source GF180 process. It earned tapeout approval on a multi-project wafer. I worked across the whole flow: the RTL, the testbench, the layout and tapeout steps, and separately a set of standard cells."
    ],
    diagram: {
      title: "the state machine",
      text: "+---------------------- game state machine ----------------------+\n|                                                                |\n| IDLE                                                           |\n|   |  start                                                     |\n|   v                                                            |\n| WAIT_CUE      waits a random delay                             |\n|   |  cue                                                       |\n|   v                                                            |\n| REACT         counts ms --- no press in 5 s ---> TIMEOUT       |\n|   |  button press                                  |           |\n|   v                                                 |          |\n| DONE_SCREEN   shows the time  <---------------------+          |\n|   |  reset                                                     |\n|   +--> back to IDLE                                            |\n|                                                                |\n| outputs: reaction_time_ms (15 bits), timeout (1 bit)           |\n|                                                                |\n+----------------------------------------------------------------+"
    },
    sections: [
      {
        title: "the design",
        items: [
          "Inputs: start, cue, button press and done, plus clock and reset.",
          "Outputs: the reaction time in milliseconds (15 bits) and a timeout flag.",
          "IDLE waits for start. WAIT_CUE holds for a random delay from an on-chip random number generator, so the player can't anticipate the cue.",
          "REACT counts until the button press, or gives up after 5 seconds and moves to TIMEOUT.",
          "DONE_SCREEN shows the result until reset, then returns to IDLE."
        ]
      },
      {
        title: "verification",
        paragraphs: [
          "The testbench runs the game through four scenarios and logs every state change with the inputs and outputs, so each transition can be checked."
        ],
        items: [
          "Fast response: 49 ms from cue to press.",
          "Average response: 84 ms.",
          "Slow response: 184 ms.",
          "No response: the game waits out the 5-second limit."
        ],
        wide: true,
        images: [
          {
            src: "assets/reaction-game/testbench.webp",
            alt: "Simulation log for four scenarios, showing time, state, inputs and reaction_time_ms, with readings of 49, 84 and 184 ms.",
            caption: "Simulation log: each scenario steps through IDLE, wait for cue, REACT and the done screen."
          }
        ]
      },
      {
        title: "layout and tapeout",
        paragraphs: [
          "The design was hardened into a Caravel user project in the open-source GF180MCU process, checked, and approved for tapeout on a multi-project wafer shuttle. That year the shuttle program lost its funding, so our chips weren't fabricated with the class. Our professor later found new funding for the run."
        ],
        images: [
          {
            src: "assets/reaction-game/layout-design.webp",
            alt: "KLayout view of the game's hardened layout: dense rows of yellow standard cells.",
            caption: "Our design's layout in KLayout."
          },
          {
            src: "assets/reaction-game/layout-wrapper.webp",
            alt: "KLayout view of the user project wrapper with the design placed and its I/O labelled along the edge.",
            caption: "The design inside the user project wrapper."
          }
        ]
      },
      {
        title: "standard cells",
        items: [
          "Designed standard cells by hand in a 0.5 µm process in Cadence Virtuoso and Layout GXL.",
          "Each cell passed design rule checks (DRC), layout-versus-schematic (LVS) and parasitic extraction."
        ]
      },
      {
        title: "what I learned",
        items: [
          "Writing RTL that survives synthesis and layout, not just simulation.",
          "Testing a state machine scenario by scenario, so every transition is exercised.",
          "How a design moves from Verilog to a checked layout ready for a shared wafer, and how much depends on the program around it."
        ]
      }
    ]
  },
  {
    slug: "salamander-robot",
    title: "Salamandude_Er",
    tagline: "A 3D-printed, salamander-inspired robot with seven servos, built to test whether bending the spine like a real salamander helps it travel farther.",
    start: "2024-01",
    end: "2024-05",
    role: "Electronics and control, movement code, mechanical design and CAD, experiments and analysis",
    facts: [
      {
        label: "team",
        value: "with Javier Garcia-Renteria"
      }
    ],
    stack: [
      "C++ (Arduino)",
      "Arduino MKR Zero",
      "Dynamixel XL330-M288-T",
      "Dynamixel MKR Shield",
      "MPU-6050 IMU",
      "SolidWorks",
      "3D printing (ABS)"
    ],
    links: [
      {
        label: "source on GitHub",
        href: "https://github.com/a1tempo/Salamandude-er"
      }
    ],
    stats: [
      {
        value: "7",
        label: "Dynamixel servos"
      },
      {
        value: "44.75 in",
        label: "average run, flat, 0° spine arc"
      },
      {
        value: "35.3 in",
        label: "best average on the incline"
      },
      {
        value: "3",
        label: "spine arcs tested: 0°, 20°, 35°"
      },
      {
        value: "15",
        label: "timed trials"
      },
      {
        value: "2",
        label: "people on the team"
      }
    ],
    description: [
      "Salamanders move in a wave: the spine bends side to side so each leg can reach farther. Salamandude-Er is a robot built to copy that motion and test it. Three servos bend the torso, four more drive the legs, and an IMU on the head records the robot's angle as it climbs.",
      "We expected more spine bend to mean more distance. The opposite happened: with the spine held straight, the robot went about twice as far on flat ground and more than four times as far up an incline. This was a two-person project, and I worked on every part of it: the CAD and printing, the electronics, the movement code and the experiments."
    ],
    diagram: {
      title: "distance by spine arc",
      text: "+--------------------------- results ----------------------------+\n|                                                                |\n| average distance per run, in inches (3 trials each)            |\n|                                                                |\n| flat     0°  ##############################  44.75             |\n| flat    20°  ################                23.17             |\n| flat    35°  #############                   19.00             |\n| incline  0°  ########################        35.33             |\n| incline 20°  #####                            7.68             |\n|                                                                |\n| same programmed steps and timing every run; only the spine     |\n| arc changes. Less arc went farther on both surfaces.           |\n|                                                                |\n+----------------------------------------------------------------+"
    },
    sections: [
      {
        title: "mechanical design",
        paragraphs: [
          "Every part was modelled in SolidWorks and printed in ABS, which is stiff enough to carry the electronics and take the ground."
        ],
        items: [
          "A front hub holds the electronics and two leg servos, and a back hub holds the other two.",
          "Two middle torso segments join them through the spine servos. The servos are screwed in at the top and clip into a round bulge at the bottom, so they rotate freely.",
          "The legs are shaped like golf club heads for grip, and slot into adapters screwed onto the servo horns.",
          "The result is light enough that the leg servos carry it easily."
        ],
        images: [
          {
            src: "assets/salamander/cad-model.webp",
            alt: "SolidWorks assembly of the robot with labels: back torso hub, middle torso, front torso hub, leg connector and leg.",
            caption: "The full CAD assembly."
          },
          {
            src: "assets/salamander/cad-front-hub.webp",
            alt: "Red CAD model of the front torso hub, an open box with servo mounting holes.",
            caption: "Front torso hub."
          },
          {
            src: "assets/salamander/cad-middle-torso.webp",
            alt: "Red CAD model of a middle torso segment.",
            caption: "Middle torso segment."
          },
          {
            src: "assets/salamander/cad-leg.webp",
            alt: "Grey CAD model of the golf-club-shaped leg.",
            caption: "Golf-club leg."
          },
          {
            src: "assets/salamander/cad-leg-adapter.webp",
            alt: "Grey CAD model of the round leg adapter with four slots.",
            caption: "Leg-to-servo adapter."
          }
        ]
      },
      {
        title: "electronics and control",
        items: [
          "An Arduino MKR Zero with a Dynamixel MKR Shield drives seven Dynamixel XL330-M288-T servos: three in the spine and four for the legs.",
          "An MPU-6050 IMU, with a 3-axis accelerometer and gyroscope, sits at the head.",
          "Power came from a 12 V, 5 Ah lead-acid battery. Two 9 V batteries in parallel couldn't supply enough current, and the battery was too heavy to carry, so it stayed off the robot during tests.",
          "Commands arrive as single characters over USB serial. Each character runs a movement routine, so different gaits could be tested one at a time.",
          "Every routine starts from a neutral pose, with the spine straight at 180° and the legs down. It then turns the spine segments, 20° each, while the legs sweep for two seconds, and returns to the neutral pose.",
          "The IMU logged pitch and roll during the incline trials, which we used afterwards to check the robot's posture on the slope."
        ],
        images: [
          {
            src: "assets/salamander/electronics.webp",
            alt: "Close-up of the front hub: the Arduino MKR Zero on the Dynamixel shield, held in foam, with the IMU board mounted below.",
            caption: "The front hub: Arduino, Dynamixel shield and IMU."
          },
          {
            src: "assets/salamander/robot.webp",
            alt: "The finished robot on a tray: black printed torso and four golf-club legs, with wires running to the electronics.",
            caption: "The finished robot."
          }
        ]
      },
      {
        title: "experiments",
        paragraphs: [
          "Each trial ran the same programmed steps with the same timing, starting from the neutral pose, and only the spine's arc changed. We measured the distance from the robot's front before and after, on carpet and on a cloth-covered inclined table."
        ],
        items: [
          "Flat ground, three arcs, three trials each: 0° averaged 44.75 in, 20° averaged 23.2 in, and 35° averaged 19 in.",
          "Incline, two arcs, three trials each: 0° averaged 35.3 in and 20° averaged 7.7 in.",
          "With more arc, the robot drifted sideways and slipped more, especially on the incline.",
          "The likely cause: every leg used a right-facing golf club, which pushed unevenly. The legs also lacked friction, and there was no tail for balance."
        ],
        images: [
          {
            src: "assets/salamander/test-flat.webp",
            alt: "The robot on patterned carpet, seen from above, during a flat-ground trial.",
            caption: "A flat-ground trial on carpet."
          },
          {
            src: "assets/salamander/test-incline.webp",
            alt: "The robot on a cloth-covered inclined table during an incline trial.",
            caption: "An incline trial on the covered table."
          }
        ]
      },
      {
        title: "what's next",
        items: [
          "Left-facing legs for the left side, so the robot pushes evenly and walks straight.",
          "A smoother gait that flows from one side to the other without stopping to reset between steps.",
          "A lighter battery that fits inside the body, so the robot can run untethered.",
          "A tail for balance, and in the end, sealed electronics so it can swim like a real salamander."
        ],
        images: [
          {
            src: "assets/salamander/tail-sketch.webp",
            alt: "Hand sketch titled 'Flipper as tail', showing a soft-material flipper attached to a rigid segment that swings side to side.",
            caption: "An early sketch for a soft flipper tail."
          }
        ]
      }
    ],
    code: {
      title: "spine wave test",
      text: "// Salamander.cpp: an early test of the spine wave. Three\n// Dynamixel servos follow the same sine wave around 180°.\n\nconst float amplitude = 30.0;  // swing either side, degrees\nconst float offset = 180.0;    // straight spine\nconst float frequency = 0.4;   // Hz\nconst int updateTime = 10;     // ms between updates\n\nvoid loop() {\n  static unsigned long prevTime = 0;\n  unsigned long currentTime = millis();\n  if (currentTime - prevTime >= updateTime) {\n    prevTime = currentTime;\n    float t = millis() / 1000.0;\n    float angle = offset\n      + amplitude * sin(2 * PI * frequency * t);\n    dxl.setGoalPosition(DXL_ID, angle, UNIT_DEGREE);\n    dxl.setGoalPosition(DXL_ID2, angle, UNIT_DEGREE);\n    dxl.setGoalPosition(DXL_ID3, angle, UNIT_DEGREE);\n  }\n}"
    }
  },
];

// Newest first: ongoing projects, then by end date, then by start date.
// Projects marked listLast go to the bottom. Both the pond's list and the
// subpages' previous and next links use this order.
const projectRecency = (project) => (project.end || "9999-99") + (project.start || "");
window.PROJECTS.sort((a, b) =>
  Number(Boolean(a.listLast)) - Number(Boolean(b.listLast)) ||
  projectRecency(b).localeCompare(projectRecency(a)));
