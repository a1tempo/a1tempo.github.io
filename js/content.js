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
//   role, stack (array), links (array of {label, href}),
//   facts        more rows for the info box (array of {label, value})
//   stats        headline numbers (array of {value, label})
//   diagram      an ASCII drawing ({title, text})
//   sections     more boxes after the README (array of {title, paragraphs, items, images})
//   images (array of {src, alt, caption}), code ({title, text})
window.PROJECTS = [
  {
    slug: "ascii-pond-portfolio",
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
    slug: "sample-project-04",
    title: "Sample_Project_04",
    tagline: "One line on what this project does.",
    start: "2025-01",
    end: "2025-05",
    stack: ["Tool", "Tool"],
    description: ["Placeholder. What was the problem, what did you build, and how did it turn out?"],
  },
  {
    slug: "sample-project-05",
    title: "Sample_Project_05",
    tagline: "One line on what this project does.",
    start: "2024-08",
    end: "2024-12",
    stack: ["Tool"],
    description: ["Placeholder. What was the problem, what did you build, and how did it turn out?"],
  },
  {
    slug: "sample-project-06",
    title: "Sample_Project_06",
    tagline: "One line on what this project does.",
    start: "2024-01",
    end: "2024-05",
    stack: ["Tool"],
    description: ["Placeholder. What was the problem, what did you build, and how did it turn out?"],
  },
];

// Newest first: ongoing projects, then by end date, then by start date. Both
// the pond's list and the subpages' previous and next links use this order.
const projectRecency = (project) => (project.end || "9999-99") + (project.start || "");
window.PROJECTS.sort((a, b) => projectRecency(b).localeCompare(projectRecency(a)));
