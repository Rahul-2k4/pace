
import { useState, useEffect, useRef, useCallback } from "react";
import { Instagram, ChevronLeft, ChevronRight } from "lucide-react";
import "../team-marquee.css";

/* ---------------- TEAM DATA ---------------- */

const teams = {
    te: [
        {
            name: "Shivani Dogra",
            role: "Secretary",
            image: "../src/assets/TE-shivani.jpeg",
            instagram: "https://www.instagram.com/__shivani.8888?igsh=MXJrcHhrdWl5YjZ6dw==",
        },
        {
            name: "Dheeraj Pandey",
            role: "Secretary",
            image: "../src/assets/TE-pandu.jpeg",
            instagram: "https://www.instagram.com/dheerajpandey5513?igsh=MTU3Z3hpNnkwZ2dmMg==",
        },
        {
            name: "Sanshey",
            role: "Technical Head",
            image: "../src/assets/TE-me2.jpeg",
            instagram: "https://www.instagram.com/09_s.unshine?igsh=cG42a3o0cmg0dWJq",
        },
        {
            name: "Aditya Mahala",
            role: "Technical Head",
            image: "../src/assets/TE-mahala.jpeg",
            instagram: "https://www.instagram.com/viper_2324?igsh=dGx5cWN5b3gycGFq",
        },
        {
            name: "Piyush Kumar",
            role: "Management Head",
            image: "../src/assets/TE-piyush.jpeg",
            instagram: "https://www.instagram.com/piyushkumar__7?igsh=MXAxazh5aDNlaHd0Zg==",
        },
        {
            name: "Keshav Dangi",
            role: "Social Media Head",
            image: "../src/assets/TE-keshuu.jpeg",
            instagram: "https://www.instagram.com/keshavv_choudhary12?igsh=cHRzM2ZoM3Rtdmhr",
        },
        {
            name: "Ayush Bajetha",
            role: "Social Media Head",
            image: "../src/assets/TE-ayush.jpeg",
            instagram: "https://www.instagram.com/ayush_bajetha?igsh=bXk2dXB4ZzBlN2U1",
        },
        {
            name: "Rahul Triphati",
            role: "Technical Head",
            image: "../src/assets/TE-rahul.jpeg",
            instagram: "https://www.instagram.com/_rahul2k4?igsh=MWRmbXQ3aXM2ZXEydA==",
        },
        {
            name: "Shivang",
            role: "Sponsorship Head",
            image: "../src/assets/TE-shivang1.jpeg",
            instagram: "https://www.instagram.com/shiv_xng22?igsh=MXYxdnZ0ZXQ4OHFpeA==",
        },
        {
            name: "Kuldeep Bishnoi",
            role: "Designing Head",
            image: "../src/assets/TE-kuldeep.png",
            instagram: "https://www.instagram.com/_rk_15_03?igsh=MWFwbmRoZ2V3cG1zMA==",
        },
        {
            name: "Lalit Makhan Singh",
            role: "Registration Head",
            image: "../src/assets/TE-lalit.jpeg",
            instagram: "https://www.instagram.com/lalitsingh2004?igsh=bHo1OW03bTRqOGR6",
        },
        {
            name: "Paramjeet Singh",
            role: "Treasurer",
            image: "../src/assets/TE-param.jpeg",
            instagram: "https://www.instagram.com/paramjeet.20?igsh=MWg0MG5sbm92eTZnbg==",
        },
        {
            name: "Divyanshi",
            role: "Management Head",
            image: "../src/assets/TE-divyanshi.jpeg",
            instagram: "https://www.instagram.com/_diva_.314?igsh=bXJ4MWJ3Yms2ZGU=",
        },
        {
            name: "Aakash",
            role: "PR head",
            image: "../src/assets/TE-akash.jpeg",
            instagram: "https://www.instagram.com/aakashxyadav_?igsh=dHJrdTJld283N3p2",
        },
    ],

    faculty: [
        {
            name: "Mr. Vishal Pardeshi",
            role: "Physical Director",
            image: "../src/assets/FAC-pd.jpeg",
            instagram: "#",
        },
        {
            name: "Prof. Asha P Sathe",
            role: "Faculty Incharge",
            image: "../src/assets/FAC-ash.jpeg",
            instagram: "#",
        },
        {
            name: "Mrs. Swati Salunkhe",
            role: "Faculty Member",
            image: "../src/assets/FAC-swati.jpeg",
            instagram: "#",
        },
    ],

    se: [
        {
            name: "Himanshu",
            role: "Joint Secretary",
            image: "../src/assets/SE-himanshu.jpeg",
            instagram: "https://www.instagram.com/himanshu_r27?igsh=MTNjN3F2djFhZnFudQ==",
        },
        {
            name: "Sagar",
            role: "Joint Secretary",
            image: "../src/assets/SE-sagar.jpeg",
            instagram: "https://www.instagram.com/sagar_d_2803?igsh=djNnb2luZnprbDNq",
        },
        {
            name: "Yogesh",
            role: "Joint Secretary",
            image: "../src/assets/SE-yogesh.jpeg",
            instagram: "https://www.instagram.com/jakhar_37?igsh=YTg1NW5mdnc5MXll",
        },
        {
            name: "Ritika",
            role: "Joint Secretary",
            image: "../src/assets/SE-ritika.jpeg",
            instagram: "https://www.instagram.com/ritikagautam375?igsh=a3p5ZjJqNjh3ZTA4",
        },
        {
            name: "Mahinder",
            role: "Joint Secretary",
            image: "../src/assets/SE-mah.jpeg",
            instagram: "https://www.instagram.com/jani_the0036?igsh=MW90dGpsaGpkYmRkYg==",
        },
        {
            name: "Shomya",
            role: "Joint Secretary",
            image: "../src/assets/SE-shomya.jpeg",
            instagram: "https://www.instagram.com/ranjan.shomya/",
        },
        {
            name: "Lokesh",
            role: "Joint Secretary",
            image: "../src/assets/SE-lokesh.jpeg",
            instagram: "https://www.instagram.com/_lokesh_vats?utm_source=qr&igsh=MWFzeXVpMG4zcGEyZQ==",
        },
        {
            name: "Aysha",
            role: "Joint Secretary",
            image: "../src/assets/SE-ayesha.png",
            instagram: "https://www.instagram.com/ayshabisht_12?utm_source=qr&igsh=MWs4bHhpcW00eTByeA==",
        },
        {
            name: "Sidhi",
            role: "Joint Secretary",
            image: "../src/assets/SE-siddhi.png",
            instagram: "https://www.instagram.com/_.siddhiii06?igsh=Nmg0Y2Y4dWh0cGtn&utm_source=qr",
        },
        {
            name: "Navdeep",
            role: "Joint Secretary",
            image: "../src/assets/SE-navdeep.png",
            instagram: "https://www.instagram.com/_bynv_/",
        },
        {
            name: "Punit",
            role: "Joint Secretary",
            image: "../src/assets/SE-puneet.png",
            instagram: "https://www.instagram.com/punit_phogat16?igsh=MTA3OHNjZm93bWF5OA==",
        },

        {
            name: "Manjeet",
            role: "Joint Secretary",
            image: "../src/assets/SE-manjeet.jpeg",
            instagram: "https://www.instagram.com/manusingh090?utm_source=qr&igsh=MWxqNmE4cW8yZ2NnbQ==",
        },
        {
            name: "Rahul",
            role: "Joint Secretary",
            image: "../src/assets/SE-rahul.jpeg",
            instagram: "https://www.instagram.com/r.ahul_0018?igsh=N2NmcDV1MW05dGk1",
        },
        {
            name: "Rohan",
            role: "Joint Secretary",
            image: "../src/assets/SE-rohan.jpeg",
            instagram: "https://www.instagram.com/rohanchoudhary21?igsh=c3l6YXRzcW95MDFy",
        },
        {
            name: "Lakhshya ",
            role: "Joint Secretary",
            image: "../src/assets/SE-lakshya.jpeg",
            instagram: "https://www.instagram.com/lakshya.y_?igsh=ejUxa3lidnlxNWdn",
        },
        {
            name: "Anagha",
            role: "Joint Secretary",
            image: "../src/assets/SE-anagha.png",
            instagram: "https://www.instagram.com/_a_nagha_._?utm_source=qr&igsh=ZWw4NW40M3Y0OWQ5",
        },
        {
            name: "Akash",
            role: "Joint Secretary",
            image: "../src/assets/SE-akash.png",
            instagram: "https://www.instagram.com",
        },
        {
            name: "Shivansh",
            role: "Joint Secretary",
            image: "../src/assets/SE-shivansh.jpeg",
            instagram: "https://www.instagram.com/shivanshhh_28?igsh=MTVwYW80YmJieWFicg==",
        }, {
            name: "Tanu",
            role: "Joint Secretary",
            image: "../src/assets/SE-tanu.jpeg",
            instagram: "#",
        },
    ],
    event: [
        {
            name: "Akash Takhar",
            role: "Kabaddi Head",
            image: "../src/assets/EH-akash.jpeg",
            instagram: "#",
        },
        {
            name: "Millan Patra",
            role: "Basketball Head",
            image: "../src/assets/EH-millan.jpeg",
            instagram: "#",
        },
        {
            name: "Ajay",
            role: "Basketball Head",
            image: "../src/assets/EH-ajay.jpeg",
            instagram: "#",
        },
        {
            name: "Ritika",
            role: "Squash Head",
            image: "../src/assets/EH-ritika.jpeg",
            instagram: "#",
        },
        {
            name: "Shivang",
            role: "Squash Head",
            image: "../src/assets/TE-shivang1.jpeg",
            instagram: "#",
        },
        {
            name: "Sunandha",
            role: "Football Head",
            image: "../src/assets/EH-sunandha.jpeg",
            instagram: "#",
        },
        {
            name: "Manish",
            role: "Football Head",
            image: "../src/assets/EH-manish.jpeg",
            instagram: "#",
        },
        {
            name: "Laxmi",
            role: "Volleyball Head",
            image: "../src/assets/EH-laxmi.jpeg",
            instagram: "#",
        },
        {
            name: "Mohit",
            role: "Volleyball Head",
            image: "../src/assets/EH-mohitk.jpeg",
            instagram: "#",
        },
        {
            name: "Sweta",
            role: "Cricket Head",
            image: "../src/assets/EH-shweta.jpeg",
            instagram: "#",
        },
        {
            name: "Mohit",
            role: "Cricket Head",
            image: "../src/assets/EH-mohit.jpeg",
            instagram: "#",
        },
        {
            name: "Shivani",
            role: "Badminton Head",
            image: "../src/assets/EH-shivani.jpeg",
            instagram: "#",
        },
        {
            name: "Daksh",
            role: "Badminton Head",
            image: "../src/assets/EH-daksh.jpeg",
            instagram: "#",
        },
        {
            name: "Sonali",
            role: "Table Tennis Head",
            image: "../src/assets/EH-sonali.jpeg",
            instagram: "#",
        },
        {
            name: "Akash",
            role: "Table Tennis Head",
            image: "../src/assets/EH-akashtt.jpeg",
            instagram: "#",
        },
        {
            name: "Pooja",
            role: "Lawn Tennis Head",
            image: "../src/assets/EH-pooja.jpeg",
            instagram: "#",
        },
        {
            name: "Rayan",
            role: "Lawn Tennis Head",
            image: "../src/assets/EH-rayan.jpeg",
            instagram: "#",
        },
        {
            name: "Kajal",
            role: "Chess Head",
            image: "../src/assets/EH-kajal.jpeg",
            instagram: "#",
        },
        {
            name: "Anirudh",
            role: "Chess Head",
            image: "../src/assets/EH-anirudh.jpeg",
            instagram: "#",
        },
    ],
};

/* ---------------- COMPONENT ---------------- */

const TeamMarqueeRow = ({ members, direction = 'left', manualShift = 0 }) => {
    const trackRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const startX = useRef(0);
    const currentX = useRef(0);
    const lastX = useRef(0);
    const velocity = useRef(0);
    const animationRef = useRef(null);
    const isHovered = useRef(false);

    // Constants
    const CARD_WIDTH = 280;
    const GAP = 24;
    const TOTAL_ITEM_WIDTH = CARD_WIDTH + GAP;

    // Duplicate for infinite Loop
    // [Buffer][View][Buffer] - 3 copies minimum for safety
    const displayMembers = [...members, ...members, ...members, ...members, ...members, ...members];
    const SINGLE_SET_WIDTH = members.length * TOTAL_ITEM_WIDTH;

    // Apply manual shift from buttons
    useEffect(() => {
        if (manualShift !== 0) {
            currentX.current += manualShift;
            velocity.current = manualShift * 0.1; // Add some momentum in that direction
        }
    }, [manualShift]);

    // Initial Setup
    useEffect(() => {
        // Center it roughly
        if (currentX.current === 0) {
            if (direction === 'left') {
                currentX.current = -SINGLE_SET_WIDTH;
            } else {
                currentX.current = -SINGLE_SET_WIDTH * 2;
            }
        }
    }, [SINGLE_SET_WIDTH]);

    const animate = useCallback(() => {
        if (!isDragging && !isHovered.current) {
            // Auto Scroll
            if (direction === 'left') {
                currentX.current -= 1;
            } else {
                currentX.current += 1;
            }
        } else if (!isDragging && Math.abs(velocity.current) > 0.1) {
            // Momentum
            currentX.current += velocity.current;
            velocity.current *= 0.95;
        }

        // Infinite Loop (Seamless Reset)
        // Left-moving reset
        if (currentX.current <= -SINGLE_SET_WIDTH * 2) {
            currentX.current += SINGLE_SET_WIDTH;
        }
        // Right-moving reset
        else if (currentX.current >= -SINGLE_SET_WIDTH) {
            currentX.current -= SINGLE_SET_WIDTH;
        }

        if (trackRef.current) {
            trackRef.current.style.transform = `translateX(${currentX.current}px)`;
        }

        animationRef.current = requestAnimationFrame(animate);
    }, [direction, isDragging, SINGLE_SET_WIDTH]);

    useEffect(() => {
        animationRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationRef.current);
    }, [animate]);

    // --- EVENTS ---
    const handleMouseDown = (e) => {
        setIsDragging(true);
        startX.current = e.pageX;
        lastX.current = e.pageX;
        velocity.current = 0;
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX;
        const delta = x - lastX.current;

        currentX.current += delta;
        velocity.current = delta;
        lastX.current = x;

        if (trackRef.current) {
            trackRef.current.style.transform = `translateX(${currentX.current}px)`;
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseEnter = () => {
        isHovered.current = true;
    };

    const handleMouseLeave = () => {
        isHovered.current = false;
        setIsDragging(false);
    };

    const handleTouchStart = (e) => {
        setIsDragging(true);
        startX.current = e.touches[0].pageX;
        lastX.current = e.touches[0].pageX;
        velocity.current = 0;
    }

    const handleTouchMove = (e) => {
        if (!isDragging) return;
        const x = e.touches[0].pageX;
        const delta = x - lastX.current;
        currentX.current += delta;
        velocity.current = delta;
        lastX.current = x;
        if (trackRef.current) {
            trackRef.current.style.transform = `translateX(${currentX.current}px)`;
        }
    }

    return (
        <div
            className="w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
        >
            <div
                ref={trackRef}
                className="flex gap-6 w-max"
                style={{ willChange: 'transform' }}
            >
                {displayMembers.map((member, i) => (
                    <div key={`${member.name}-${i}`} className="team-marquee-card">
                        <div className="team-marquee-avatar">
                            {/* pointer-events-none prevents image drag from interfering with container drag */}
                            <img src={member.image} alt={member.name} loading="lazy" className="pointer-events-none" />
                        </div>
                        <h3 className="team-marquee-name">{member.name}</h3>
                        <p className="team-marquee-role">{member.role}</p>
                        <div className="team-social-links">
                            <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="team-social-link instagram">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default function TeamSection() {
    const [activeTab, setActiveTab] = useState("te");
    const [manualShift, setManualShift] = useState(0); // Trigger for manual button shift
    const teamMembers = teams[activeTab] || [];

    const midpoint = Math.ceil(teamMembers.length / 2);
    const row1 = teamMembers.slice(0, midpoint);
    const row2 = teamMembers.slice(midpoint);

    const safeRow1 = row1.length > 0 ? row1 : teamMembers;
    const safeRow2 = row2.length > 0 ? row2 : teamMembers;

    const handlePrev = () => {
        // Shift both rows right
        setManualShift(300);
        // Reset after short delay to allow re-trigger
        setTimeout(() => setManualShift(0), 100);
    };

    const handleNext = () => {
        // Shift both rows left
        setManualShift(-300);
        setTimeout(() => setManualShift(0), 100);
    };

    return (
        <section id="team-section" className="py-20 px-4 relative">
            <div className="max-w-7xl mx-auto text-center mb-12">
                <p className="text-lg uppercase font-[Genos] tracking-widest text-blue-500">
                    Our Team Members
                </p>
                <h2 className="text-5xl font-[Genos] font-bold text-white mt-2">
                    Team & Organizers
                </h2>
                <p className="text-xl text-zinc-400 max-w-xl mx-auto mt-4">
                    Meet our dedicated team working behind the scenes
                </p>

                {/* -------- TABS -------- */}
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                    {["te", "faculty", "se", "event"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-full font-[Genos] text-sm uppercase tracking-wider transition
                ${activeTab === tab
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                                    : "bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700"
                                }`}
                        >
                            {tab === "te"
                                ? "TE Members"
                                : tab === "faculty"
                                    ? "Faculty Members"
                                    : tab === "se"
                                        ? "SE Members"
                                        : "Event Heads"}
                        </button>
                    ))}
                </div>
            </div>

            {/* -------- NAVIGATION BUTTONS -------- */}
            <div className="absolute top-1/2 left-4 z-20 hidden md:block">
                <button
                    onClick={handlePrev}
                    className="p-3 bg-black/50 hover:bg-blue-600/80 text-white rounded-full backdrop-blur-sm border border-white/10 transition-all hover:scale-110"
                >
                    <ChevronLeft size={32} />
                </button>
            </div>

            <div className="absolute top-1/2 right-4 z-20 hidden md:block">
                <button
                    onClick={handleNext}
                    className="p-3 bg-black/50 hover:bg-blue-600/80 text-white rounded-full backdrop-blur-sm border border-white/10 transition-all hover:scale-110"
                >
                    <ChevronRight size={32} />
                </button>
            </div>

            {/* -------- MARQUEE ROWS -------- */}
            <div className="flex flex-col gap-8 max-w-[100vw] overflow-hidden relative z-10">
                <TeamMarqueeRow members={safeRow1} direction="left" manualShift={manualShift} />
                <TeamMarqueeRow members={safeRow2} direction="right" manualShift={manualShift} />
            </div>
        </section>
    );
}
