"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const people = [
  { id: 1, name: "Tony Stark", work: "Software Engineer", experience: "I wanted to switch from manual testing to development, but I didn’t know where to start. The AI-generated Java course gave me a structured roadmap, and within 3 months I landed a developer role.", img: "/rdj.jpg" },
  { id: 2, name: " Raja Krishnappa Bairya", work: "CEO OF India",experience: "The AI course generator helped me learn business strategy and digital marketing. I used those insights to scale my startup and reach more customers online", img: "/yash.jpg" },
  { id: 3, name: "Shekhar Subramanian",work: "Game Developer", experience: "The AI course generator guided me from basics to advanced game design. In just 6 months, I built and published my first game online you know as RAONE.", img: "/shekhar.jpg" },
  { id: 4, name: "Natasha Romanoff",work: "Proffesional Karate Master", experience: "I wanted to offer an online karate course but didn’t know how to break it into levels. The AI-generated course plan gave me a clear belt-wise progression, and now I have students learning from different cities.", img: "/sj.jpg" },
  { id: 5, name: "Bruce Wayne",work: "Automobile Engineer", experience: "The AI course generator helped me master automotive design and simulation tools. Within months, I improved my skills and contributed to building smarter vehicle systems.", img: "/wayne.jpg" },
  { id: 6, name: "Shiva Kumar",work: "Watch Mechanic", experience: "he AI course generator helped me refine my skills in watch repair and precision tools. I now handle complex restorations with speed and accuracy.", img: "/shivakumar.jpg" },
  { id: 7, name: "Peter Parker",work: "MIT Student", experience: "raditional classes felt overwhelming. With the AI course generator, I built my own learning path in C programming. It kept me consistent, and I scored top grades in my semester exams.", img: "/peter.jpg" },
];

const peoples = [
  { id: 1, name: "DR. Vashikaran", work: "Robotics Engineer", experience: "I wanted to strengthen my programming basics for robotics. The AI-generated course gave me a structured path in Python and C++, which helped me build my first working robotic arm prototype.", img: "/vashikarn.jpg" },
  { id: 2, name: "Shree Lela",work: "Dance Teacher", experience: "I always loved teaching, but I struggled to organize my lessons. The AI course generator helped me create a structured syllabus for beginners to advanced students. My dance academy now runs smoother than ever", img: "/lela.jpg" },
  { id: 3, name: "Bruce Banner",work: "Gyama Engineer", experience: "Running a startup means wearing many hats. The AI-generated Business & Marketing course gave me quick, practical lessons that I applied directly to grow my sales.", img: "/banner.jpg" },
  { id: 4, name: "Aish Rai",work: "Karate Teacher", experience: "I wanted to offer an online karate course but didn’t know how to break it into levels. The AI-generated course plan gave me a clear belt-wise progression, and now I have students learning from different cities.", img: "/rai.jpg" },
  { id: 5, name: "Leo Das",work: "Beaker", experience: "The AI course generator guided me through advanced baking techniques and recipes. Today, I run a successful bakery with unique products that customers love.", img: "/leo.jpg" },
  { id: 6, name: "Scott Lang",work: "Quantum Engineer", experience: "The AI course generator gave me a clear path through quantum computing and algorithms. It helped me apply advanced concepts to real-world research projects with confidence.", img: "/paul.jpg" },
  { id: 7, name: "Prince Diana",work: "Dance Teacher", experience: "I always loved teaching, but I struggled to organize my lessons. The AI course generator helped me create a structured syllabus for beginners to advanced students. My dance academy now runs smoother than ever", img: "/gal.jpg" },
  { id: 8, name: "Puneet Rajkumar",work: "Science Teacher", experience: "The AI course generator helped me design engaging science lessons with real-world examples. My students now understand complex topics more easily and enjoy learning.", img: "/appu.jpg" },
];

export default function AutoScrollCards() {
  const scrollRef1 = useRef(null);
  const scrollRef2 = useRef(null);

  useEffect(() => {
    // Animation for the first row (right to left)
    const scrollContainer1 = scrollRef1.current;
    if (scrollContainer1) {
      const children = Array.from(scrollContainer1.children);
      const totalWidth = children.reduce((sum, el) => sum + el.clientWidth, 0);

      const timeline1 = gsap.timeline({
        repeat: -1,
        defaults: { ease: "none" },
      });

      timeline1.to(scrollContainer1, {
        x: -totalWidth / 2,
        duration: 50,
      });

      // Cleanup
      return () => {
        timeline1.kill();
      };
    }
  }, []);

  useEffect(() => {
    // Animation for the second row (left to right)
    const scrollContainer2 = scrollRef2.current;
    if (scrollContainer2) {
      const children = Array.from(scrollContainer2.children);
      const totalWidth = children.reduce((sum, el) => sum + el.clientWidth, 0);

      const timeline2 = gsap.timeline({
        repeat: -1,
        defaults: { ease: "none" },
      });

      timeline2.fromTo(
        scrollContainer2,
        { x: -totalWidth / 2 },
        {
          x: 0,
          duration: 50,
        }
      );

      // Cleanup
      return () => {
        timeline2.kill();
      };
    }
  }, []);

  return (
    <div className="w-full h-full bg-black py-6 overflow-hidden">
       <h1 className="flex justify-center text-2xl text-white items-center text-center">Powered by AI. Proven by Learners.</h1>
       
      <div className="relative w-full mt-6">
        <div ref={scrollRef1} className="flex gap-6 w-max">
          {[...people, ...people].map((person, index) => (
            <div
              key={index}
              className="flex justify-center gap-3 sm:gap-5 min-w-[200px] sm:min-w-[280px] bg-black border border-violet-500 shadow-lg rounded-xl p-3 sm:p-4 items-center"
            >
              <Image
                src={person.img}
                alt={person.name}
                width={1000}
                height={1000}
                className="rounded-xl h-36 w-36 object-cover mb-4"
              />
              <div>
                <h3 className="text-lg text-white font-semibold">{person.name}</h3>
                <h3 className="text-xs text-gray-300 font-semibold">{person.work}</h3>
                <p className="text-gray-500 max-w-52 text-sm">{person.experience}</p>
              </div>
            </div>
          ))}
        </div>
        <div ref={scrollRef2} className="flex gap-6 w-max mt-6">
          {[...peoples, ...peoples].map((person, index) => (
            <div
              key={index}
              className="flex justify-center gap-5 min-w-[250px] bg-black border border-[#fa2feb] shadow-lg rounded-xl p-4 items-center"
            >
              <Image
                src={person.img}
                alt={person.name}
                width={1000}
                height={1000}
                className="rounded-xl h-36 w-36 object-cover mb-4"
              />
              <div>
                <h3 className="text-lg text-white font-semibold">{person.name}</h3>
                <h3 className="text-xs text-gray-300 font-semibold">{person.work}</h3>
                <p className="text-gray-500 max-w-52 text-sm">{person.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}