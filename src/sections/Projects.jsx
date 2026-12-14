import { forwardRef } from 'react'
import musiciansmentor from '../assets/images/musiciansmentor.png'
import aichef from '../assets/images/aichef.jpg'
import webserver from '../assets/images/webserver.png'
import makefile from '../assets/images/makefile.png'
import redis from '../assets/images/redis.png'
import dns from '../assets/images/dns.png'
import tcp from '../assets/images/tcp.png'
import ProjectCard from '../components/ProjectCard'

const Projects = forwardRef((props, ref) => {

  const projects = [
    // { 
    //   name: "Redis Clone in C/C++", 
    //   desc: "A Redis-like in-memory key-value database built from scratch in C/C++", 
    //   img: redis,
    //   link: "https://github.com/mishasgupta",
    //   technologies: ["C", "C++", "Sockets API"]
    // },

    { 
      name: "TCP Lite", 
      desc: "A simplified TCP transport protocol over UDP that supports connection establishment, Go-Back-N sliding-window transmission, acknowledgments, and timeout-based retransmission.", 
      img: tcp,
      link: "https://github.com/mishasgupta",
      technologies: ["Python", "Sockets API"]
    },

    { 
      name: "DNS Resolver", 
      desc: "A simplified DNS resolver that manually parses binary DNS packets, handles network byte order, and communicates with DNS servers over UDP sockets.", 
      img: dns,
      link: "https://github.com/mishasgupta",
      technologies: ["Python", "Sockets API"]
    },
    
    { 
      name: "mymake", 
      desc: "A utility which performs a subset of GNU make’s functionality, written in C++.", 
      img: makefile,
      link: "https://github.com/mishasgupta",
      technologies: ["C++"]
    },

    { 
      name: "HTTP/1.0 Web Server in C", 
      desc: "A simplified HTTP/1.0 web server that handles socket communication, request parsing, and static file serving.", 
      img: webserver,
      link: "https://github.com/mishasgupta",
      technologies: ["C", "Sockets API"]
    },
    
    { 
      name: "Musician's Mentor", 
      desc: "The first online platform built for connecting student musicians for affordable, peer-to-peer music lessons.", 
      img: musiciansmentor,
      link: "https://github.com/mishasgupta/Musicians-Mentor-v2",
      technologies: ["Django", "React.js", "PostgreSQL"]
    },

    { 
      name: "ByteToBite", 
      desc: "An AI sous chef that helps generate recipes using whatever ingredients you have in your pantry!", 
      img: aichef,
      link: "https://github.com/mishasgupta/ByteToBite",
      technologies: ["React.js", "Express.js", "Google Gemini API"]
    },
    
];

  return (
    <div ref={ref} className="py-15 md:py-25 text-white flex flex-col justify-center items-center">
      <h3 className="text-3xl md:text-4xl font-semibold">Projects</h3>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 lg:gap-14 mt-10 w-3/4 mx-auto px-8 lg:px-2 py-12 justify-items-center">
        {projects.map((project, index) => 
          (
            <ProjectCard 
              key={index}
              name={project.name}
              desc={project.desc}
              img={project.img}
              link={project.link}
              technologies={project.technologies}
            />
          )
        )}
      </div>
    </div>
  )
})

export default Projects