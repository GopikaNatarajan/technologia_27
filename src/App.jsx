import React, { useState, useEffect, useRef } from 'react';
import {
  Menu, X, CheckCircle2, Plus, Trash2, Users,
  Clock, Award, Zap, ExternalLink, ArrowRight,
  Layers, Trophy, Music, Volume2, VolumeX, MapPin,
  Phone, Share2, ChevronUp, Code2, Camera, Gamepad2,
  Palette, Search, Lock, Bug, PenTool, Brain,
  Puzzle, QrCode
} from 'lucide-react';

// ==========================================
// INITIAL DATA
// ==========================================
const REGISTRATION_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScib8lwL-MN97uED2V8C0BP3UtqjyXVVirjxL1adDzSWZd3IQ/viewform?usp=sf_link';
const INSTAGRAM_URL = 'https://www.instagram.com/technologia2k27?utm_source=qr&gwpx=MWdnMnZlZ3MyOWhiaw==';

const STAFF_COORDINATORS = [
  {
    id: 1,
    name: 'Ms. Gopika Nadarajan',
    designation: 'Assistant Professor (HoD)',
    department: 'Department of Computer Applications',
    phone: '+91 9526307127',
    highlighted: true
  },
  {
    id: 2,
    name: 'Ms. Jeena Thomas',
    designation: 'Assistant Professor',
    department: 'Department of Computer Applications',
    phone: '+91 7902966810',
    highlighted: true
  },
  {
    id: 3,
    name: 'Ms.Sahalath Abdullah',
    designation: 'Assistant Professor',
    department: 'Department of Computer Applications',
    phone: '+91 9061565198',
    highlighted: true
  }
];

const STUDENT_COORDINATORS = [
  {
    id: 1,
    name: 'Safna P N',
    designation: 'S6 BCA',
    phone: '+91-96334-17147',
    highlighted: true
  },
  {
    id: 2,
    name: 'Vishnu Suresh',
    designation: 'S4 BCA',
    phone: '+91 97449 17142',
    highlighted: true
  },
  {
    id: 3,
    name: 'Juhan Fathima',
    designation: 'S6 BCA',
    phone: '+91-77365-96355',
    highlighted: true
  },
  {
    id: 4,
    name: 'Althaf Faizal',
    designation: 'S2 BCA',
    phone: '+91-99610-66921',
    highlighted: false
  },
  {
    id: 5,
    name: 'JOBSON BABU',
    designation: 'S2 BCA',
    phone: '+91-79092-93120',
    highlighted: false
  },
  {
    id: 6,
    name: 'S Nabila',
    designation: 'S2 BCA',
    phone: '+91-88486-38552',
    highlighted: false
  },
  {
    id: 7,
    name: 'Fasna V K',
    designation: 'S6 BCA',
    phone: '+91-95399-28191',
    highlighted: false
  },
  {
    id: 8,
    name: 'Chandu S N',
    designation: 'S2 BCA',
    phone: '+91-77368-08496',
    highlighted: false
  },
  {
    id: 9,
    name: 'Blessmon Varghese',
    designation: 'S6 BCA',
    phone: '+91-79092-93120',
    highlighted: false
  },
  {
    id: 10,
    name: 'Ashid Ashraf',
    designation: 'S2 BCA',
    phone: '+91-99610-66921',
    highlighted: false
  },
  {
    id: 11,
    name: 'Ziya Shejeer',
    designation: 'S6 BCA',
    phone: '+91-97464-72043',
    highlighted: false
  },
  {
    id: 12,
    name: 'Gadha Sunil',
    designation: 'S6 BCA',
    phone: '+91-73067-23384',
    highlighted: false
  },
  {
    id: 13,
    name: 'Jobson Babu',
    designation: 'S2 BCA',
    phone: '+91 75111 66980',
    highlighted: false
  },
  {
    id: 14,
    name: 'Devikrishna K Devidasan',
    designation: 'S4 BCA',
    phone: '+91-89212-49709',
    highlighted: false
  },
  {
    id: 15,
    name: 'Bettimol K J',
    designation: 'S2 BCA',
    phone: '+91-70126-81269',
    highlighted: false
  },
  {
    id: 16,
    name: 'Sishan Noushad',
    designation: 'S6 BCA',
    phone: '+91-79943-78210',
    highlighted: false
  }
];

const INITIAL_EVENTS = [
  {
    id: 1,
    name: 'SYNAPSE STORM',
    category: 'Technical',
    fee: '₹400 / Team',
    prize: '1st: ₹3,000 | 2nd: ₹1,500',
    teamSize: '4 Members',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Battle of wits across computer science, AI, cybersecurity, tech history, and emerging innovations.',
    coordinator: 'Juhan Fathima (+91 77365 96355)',
    icon: Brain,
    accent: 'from-cyan-500 to-blue-600',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Each team must consist of 4 members from the same college.',
      'Preliminary written round followed by 2 live stage rounds.',
      'Electronic gadgets and smartwatches are strictly prohibited.',
      'Quizmaster’s decision will be final and binding.'
    ]
  },
  {
    id: 2,
    name: 'THE LAST PIXEL',
    category: 'Fun & Logic',
    fee: '₹400 / Team',
    prize: '1st: ₹3,000 | 2nd: ₹1,500',
    teamSize: '4 Members',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Decode cryptic tech clues, scan QR nodes, and race across campus to unlock the final vault.',
    coordinator: 'Safna P N (+91 96334 17147)',
    icon: Search,
    accent: 'from-purple-500 to-pink-600',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Maximum 4 participants per team.',
      'Clues must be solved in sequence; skipping checkpoints leads to disqualification.',
      'Do not damage college property while searching.',
      'Smartphones are allowed strictly for QR scanning.'
    ]
  },
  {
    id: 3,
    name: 'EXIT 404',
    category: 'Fun & Logic',
    fee: '₹200 / Team',
    prize: '1st: ₹2,000 | 2nd: ₹1,000',
    teamSize: '2 Members',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Trapped inside a mysterious room. Crack codes, solve puzzles, uncover hidden clues, and find your way out before the timer hits zero!',
    coordinator: 'Fasna V K (+91 95399 28191)',
    icon: Lock,
    accent: 'from-emerald-500 to-teal-600',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Teams of 2 have 30 minutes to escape.',
      'Maximum of 2 hints can be requested (each adds a 2-minute penalty).',
      'No physical force is required to solve any puzzle.',
      'Fastest escape time wins.'
    ]
  },
  {
    id: 4,
    name: 'ZERO BUGS LEFT',
    category: 'Technical',
    fee: '₹100 / Person',
    prize: '1st: ₹1,000',
    teamSize: 'Individual',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Hunt down logical, syntax, and runtime bugs in C, Python, and JavaScript under intense time pressure.',
    coordinator: 'Chandu S N (+91 77368 08496)',
    icon: Bug,
    accent: 'from-rose-500 to-orange-500',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Individual participation only.',
      'Languages supported: C, C++, Python, JavaScript.',
      'Internet access and AI copilots are strictly disabled.',
      'Ranking is based on bugs fixed and completion time.'
    ]
  },
  {
    id: 5,
    name: 'GOAL RUSH',
    category: 'Gaming',
    fee: '₹100 / Player',
    prize: '1st: ₹1,000',
    teamSize: 'Individual (1v1)',
    formUrl: REGISTRATION_FORM_URL,
    description: 'High-stakes eFootball knockout arena. Bring your sharpest tactics and claim the digital pitch.',
    coordinator: 'Blessmon Varghese (+91 79092 93120)',
    icon: Gamepad2,
    accent: 'from-blue-500 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    rules: [
      '1v1 knockout format; 6-minute match duration (8 mins for Semi & Final).',
      'Extra time and penalties enabled for knockout draws.',
      'Bring your own mobile device and fully charged battery.',
      'Disconnections caused by player negligence result in forfeit.'
    ]
  },
  {
    id: 6,
    name: 'BATTLEGROUND BLITZ',
    category: 'Gaming',
    fee: '₹100 / Player',
    prize: '1st: ₹1,000',
    teamSize: 'Individual (1v1)',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Drop in, gear up, and survive. Intercollegiate squad showdown for the ultimate chicken dinner.',
    coordinator: 'Ashid Ashraf (+91 99610 66921)',
    icon: Trophy,
    accent: 'from-amber-500 to-orange-600',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Individual participation only.',
      'No emulators or external triggers are allowed.',
      'Points will be calculated based on placement and finish points.',
      'Use of hacks, scripts, or unfair practices will result in immediate disqualification.',
      'Players must use their own stable mobile data/Wi-Fi.'
    ]
  },
  {
    id: 7,
    name: 'SHUTTER QUEST',
    category: 'Creative',
    fee: '₹100 / Person',
    prize: '1st: ₹800',
    teamSize: 'Individual',
    formUrl: REGISTRATION_FORM_URL,
    description: '📸 Theme: LITTLE THINGS, BIG STORIES. Capture the beauty hidden in the smallest details. Turn ordinary moments into extraordinary stories through your lens.',
    coordinator: 'Ziya Shejeer (+91 97464 72043)',
    icon: Camera,
    accent: 'from-sky-400 to-cyan-600',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Each participant can submit only ONE original photograph based on the theme Little Things, Big Stories.',
      'Photographs must capture small details, objects or moments creatively.',
      'Only basic editing is allowed; AI-generated images are not permitted.',
      'All selected photographs will be posted on the official TECHNOLOGIA Instagram page.',
      'The photograph receiving the highest number of genuine likes on the official Instagram page will be declared the First Prize winner.'
    ]
  },
  {
    id: 8,
    name: 'FACE CANVAS',
    category: 'Creative',
    fee: '₹150 / Team',
    prize: '1st: ₹1,000',
    teamSize: '2 Members',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Transform faces into futuristic cybernetic art, neon circuits, and sci-fi concepts.',
    coordinator: 'Gadha Sunil (+91 73067 23384)',
    icon: Palette,
    accent: 'from-fuchsia-500 to-purple-600',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    rules: [
      '2 members per team (1 artist + 1 model).',
      'Time limit: 60 minutes.',
      'Participants must bring their own skin-safe paints and brushes.',
      'Judging criteria: creativity, theme relevance, and neatness.'
    ]
  },
  {
    id: 9,
    name: 'DESIGNVERSE',
    category: 'Technical',
    fee: '₹100 / Person',
    prize: '1st: ₹1,500',
    teamSize: 'Individual',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Design and code a stunning, responsive web interface from scratch based on a surprise prompt.',
    coordinator: 'Jobson Babu (+91 75111-66980)',
    icon: Code2,
    accent: 'from-cyan-400 to-teal-500',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Individual participation only. Duration: 2 hours.',
      'Participants can use Figma, Canva, Adobe Express, and other approved design applications.',
      'Pre-designed templates and ready-made projects are not allowed. Designs must be created from scratch.',
      'The design topic will be announced at the beginning of the competition.'
    ]
  },
  {
    id: 10,
    name: 'DANCE DECODE',
    category: 'Non-Technical',
    fee: '₹500 / Person',
    prize: '1st: ₹3,000 | 2nd: ₹1,500',
    teamSize: 'Individual',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Showcase your dancing talent, creativity, and spontaneous moves in an exciting spot choreography challenge.',
    coordinator: 'Devikrishna K Devidasan (+91 89212 49709) Bettimol K J (+91 70126 81269)',
    icon: Music,
    accent: 'from-pink-500 to-purple-500',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Individual participation only.',
      'Participants will be given a song on the spot.',
      'A limited preparation time will be provided before the performance.',
      'Performance duration must not exceed 2 minutes.',
      'Judging will be based on creativity, rhythm, expressions, stage presence, and overall performance.',
      'The decision of the judges will be final and binding.'
    ]
  },
  {
    id: 11,
    name: 'GUESS THE GLYPH',
    category: 'Fun & Logic',
    fee: '₹100 / Team',
    prize: '1st: ₹800',
    teamSize: '2 Members',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Decode the symbols, connect the clues, and guess the hidden words! Test your observation and thinking skills in this fun-filled challenge.',
    coordinator: 'Sishan Noushad (+91 79943 78210)',
    icon: PenTool,
    accent: 'from-pink-500 to-rose-500',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    rules: [
      '2 members per team.',
      'Participants must identify the correct word, phrase, movie or object represented by the given emojis/symbols.',
      'Each question must be answered within the allotted time.',
      'Points will be awarded for each correct answer. The participant with the highest score will be declared the winner.'
    ]
  },
  {
    id: 12,
    name: 'EMOJI ENIGMA',
    category: 'Fun & Logic',
    fee: '₹100 / Person',
    prize: '1st: ₹800',
    teamSize: '2 Members',
    formUrl: REGISTRATION_FORM_URL,
    description: 'Decode the emojis, connect the clues, and guess the hidden movies, apps, brands and technology-related words. A fun challenge of teamwork and quick thinking!',
    coordinator: 'S Nabila (+91 88486 38552)',
    icon: Puzzle,
    accent: 'from-cyan-500 to-blue-600',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    rules: [
      'Each team must consist of exactly 2 members.',
      'Participants must identify the correct movie, app, brand or technology term represented by the given emojis.',
      'Each question must be answered within the allotted time.',
      'Points will be awarded for every correct answer. The team with the highest score will be declared the winner.',
      'The decision of the judges will be final and binding.'
    ]
  }
];

// ==========================================
// INITIAL DATA: TWO-DAY SCHEDULE
// ==========================================
const INITIAL_SCHEDULE = {
  day1: [
    {
      id: 101,
      time: '10:00 AM',
      title: 'Inauguration & Opening Ceremony',
      venue: 'Arafa Auditorium',
      category: 'Ceremony'
    },
    {
      id: 102,
      time: '11:30 AM',
      title: 'Guest Session',
      venue: 'Arafa Auditorium',
      category: 'Session'
    },
    {
      id: 103,
      time: '01:00 PM',
      title: 'Registration & Check-In',
      venue: 'Main Lobby Desk',
      category: 'General'
    },
    {
      id: 104,
      time: '01:15 PM',
      title: 'SYNAPSE STORM (Prelims)',
      venue: 'Classroom – 2nd Floor',
      category: 'Technical'
    },
    {
      id: 105,
      time: '01:15 PM',
      title: 'ZERO BUGS LEFT',
      venue: 'Computer Lab – Basement',
      category: 'Technical'
    },
    {
      id: 106,
      time: '01:30 PM',
      title: 'DANCE DECODE',
      venue: 'Arafa Auditorium',
      category: 'Cultural'
    },
    {
      id: 107,
      time: '02:30 PM',
      title: 'DESIGNVERSE',
      venue: 'Computer Lab – Basement',
      category: 'Creative'
    }
  ],
  day2: [
    {
      id: 201,
      time: '10:00 AM',
      title: 'Registration & Check-In',
      venue: 'Main Lobby Desk',
      category: 'General'
    },
    {
      id: 202,
      time: '10:30 AM',
      title: 'THE LAST PIXEL',
      venue: 'Open Courtyard',
      category: 'Creative'
    },
    {
      id: 203,
      time: '10:30 AM',
      title: 'GUESS THE GLYPH',
      venue: 'Seminar Hall',
      category: 'Fun'
    },
    {
      id: 204,
      time: '11:00 AM',
      title: 'GOAL RUSH',
      venue: 'Gaming Arena',
      category: 'Gaming'
    },
    {
      id: 205,
      time: '11:45 AM',
      title: 'PUZZLE PROTOCOL',
      venue: 'Computer Lab Basement',
      category: 'Technical'
    },
    {
      id: 206,
      time: '12:00 PM',
      title: 'Lunch Break',
      venue: 'Campus Food Court',
      category: 'Break'
    },
    {
      id: 207,
      time: '01:00 PM',
      title: 'BATTLEGROUND BLITZ',
      venue: 'Gaming Arena',
      category: 'Gaming'
    },
    {
      id: 208,
      time: '01:30 PM',
      title: 'EXIT 404 – TECH ESCAPE ROOM',
      venue: 'Seminar Hall',
      category: 'Technical'
    },
    {
      id: 209,
      time: '03:00 PM',
      title: 'Prize Distribution & Closing Ceremony',
      venue: 'Arafa Auditorium',
      category: 'Ceremony'
    }
  ]
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedEventModal, setSelectedEventModal] = useState(null);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [qrEvent, setQrEvent] = useState(INITIAL_EVENTS[0]);
  const [toast, setToast] = useState('');
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Schedule State
  const [activeDay, setActiveDay] = useState('day1');
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);
  const [editMode] = useState(false);
  const [newSlot, setNewSlot] = useState({ time: '', title: '', venue: '', category: 'Technical' });

  // Ambient Synth Audio (Web Audio API)
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const seqIntervalRef = useRef(null);
  const padOscsRef = useRef([]);
  const noiseBufferRef = useRef(null);
  const stepRef = useRef(0);

  // Canvas Particle Background Ref
  const canvasRef = useRef(null);

  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Inject Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&family=Orbitron:wght@600;700;800;900&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      try { document.head.removeChild(link); } catch {}
    };
  }, []);

  // Loading splash timeout
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  // Scroll listener for Back-to-Top
  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 450);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (seqIntervalRef.current) clearInterval(seqIntervalRef.current);
      padOscsRef.current.forEach(osc => {
        try { osc.stop(); } catch {}
      });
      if (audioCtxRef.current) {
        try { audioCtxRef.current.close(); } catch {}
      }
    };
  }, []);

  // Live volume slider update
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        audioPlaying ? volume * 0.65 : 0,
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [volume, audioPlaying]);

  // Countdown to January 21, 2027 09:00:00 IST
  useEffect(() => {
    const target = new Date('2027-01-21T09:00:00+05:30').getTime();
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Animated Canvas Particle Network
  useEffect(() => {
    if (loading) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(70, Math.floor((width * height) / 18000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(34,211,238,0.6)' : 'rgba(168,85,247,0.55)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 130) * 0.18})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [loading]);

  // ==========================================
  // WEB AUDIO API: 16-STEP CYBERPUNK SYNTHWAVE SEQUENCER
  // ==========================================
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const startAudioEngine = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (!masterGainRef.current) {
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(volume * 0.65, ctx.currentTime);
        masterGain.connect(ctx.destination);
        masterGainRef.current = masterGain;
      } else {
        masterGainRef.current.gain.setTargetAtTime(volume * 0.65, ctx.currentTime, 0.03);
      }

      if (!noiseBufferRef.current) {
        const bufferSize = ctx.sampleRate * 0.1;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        noiseBufferRef.current = buffer;
      }

      padOscsRef.current.forEach(osc => {
        try { osc.stop(); } catch {}
      });
      padOscsRef.current = [];

      const padFreqs = [130.81, 196.0];
      padFreqs.forEach(freq => {
        const osc = ctx.createOscillator();
        const padGain = ctx.createGain();
        const padFilter = ctx.createBiquadFilter();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        padFilter.type = 'lowpass';
        padFilter.frequency.setValueAtTime(420, ctx.currentTime);
        padGain.gain.setValueAtTime(0.08, ctx.currentTime);
        osc.connect(padFilter);
        padFilter.connect(padGain);
        padGain.connect(masterGainRef.current);
        osc.start();
        padOscsRef.current.push(osc);
      });

      if (seqIntervalRef.current) clearInterval(seqIntervalRef.current);

      const bassNotes = [
        65.41, 65.41, 65.41, 65.41,
        51.91, 51.91, 51.91, 51.91,
        58.27, 58.27, 58.27, 58.27,
        49.00, 49.00, 61.74, 65.41
      ];
      const arpNotes = [
        523.25, 622.25, 783.99, 1046.5,
        415.30, 523.25, 622.25, 830.61,
        466.16, 587.33, 698.46, 932.33,
        392.00, 493.88, 587.33, 783.99
      ];

      const playStep = () => {
        if (!audioCtxRef.current || !masterGainRef.current) return;
        const now = ctx.currentTime;
        const step = stepRef.current % 16;

        // 1. Electronic Kick Drum
        if (step % 4 === 0) {
          const kickOsc = ctx.createOscillator();
          const kickGain = ctx.createGain();
          kickOsc.type = 'sine';
          kickOsc.frequency.setValueAtTime(155, now);
          kickOsc.frequency.exponentialRampToValueAtTime(42, now + 0.12);
          kickGain.gain.setValueAtTime(0.75, now);
          kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          kickOsc.connect(kickGain);
          kickGain.connect(masterGainRef.current);
          kickOsc.start(now);
          kickOsc.stop(now + 0.17);
        }

        // 2. Crisp Hi-Hat
        if (step % 4 === 2 && noiseBufferRef.current) {
          const hatSource = ctx.createBufferSource();
          hatSource.buffer = noiseBufferRef.current;
          const hatFilter = ctx.createBiquadFilter();
          hatFilter.type = 'highpass';
          hatFilter.frequency.setValueAtTime(7500, now);
          const hatGain = ctx.createGain();
          hatGain.gain.setValueAtTime(0.22, now);
          hatGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          hatSource.connect(hatFilter);
          hatFilter.connect(hatGain);
          hatGain.connect(masterGainRef.current);
          hatSource.start(now);
          hatSource.stop(now + 0.06);
        }

        // 3. Punchy Synth Bassline
        if (step % 2 === 0) {
          const bassOsc = ctx.createOscillator();
          const bassFilter = ctx.createBiquadFilter();
          const bassGain = ctx.createGain();
          bassOsc.type = 'sawtooth';
          bassOsc.frequency.setValueAtTime(bassNotes[step], now);
          bassFilter.type = 'lowpass';
          bassFilter.Q.setValueAtTime(4, now);
          bassFilter.frequency.setValueAtTime(680, now);
          bassFilter.frequency.exponentialRampToValueAtTime(180, now + 0.18);
          bassGain.gain.setValueAtTime(0.32, now);
          bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          bassOsc.connect(bassFilter);
          bassFilter.connect(bassGain);
          bassGain.connect(masterGainRef.current);
          bassOsc.start(now);
          bassOsc.stop(now + 0.23);
        }

        // 4. Neon Futuristic Arpeggio
        const arpOsc = ctx.createOscillator();
        const arpGain = ctx.createGain();
        arpOsc.type = step % 3 === 0 ? 'square' : 'triangle';
        arpOsc.frequency.setValueAtTime(arpNotes[step], now);
        arpGain.gain.setValueAtTime(0.14, now);
        arpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        arpOsc.connect(arpGain);
        arpGain.connect(masterGainRef.current);
        arpOsc.start(now);
        arpOsc.stop(now + 0.13);

        stepRef.current = (step + 1) % 16;
      };

      playStep();
      seqIntervalRef.current = setInterval(playStep, 134);
      setAudioPlaying(true);
      showToast('Cyberpunk Synth Music Playing');
    } catch {
      showToast('Web Audio unavailable on this browser');
    }
  };

  const stopAudioEngine = () => {
    if (seqIntervalRef.current) {
      clearInterval(seqIntervalRef.current);
      seqIntervalRef.current = null;
    }
    padOscsRef.current.forEach(osc => {
      try { osc.stop(); } catch {}
    });
    padOscsRef.current = [];
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.03);
    }
    setAudioPlaying(false);
    showToast('Music Muted');
  };

  const toggleAudio = () => {
    if (!audioPlaying) {
      startAudioEngine();
    } else {
      stopAudioEngine();
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast('Event link copied! Share TECHNOLOGIA’27');
  };

  const handleAddSlot = () => {
    if (!newSlot.time || !newSlot.title) {
      showToast('Please enter time and event title');
      return;
    }
    setSchedule(prev => ({
      ...prev,
      [activeDay]: [...prev[activeDay], { ...newSlot, id: Date.now() }]
    }));
    setNewSlot({ time: '', title: '', venue: '', category: 'Technical' });
    showToast('Schedule slot added');
  };

  const handleDeleteSlot = (id) => {
    setSchedule(prev => ({
      ...prev,
      [activeDay]: prev[activeDay].filter(item => item.id !== id)
    }));
    showToast('Schedule slot removed');
  };

  const filteredEvents =
    activeCategory === 'All'
      ? INITIAL_EVENTS
      : INITIAL_EVENTS.filter(ev => ev.category === activeCategory);

  const navItems = ['HOME', 'ABOUT', 'EVENTS', 'SCHEDULE', 'COORDINATORS', 'REGISTER'];

  // ==========================================
  // LOADING SCREEN
  // ==========================================
  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] text-white px-4">
        <div className="relative mb-6 w-28 h-28 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-purple-500/30 border-b-purple-400 animate-spin" style={{ animationDirection: 'reverse' }} />
          <img
            src="/logo.png"
            alt="TECHNOLOGIA’27 Logo"
            className="w-16 h-16 rounded-full object-cover shadow-[0_0_20px_rgba(34,211,238,0.45)]"
          />
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-widest bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent text-center" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          TECHNOLOGIA’27
        </h1>
        <p className="mt-3 text-xs sm:text-sm tracking-[0.35em] text-cyan-300/80 uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          Initializing System...
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => {
              startAudioEngine();
              setLoading(false);
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-bold tracking-widest shadow-[0_0_20px_rgba(34,211,238,0.45)] hover:scale-105 transition-transform flex items-center gap-2"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <Volume2 className="w-4 h-4" /> ENTER WITH SOUND
          </button>
          <button
            onClick={() => setLoading(false)}
            className="px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 text-slate-300 text-xs tracking-widest hover:text-white transition-colors"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            SKIP
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden relative selection:bg-cyan-500/30 selection:text-cyan-200">
      <style>{`
        html { scroll-behavior: smooth; }
        .font-orbitron { font-family: 'Orbitron', sans-serif; }
        .font-mono-tech { font-family: 'JetBrains Mono', monospace; }
        .glass-card {
          background: rgba(15, 23, 42, 0.58);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }
        @keyframes glowPulse {
          0%, 100% { filter: drop-shadow(0 0 18px rgba(34,211,238,0.45)); }
          50% { filter: drop-shadow(0 0 32px rgba(168,85,247,0.65)); }
        }
        .animate-glow { animation: glowPulse 3.5s ease-in-out infinite; }
        @keyframes eqBar {
          0%, 100% { height: 25%; }
          50% { height: 100%; }
        }
        .eq-bar-1 { animation: eqBar 0.55s ease-in-out infinite; }
        .eq-bar-2 { animation: eqBar 0.42s ease-in-out infinite 0.12s; }
        .eq-bar-3 { animation: eqBar 0.62s ease-in-out infinite 0.24s; }
        .eq-bar-4 { animation: eqBar 0.48s ease-in-out infinite 0.08s; }
      `}</style>

      {/* Animated Background Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-65" />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 px-4 py-2.5 rounded-xl bg-slate-900/95 border border-cyan-400/50 text-cyan-200 text-xs font-mono-tech shadow-[0_0_20px_rgba(34,211,238,0.3)] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* ==========================================
          STICKY NAVBAR
      ========================================== */}
      <header className="sticky top-0 z-40 glass-card border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/logo.png"
              alt="TECHNOLOGIA’27 Logo"
              className="w-9 h-9 rounded-lg object-cover border border-cyan-400/40 shadow-[0_0_15px_rgba(34,211,238,0.4)]"
            />
            <div>
              <span className="font-orbitron font-extrabold text-sm sm:text-base tracking-wider bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                TECHNOLOGIA’27
              </span>
              <p className="text-[9px] font-mono-tech tracking-widest text-slate-400 -mt-1 hidden sm:block">
                ARAFA COLLEGE • BCA
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs font-mono-tech tracking-widest text-slate-300 hover:text-cyan-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleAudio}
              title={audioPlaying ? 'Mute Cyberpunk Music' : 'Play Cyberpunk Music'}
              className={`px-3.5 py-2 rounded-xl border transition-all flex items-center gap-2 text-xs font-mono-tech font-semibold ${
                audioPlaying
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.4)]'
                  : 'border-purple-400/50 bg-purple-500/15 text-purple-200 hover:bg-purple-500/25 hover:border-cyan-400 shadow-[0_0_15px_rgba(168,85,247,0.25)]'
              }`}
            >
              {audioPlaying ? <Volume2 className="w-4 h-4 text-cyan-300" /> : <Music className="w-4 h-4 text-purple-300" />}
              <span>{audioPlaying ? 'MUTE' : 'PLAY MUSIC'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl border border-white/10 bg-white/5 text-slate-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-slate-950/95 px-4 py-4 flex flex-col gap-3">
            {navItems.map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-mono-tech tracking-widest text-slate-200 hover:text-cyan-400 py-2 border-b border-white/5"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ==========================================
            HERO SECTION
        ========================================== */}
        <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16 sm:py-24">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 text-xs font-mono-tech tracking-widest mb-6">
              <Zap className="w-3.5 h-3.5" />
              <span>JAN 21 & 22, 2027 • TWO-DAY INTERCOLLEGIATE FEST</span>
            </div>

            <h1 className="font-orbitron font-black text-4xl sm:text-6xl lg:text-8xl tracking-tight leading-tight bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-glow">
              TECHNOLOGIA’27
            </h1>

            <p className="mt-4 font-mono-tech text-sm sm:text-lg tracking-[0.35em] text-purple-300 font-semibold">
              CODE. CREATE. CONQUER.
            </p>

            <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Organized by the <span className="text-cyan-300 font-medium">Department of Computer Applications</span>,{' '}
              <span className="text-white font-medium">Arafa College of Arts & Science</span>, Pezhakkappilly, Muvattupuzha, Kerala.
            </p>

            {/* Live Countdown Timer */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto">
              {[
                { label: 'DAYS', value: timeLeft.days },
                { label: 'HOURS', value: timeLeft.hours },
                { label: 'MINUTES', value: timeLeft.minutes },
                { label: 'SECONDS', value: timeLeft.seconds }
              ].map(unit => (
                <div key={unit.label} className="glass-card border border-cyan-400/25 rounded-2xl p-4 shadow-[0_0_25px_rgba(34,211,238,0.1)]">
                  <div className="font-orbitron text-3xl sm:text-4xl font-bold text-white">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="font-mono-tech text-[10px] tracking-widest text-cyan-300 mt-1">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#events"
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-orbitron text-xs sm:text-sm font-bold tracking-wider shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:scale-105 transition-transform flex items-center gap-2"
              >
                EXPLORE EVENTS <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#register"
                className="px-7 py-3.5 rounded-xl border border-purple-400/50 bg-purple-500/15 text-purple-200 font-orbitron text-xs sm:text-sm font-bold tracking-wider hover:bg-purple-500/25 hover:border-cyan-400 transition-all"
              >
                REGISTER NOW
              </a>
              <button
                onClick={handleShare}
                className="p-3.5 rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                title="Share Fest"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* ==========================================
            ABOUT SECTION
        ========================================== */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <p className="font-mono-tech text-xs tracking-[0.3em] text-cyan-400 uppercase">About The Fest</p>
            <h2 className="font-orbitron text-2xl sm:text-4xl font-bold text-white mt-2">
              WHERE INNOVATION MEETS COMPETITION
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card border border-white/10 rounded-2xl p-6">
              <Layers className="w-8 h-8 text-cyan-400 mb-4" />
              <h3 className="font-orbitron text-lg font-bold text-white mb-2">12 Flagship Events</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                From intense debugging and puzzle protocols to BGMI, PES, escape rooms, and creative challenges—designed to test every talent.
              </p>
            </div>
            <div className="glass-card border border-white/10 rounded-2xl p-6">
              <Users className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="font-orbitron text-lg font-bold text-white mb-2">Intercollegiate Reach</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Bringing together brilliant students from arts, science, and engineering colleges across Ernakulam and all over Kerala.
              </p>
            </div>
            <div className="glass-card border border-white/10 rounded-2xl p-6">
              <Award className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="font-orbitron text-lg font-bold text-white mb-2">Hosted by BCA, Arafa</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Curated by the Department of Computer Applications at Arafa College of Arts & Science, Pezhakkappilly, Muvattupuzha.
              </p>
            </div>
          </div>
        </section>

        {/* ==========================================
            EVENTS SECTION (12 CARDS)
        ========================================== */}
        <section id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-10">
            <p className="font-mono-tech text-xs tracking-[0.3em] text-purple-400 uppercase">Competitions</p>
            <h2 className="font-orbitron text-2xl sm:text-4xl font-bold text-white mt-2">
              12 ELECTRIFYING EVENTS
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
            {['All', 'Technical', 'Non-Technical', 'Gaming', 'Creative', 'Fun & Logic'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono-tech tracking-wider transition-all border ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 text-white shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Event Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(ev => {
              const IconComp = ev.icon;
              return (
                <div
                  key={ev.id}
                  className="group glass-card border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={ev.image}
                      alt={ev.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent" />
                    <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono-tech font-bold bg-gradient-to-r ${ev.accent} text-white`}>
                      {ev.category}
                    </span>
                    <div className="absolute bottom-3 right-3 w-9 h-9 rounded-xl bg-slate-900/85 border border-white/15 flex items-center justify-center text-cyan-300">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-orbitron text-lg font-bold text-white">{ev.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 flex-1 leading-relaxed">{ev.description}</p>

                    <div className="mt-4 pt-4 border-t border-white/10 space-y-1.5 text-xs font-mono-tech text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Fee:</span>
                        <span className="text-cyan-300 font-semibold">{ev.fee}</span>
                      </div>
                      {ev.prize && (
                        <div className="flex justify-between items-center bg-amber-500/10 border border-amber-400/25 rounded-lg px-2 py-1 mt-1">
                          <span className="text-amber-300 flex items-center gap-1">
                            <Trophy className="w-3 h-3" /> Prize:
                          </span>
                          <span className="text-amber-200 font-semibold">{ev.prize}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-slate-400">Format:</span>
                        <span>{ev.teamSize}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        Coord: <span className="text-slate-200">{ev.coordinator}</span>
                      </div>
                    </div>

                    <div className="mt-5 flex gap-2">
                      <button
                        onClick={() => setSelectedEventModal(ev)}
                        className="flex-1 py-2.5 rounded-xl border border-white/15 bg-white/5 text-xs font-mono-tech text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                      >
                        RULES
                      </button>
                      <a
                        href={ev.formUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex-1 py-2.5 rounded-xl bg-gradient-to-r ${ev.accent} text-white text-xs font-orbitron font-bold tracking-wider text-center hover:opacity-90 transition-opacity flex items-center justify-center gap-1`}
                      >
                        REGISTER <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==========================================
            TWO-DAY SCHEDULE
        ========================================== */}
        <section id="schedule" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-10">
            <p className="font-mono-tech text-xs tracking-[0.3em] text-cyan-400 uppercase">Timeline</p>
            <h2 className="font-orbitron text-2xl sm:text-4xl font-bold text-white mt-2">
              EVENT SCHEDULE
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveDay('day1')}
                className={`px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold border transition-all ${
                  activeDay === 'day1'
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.25)]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                DAY 1 • JAN 21
              </button>
              <button
                onClick={() => setActiveDay('day2')}
                className={`px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold border transition-all ${
                  activeDay === 'day2'
                    ? 'bg-purple-500/20 border-purple-400 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.25)]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                DAY 2 • JAN 22
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {schedule[activeDay].map(slot => (
              <div
                key={slot.id}
                className="glass-card border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-cyan-400/35 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/30 font-mono-tech text-xs text-cyan-300 shrink-0 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {slot.time}
                  </div>
                  <div>
                    <h4 className="font-orbitron text-sm sm:text-base font-bold text-white">{slot.title}</h4>
                    <p className="text-xs font-mono-tech text-slate-400 mt-0.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-purple-400" /> {slot.venue} • {slot.category}
                    </p>
                  </div>
                </div>
                {editMode && (
                  <button
                    onClick={() => handleDeleteSlot(slot.id)}
                    className="self-end sm:self-center p-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25"
                    title="Delete Slot"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {editMode && (
            <div className="mt-6 glass-card border border-cyan-400/30 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                placeholder="Time (e.g. 05:00 PM)"
                value={newSlot.time}
                onChange={e => setNewSlot({ ...newSlot, time: e.target.value })}
                className="px-3 py-2 rounded-xl bg-slate-900/90 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
              <input
                placeholder="Event Title"
                value={newSlot.title}
                onChange={e => setNewSlot({ ...newSlot, title: e.target.value })}
                className="px-3 py-2 rounded-xl bg-slate-900/90 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400 sm:col-span-2"
              />
              <button
                onClick={handleAddSlot}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-orbitron font-bold flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> ADD SLOT
              </button>
            </div>
          )}
        </section>

        {/* ==========================================
            COORDINATORS SECTION
        ========================================== */}
        <section id="coordinators" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <p className="font-mono-tech text-xs tracking-[0.3em] text-cyan-400 uppercase">Leadership & Desk</p>
            <h2 className="font-orbitron text-2xl sm:text-4xl font-bold text-white mt-2">
              FEST COORDINATORS
            </h2>
            <div className="mt-5 flex justify-center">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white text-xs font-orbitron font-bold tracking-wider shadow-[0_0_20px_rgba(236,72,153,0.35)] hover:opacity-95 transition-opacity"
              >
                FOLLOW @TECHNOLOGIA2K27 ON INSTAGRAM <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Staff Coordinators */}
          <div className="mb-12">
            <h3 className="font-orbitron text-sm sm:text-base font-bold text-cyan-300 tracking-wider uppercase mb-5 flex items-center gap-2">
              <Users className="w-4 h-4" /> Staff Coordinators & HoD
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STAFF_COORDINATORS.map(staff => (
                <div
                  key={staff.id}
                  className={`glass-card rounded-2xl p-5 transition-all ${
                    staff.highlighted
                      ? 'border-2 border-cyan-400 bg-cyan-500/10 shadow-[0_0_24px_rgba(34,211,238,0.22)]'
                      : 'border border-y-red-700 hover:border-cyan-400/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono-tech uppercase tracking-widest text-purple-300">
                      {staff.department}
                    </span>
                    
                  </div>
                  <h4 className="font-orbitron text-base font-bold text-white mt-1.5">
                    {staff.name}
                  </h4>
                  <p className="text-xs text-cyan-300 font-mono-tech mt-1">
                    {staff.designation}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono-tech text-slate-300">
                    <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className={staff.highlighted ? 'text-cyan-200 font-semibold' : ''}>{staff.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Coordinators */}
          <div>
            <h3 className="font-orbitron text-sm sm:text-base font-bold text-purple-300 tracking-wider uppercase mb-5 flex items-center gap-2">
              <Users className="w-4 h-4" /> Student Coordinators
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {STUDENT_COORDINATORS.map((student, idx) => {
                const isFirstRow = idx < 3 || student.highlighted;
                return (
                  <div
                    key={student.id}
                    className={`glass-card rounded-2xl p-5 transition-all ${
                      isFirstRow
                        ? 'border-2 border-purple-400 bg-purple-500/10 shadow-[0_0_22px_rgba(192,132,252,0.2)]'
                        : 'border border-white/10 hover:border-purple-400/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-orbitron text-base font-bold text-white">
                        {student.name}
                      </h4>
                      
                    </div>
                    <p className="text-xs text-purple-300 font-mono-tech mt-1">
                      {student.designation}
                    </p>
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono-tech text-slate-300">
                      <Phone className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span className={isFirstRow ? 'text-purple-100 font-semibold' : ''}>{student.phone}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==========================================
            REGISTRATION SECTION (GOOGLE FORMS + QR HUB)
        ========================================== */}
        <section id="register" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-10">
            <p className="font-mono-tech text-xs tracking-[0.3em] text-purple-400 uppercase">Join The Arena</p>
            <h2 className="font-orbitron text-2xl sm:text-4xl font-bold text-white mt-2">
              GOOGLE FORM & QR REGISTRATION
            </h2>
          </div>

          <div className="glass-card border border-white/10 rounded-3xl p-6 sm:p-8">
            <div className="mb-6 p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-200 text-xs flex items-start gap-3">
              <QrCode className="w-5 h-5 shrink-0 text-cyan-400 mt-0.5" />
              <p>
                <strong>How to Confirm Your Entry:</strong> Open our single <strong>Google Form</strong> (or scan the QR code), choose your event, get the UPI QR scanner from the concerned coordinator, pay the exact fee, and <strong>upload your payment receipt screenshot + 12-digit UTR number</strong> to submit.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
              {/* Event Selector List */}
              <div className="lg:col-span-3 space-y-2.5">
                <label className="block font-mono-tech text-xs text-slate-400 uppercase tracking-widest mb-2">
                  Select Event to Register
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                  {INITIAL_EVENTS.map(ev => {
                    const isActive = qrEvent.id === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setQrEvent(ev)}
                        className={`text-left p-3 rounded-xl border transition-all ${
                          isActive
                            ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                            : 'bg-slate-900/60 border-white/10 text-slate-300 hover:border-cyan-400/40'
                        }`}
                      >
                        <div className="font-orbitron text-xs font-bold truncate">{ev.name}</div>
                        <div className="flex justify-between items-center mt-1 text-[10px] font-mono-tech text-slate-400">
                          <span>{ev.fee}</span>
                          <span className="text-cyan-300">{ev.teamSize}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Event QR & Direct Link Card */}
              <div className="lg:col-span-2 bg-slate-900/80 border border-cyan-400/30 rounded-2xl p-5 text-center flex flex-col items-center">
                <span className="text-[10px] font-mono-tech uppercase tracking-widest text-purple-300">
                  {qrEvent.category}
                </span>
                <h3 className="font-orbitron text-lg font-bold text-white mt-1">
                  {qrEvent.name}
                </h3>
                <p className="text-xs font-mono-tech text-cyan-300 mt-1">
                  {qrEvent.fee} • {qrEvent.teamSize}
                </p>

                <div className="my-4 p-3 bg-white rounded-2xl shadow-[0_0_25px_rgba(34,211,238,0.25)]">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(qrEvent.formUrl)}`}
                    alt={`${qrEvent.name} Google Form QR Code`}
                    className="w-40 h-40 object-contain"
                  />
                </div>
                <p className="text-[11px] font-mono-tech text-slate-400 mb-4">
                  Scan with any phone camera to open the Google Form
                </p>

                <a
                  href={qrEvent.formUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full py-3 rounded-xl bg-gradient-to-r ${qrEvent.accent} text-white font-orbitron text-xs font-bold tracking-wider flex items-center justify-center gap-2 hover:opacity-95 transition-opacity`}
                >
                  OPEN GOOGLE FORM <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==========================================
          FOOTER
      ========================================== */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 py-10 px-4 text-center">
        <div className="flex justify-center mb-3">
          <img
            src="/logo.png"
            alt="TECHNOLOGIA’27 Logo"
            className="w-12 h-12 rounded-xl object-cover border border-cyan-400/30 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
          />
        </div>
        <h3 className="font-orbitron text-lg font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          TECHNOLOGIA’27
        </h3>
        <p className="text-xs font-mono-tech tracking-widest text-slate-400 mt-1">
          CODE. CREATE. CONQUER. • JAN 21 & 22, 2027
        </p>
        <p className="text-[11px] text-slate-500 mt-4">
          © 2027 Department of Computer Applications, Arafa College of Arts & Science. All Rights Reserved.
        </p>
      </footer>

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:-translate-y-1 transition-all"
          aria-label="Back to Top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* ==========================================
          FLOATING MINI AUDIO PLAYER (BOTTOM-LEFT)
      ========================================== */}
      <div className="fixed bottom-5 left-4 sm:left-6 z-40 glass-card border border-cyan-400/35 rounded-2xl px-3.5 py-2.5 shadow-[0_0_25px_rgba(34,211,238,0.18)] flex items-center gap-3 max-w-[calc(100vw-5.5rem)]">
        <button
          onClick={toggleAudio}
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all ${
            audioPlaying
              ? 'bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.5)]'
              : 'bg-white/10 text-cyan-300 hover:bg-cyan-500/20 border border-cyan-400/40'
          }`}
          aria-label={audioPlaying ? 'Mute Music' : 'Play Music'}
        >
          {audioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-orbitron text-[10px] sm:text-[11px] font-bold tracking-wider text-white truncate">
              TECHNOLOGIA’27 — SYNTH
            </span>
            <div className="flex items-end gap-[2px] h-3 shrink-0">
              <span className={`w-[2.5px] rounded-full bg-cyan-400 ${audioPlaying ? 'eq-bar-1' : 'h-1 opacity-40'}`} />
              <span className={`w-[2.5px] rounded-full bg-purple-400 ${audioPlaying ? 'eq-bar-2' : 'h-1.5 opacity-40'}`} />
              <span className={`w-[2.5px] rounded-full bg-cyan-300 ${audioPlaying ? 'eq-bar-3' : 'h-1 opacity-40'}`} />
              <span className={`w-[2.5px] rounded-full bg-blue-400 ${audioPlaying ? 'eq-bar-4' : 'h-1.5 opacity-40'}`} />
            </div>
          </div>

          <div className="flex items-center gap-2 mt-1">
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={e => setVolume(parseFloat(e.target.value))}
              className="w-20 sm:w-24 h-1 accent-cyan-400 cursor-pointer bg-white/15 rounded-lg"
              aria-label="Music Volume"
            />
            <span className="font-mono-tech text-[10px] text-cyan-300 w-7">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* ==========================================
          MODAL: EVENT RULES & REGULATIONS
      ========================================== */}
      {selectedEventModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedEventModal(null)}
        >
          <div
            className="glass-card border border-cyan-400/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedEventModal(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-[10px] font-mono-tech uppercase tracking-widest text-cyan-300">
              {selectedEventModal.category} • {selectedEventModal.fee}
            </span>
            <h3 className="font-orbitron text-xl font-bold text-white mt-1">
              {selectedEventModal.name}
            </h3>
            {selectedEventModal.prize && (
              <p className="text-xs font-mono-tech text-amber-300 mt-1 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5" /> Prize: {selectedEventModal.prize}
              </p>
            )}
            <p className="text-xs font-mono-tech text-slate-400 mt-1">
              Coordinator: {selectedEventModal.coordinator}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-200 list-disc pl-5">
              {selectedEventModal.rules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
            <a
              href={selectedEventModal.formUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-orbitron text-xs font-bold tracking-wider flex items-center justify-center gap-2"
            >
              OPEN GOOGLE FORM FOR {selectedEventModal.name} <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL: GALLERY LIGHTBOX
      ========================================== */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div className="max-w-3xl w-full relative" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute -top-12 right-0 p-2 rounded-xl bg-white/10 text-white hover:bg-white/20"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl border border-white/15"
            />
            <p className="text-center font-orbitron text-sm text-white mt-3">{lightboxImg.title}</p>
          </div>
        </div>
      )}
    </div>
  );
}