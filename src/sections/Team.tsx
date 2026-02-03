import { useRef, useState, useEffect } from 'react';
import { Instagram, ChevronLeft, ChevronRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface TeamMember {
  name: string;
  role: string;
  image?: string;
  instagram?: string;
}

interface TeamCategory {
  id: string;
  label: string;
  members: TeamMember[];
}

const Team = () => {
  const carouselRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [activeTabs, setActiveTabs] = useState<{ [key: string]: boolean }>({});

  const teamData: TeamCategory[] = [
    {
      id: 'faculty',
      label: 'Faculty',
      members: [
        { name: 'Dr. John Smith', role: 'Principal', instagram: '@johnsmith' },
        { name: 'Prof. Jane Doe', role: 'Sports Coordinator', instagram: '@janedoe' },
        { name: 'Dr. Mike Johnson', role: 'Faculty Advisor', instagram: '@mikejohnson' },
      ],
    },
    {
      id: 'event-heads',
      label: 'Event Heads',
      members: [
        { name: 'Dheeraj Pandey', role: 'General Secretary', instagram: '@dheeraj' },
        { name: 'Rahul Sharma', role: 'Cricket Head', instagram: '@rahul' },
        { name: 'Priya Patel', role: 'Football Head', instagram: '@priya' },
        { name: 'Amit Kumar', role: 'Basketball Head', instagram: '@amit' },
        { name: 'Sneha Gupta', role: 'Volleyball Head', instagram: '@sneha' },
        { name: 'Vikram Singh', role: 'Badminton Head', instagram: '@vikram' },
        { name: 'Neha Reddy', role: 'Table Tennis Head', instagram: '@neha' },
        { name: 'Arjun Mehta', role: 'Tennis Head', instagram: '@arjun' },
        { name: 'Kavya Iyer', role: 'Chess Head', instagram: '@kavya' },
        { name: 'Rohan Desai', role: 'Squash Head', instagram: '@rohan' },
        { name: 'Ananya Bose', role: 'Kabaddi Head', instagram: '@ananya' },
        { name: 'Siddharth Jain', role: 'Marketing Head', instagram: '@siddharth' },
        { name: 'Meera Nair', role: 'PR Head', instagram: '@meera' },
        { name: 'Karan Malhotra', role: 'Sponsorship Head', instagram: '@karan' },
        { name: 'Tara Khanna', role: 'Creative Head', instagram: '@tara' },
        { name: 'Nikhil Verma', role: 'Logistics Head', instagram: '@nikhil' },
        { name: 'Ishaan Chopra', role: 'Technical Head', instagram: '@ishaan' },
      ],
    },
    {
      id: 'senior-executives',
      label: 'Senior Executives',
      members: [
        { name: 'Aditya Rao', role: 'Senior Executive', instagram: '@aditya' },
        { name: 'Divya Menon', role: 'Senior Executive', instagram: '@divya' },
        { name: 'Harsh Patel', role: 'Senior Executive', instagram: '@harsh' },
        { name: 'Ishita Sharma', role: 'Senior Executive', instagram: '@ishita' },
        { name: 'Jayant Kumar', role: 'Senior Executive', instagram: '@jayant' },
        { name: 'Lakshmi Nair', role: 'Senior Executive', instagram: '@lakshmi' },
        { name: 'Manav Gupta', role: 'Senior Executive', instagram: '@manav' },
        { name: 'Nandini Reddy', role: 'Senior Executive', instagram: '@nandini' },
        { name: 'Omkar Joshi', role: 'Senior Executive', instagram: '@omkar' },
        { name: 'Pooja Shah', role: 'Senior Executive', instagram: '@pooja' },
        { name: 'Qadir Khan', role: 'Senior Executive', instagram: '@qadir' },
        { name: 'Riya Malhotra', role: 'Senior Executive', instagram: '@riya' },
        { name: 'Sahil Oberoi', role: 'Senior Executive', instagram: '@sahil' },
        { name: 'Tanvi Bhatia', role: 'Senior Executive', instagram: '@tanvi' },
        { name: 'Uday Chopra', role: 'Senior Executive', instagram: '@uday' },
        { name: 'Vaishnavi Iyer', role: 'Senior Executive', instagram: '@vaishnavi' },
        { name: 'Yash Thakur', role: 'Senior Executive', instagram: '@yash' },
      ],
    },
    {
      id: 'technical-executives',
      label: 'Technical Executives',
      members: [
        { name: 'Aarav Singh', role: 'Technical Executive', instagram: '@aarav' },
        { name: 'Bhavya Patel', role: 'Technical Executive', instagram: '@bhavya' },
        { name: 'Chirag Gupta', role: 'Technical Executive', instagram: '@chirag' },
        { name: 'Diya Sharma', role: 'Technical Executive', instagram: '@diya' },
        { name: 'Eshan Kumar', role: 'Technical Executive', instagram: '@eshan' },
        { name: 'Falguni Reddy', role: 'Technical Executive', instagram: '@falguni' },
        { name: 'Gaurav Mehta', role: 'Technical Executive', instagram: '@gaurav' },
        { name: 'Hemant Joshi', role: 'Technical Executive', instagram: '@hemant' },
        { name: 'Inaya Khan', role: 'Technical Executive', instagram: '@inaya' },
        { name: 'Jatin Malhotra', role: 'Technical Executive', instagram: '@jatin' },
        { name: 'Kriti Nair', role: 'Technical Executive', instagram: '@kriti' },
        { name: 'Luv Bhatia', role: 'Technical Executive', instagram: '@luv' },
        { name: 'Mira Chopra', role: 'Technical Executive', instagram: '@mira' },
      ],
    },
  ];

  // Auto-scroll for each tab
  useEffect(() => {
    const intervals: { [key: string]: ReturnType<typeof setInterval> } = {};

    teamData.forEach((category) => {
      const carousel = carouselRefs.current[category.id];
      if (carousel && activeTabs[category.id] !== false) {
        intervals[category.id] = setInterval(() => {
          carousel.scrollLeft += 0.5;
          if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth) {
            carousel.scrollLeft = 0;
          }
        }, 30);
      }
    });

    return () => {
      Object.values(intervals).forEach((interval) => clearInterval(interval));
    };
  }, [activeTabs]);

  const scroll = (categoryId: string, direction: 'left' | 'right') => {
    const carousel = carouselRefs.current[categoryId];
    if (carousel) {
      const scrollAmount = 280;
      carousel.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // Drag functionality
  const handleMouseDown = (categoryId: string, e: React.MouseEvent) => {
    const carousel = carouselRefs.current[categoryId];
    if (!carousel) return;

    const startX = e.pageX - carousel.offsetLeft;
    const scrollLeft = carousel.scrollLeft;

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.pageX - carousel.offsetLeft;
      const walk = (x - startX) * 2;
      carousel.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      carousel.style.cursor = 'grab';
    };

    carousel.style.cursor = 'grabbing';
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <section
      id="team"
      className="relative py-20 lg:py-28 bg-black overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-burnt-gold text-sm tracking-widest uppercase mb-2">
            Our Team Members
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            The <span className="text-burnt-gold">Council</span>
          </h2>
          <p className="font-body text-white/60 text-lg max-w-xl mx-auto">
            Meet the wizards behind the magic
          </p>
        </div>

        {/* Tabs */}
        <Tabs
          defaultValue="faculty"
          className="w-full"
          onValueChange={(value) => {
            setActiveTabs((prev) => ({ ...prev, [value]: true }));
          }}
        >
          <TabsList className="flex flex-wrap justify-center gap-2 mb-10 bg-transparent">
            {teamData.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="px-5 py-2.5 rounded-full font-heading text-sm tracking-wide data-[state=active]:bg-burnt-gold data-[state=active]:text-black bg-white/10 text-white/70 hover:bg-white/20 transition-all"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {teamData.map((category) => (
            <TabsContent key={category.id} value={category.id} className="relative">
              {/* Navigation Arrows */}
              <button
                onClick={() => scroll(category.id, 'left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-burnt-gold/80 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll(category.id, 'right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-burnt-gold/80 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Carousel */}
              <div
                ref={(el) => { carouselRefs.current[category.id] = el; }}
                className="flex gap-5 overflow-x-hidden px-12 cursor-grab active:cursor-grabbing select-none"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                onMouseDown={(e) => handleMouseDown(category.id, e)}
                onDragStart={(e) => e.preventDefault()}
              >
                {/* Duplicate for seamless loop */}
                {[...category.members, ...category.members].map((member, index) => (
                  <div
                    key={`${category.id}-${index}`}
                    className="flex-shrink-0 w-[220px] sm:w-[240px]"
                  >
                    {/* Clean Photo Card */}
                    <div className="group relative">
                      {/* Photo Container */}
                      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-b from-white/5 to-white/10">
                        {/* Placeholder Avatar */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                          <span className="font-heading text-5xl text-white/30">
                            {member.name.charAt(0)}
                          </span>
                        </div>

                        {/* Subtle Glass Overlay on Hover */}
                        <div className="absolute inset-0 bg-burnt-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      {/* Info Card - Below Photo */}
                      <div className="mt-3 bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/5 group-hover:border-burnt-gold/20 transition-colors">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-heading text-sm font-semibold text-white">
                              {member.name}
                            </h4>
                            <p className="font-accent text-xs text-burnt-gold/80 mt-0.5">
                              {member.role}
                            </p>
                          </div>

                          {/* Instagram Icon */}
                          {member.instagram && (
                            <a
                              href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-burnt-gold hover:text-black transition-all"
                            >
                              <Instagram className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Team;
