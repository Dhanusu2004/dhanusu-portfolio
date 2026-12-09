import { useEffect, useRef, useState } from 'react';
import portrait from '../assets/portrait.jpg';
import resume from '../assets/Dhanusu_E_Resume.pdf';
import wallPaintingMachine from '../assets/7hills-digital-wall-art-showcase.png';
import productStore from '../assets/product-store-shopping-destination.png';
import hospitalAppointment from '../assets/hospital-appointment-booking.png';
import sarithaTourism from '../assets/saritha-tourism.png';
import blueshellEcommerce from '../assets/blueshell-ecommerce.png';
import carShowroom from '../assets/car-showroom.png';

const contactApi = import.meta.env.VITE_CONTACT_API || 'https://formspree.io/f/xoedojeq';
const emailAddress = 'dhanusu13052004@gmail.com';

const experience = [
  ['AI', 'AI-Powered Full Stack Developer', 'Wrench Wise Edutech Private Limited', 'Building full-stack applications with AI-powered features.'],
  ['MN', 'MERN Full Stack Intern', 'Valvanet Technologies', 'Built full stack features, designed MongoDB schemas and implemented CRUD.'],
  ['PY', 'Python Intern', 'Tidal Neo | HTGE-Technology', 'Completed Python development tasks that built core problem solving.'],
  ['UX', 'UI/UX Design Intern', 'HighKon Medias', 'Designed layouts, wireframes and prototypes in Figma.'],
  ['BT', 'B.Tech, Information Technology', '2022–2026 · CGPA 8.0', 'Raak College of Engineering & Technology, Puducherry (Pondicherry University).'],
];

const skills = [
  ['Re', 'React.js', 'Frontend', 'react', '61DAFB'],
  ['JS', 'JavaScript', 'ES6+', 'javascript', 'F7DF1E'],
  ['Tw', 'Tailwind CSS', 'Styling', 'tailwindcss', '06B6D4'],
  ['H5', 'HTML5 & CSS3', 'Frontend', 'html5', 'E34F26'],
  ['No', 'Node.js', 'Backend', 'nodedotjs', '5FA04E'],
  ['Ex', 'Express.js', 'REST APIs', 'express', 'FFFFFF'],
  ['Mo', 'MongoDB', 'Mongoose', 'mongodb', '47A248'],
  ['JW', 'JWT', 'Authentication', 'jsonwebtokens', '000000'],
  ['Py', 'Python', 'Language', 'python', '3776AB'],
  ['SQ', 'SQL', 'Database', 'mysql', '4479A1'],
  ['Gt', 'Git & GitHub', 'Version control', 'github', '181717'],
  ['Fi', 'Figma', 'UI/UX design', 'figma', 'F24E1E'],
  ['Po', 'Postman', 'API testing', 'postman', 'FF6C37'],
  ['VS', 'VS Code', 'Editor', 'visualstudiocode', '007ACC'],
];

const projects = [
  {
    name: 'Blueshell E-Commerce',
    description: 'Full stack MERN store with a Tailwind CSS interface, RESTful APIs and JWT authentication and authorization.',
    image: blueshellEcommerce,
    imageAlt: 'BlueShell online shopping showcase with laptop and shopping cart',
    tags: ['React', 'Node', 'MongoDB', 'JWT'],
    liveUrl: 'https://blueshell.onrender.com',
    liveLinkLabel: 'View live project',
  },
  {
    name: 'Saritha Tourism Management',
    description: 'A tourism management website for flight, hotel, holiday package and travel guide bookings.',
    image: sarithaTourism,
    imageAlt: 'Explore the World with Saritha Tourism Management travel homepage',
    tags: ['Tourism', 'Bookings', 'Live project'],
    liveUrl: 'https://saritha-tourism.onrender.com',
    liveLinkLabel: 'View live project',
  },
  {
    name: '7Hills Digital Wall Painting Machine',
    description: 'A digital wall painting machine project for 7Hills. Explore the live project.',
    image: wallPaintingMachine,
    imageAlt: '7Hills digital wall painting machine painting a peacock mural',
    imageFit: 'contain',
    tags: ['7Hills', 'Live project'],
    liveUrl: 'https://digital-wall-painting-machine.onrender.com',
    liveLinkLabel: 'View live project',
  },
  {
    name: 'Hospital Appointment Booking',
    description: 'Front-end app for booking appointments online, with form handling and validation of appointment details.',
    image: hospitalAppointment,
    imageAlt: 'Hospital appointment booking banner showing a doctor, patient and online booking form',
    imageFit: 'contain',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://healthcare-roan-rho.vercel.app/',
    liveLinkLabel: 'View live project',
  },
  {
    name: 'Car Showroom Management',
    description: 'A live automotive showroom website featuring vehicle services, repair offerings, and customer information.',
    image: carShowroom,
    imageAlt: 'Luxury car showroom with premium vehicles',
    tags: ['Automotive', 'Live website'],
    liveUrl: 'https://car-show-room-sricars.netlify.app/',
    liveLinkLabel: 'Visit showroom',
  },
  {
    name: 'Product Store',
    description: 'A live product store web app. Visit the deployed site to explore the experience.',
    image: productStore,
    imageAlt: 'Product Store shopping destination banner featuring electronics, fashion and a shopping cart',
    imageFit: 'contain',
    tags: ['Live project'],
    liveUrl: 'https://product-store-8et2.onrender.com/',
    liveLinkLabel: 'View live store',
  },
  {
    name: 'Lung Disease Prediction',
    description: 'Predicts lung disease from user input and medical data, and shows the result in a simple interface.',
    image: 'photo-1505751172876-fa1923c5c528',
    imageAlt: 'Medical professional holding a model of human lungs',
    tags: ['Python', 'Prediction'],
  },
];

function PortfolioScene({ stageRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const THREE = window.THREE;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!THREE || !stage || !canvas) return undefined;

    const color = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 10;

    const root = new THREE.Group();
    scene.add(root);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: color('--accent'), wireframe: true, transparent: true, opacity: 0.28,
    });
    root.add(new THREE.Mesh(new THREE.IcosahedronGeometry(3.1, 1), wireMaterial));
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: color('--hot') });
    const rings = [];
    const ringMaterials = [];
    [[3.5, 0.5, 0], [3.9, -0.7, 0.8], [4.3, 1.1, -0.5]].forEach((details, index) => {
      const group = new THREE.Group();
      group.rotation.x = details[1];
      group.rotation.z = details[2];
      root.add(group);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: color('--accent2'), transparent: true, opacity: 0.35, side: THREE.DoubleSide,
      });
      ringMaterials.push(ringMaterial);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(details[0] - 0.012, details[0] + 0.012, 96),
        ringMaterial,
      );
      ring.rotation.x = Math.PI / 2;
      group.add(ring);
      for (let point = 0; point < 3; point += 1) {
        const angle = point * 2.094 + index;
        const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 14), nodeMaterial);
        sphere.position.set(Math.cos(angle) * details[0], 0, Math.sin(angle) * details[0]);
        group.add(sphere);
      }
      rings.push({ group, speed: (index % 2 ? -1 : 1) * (0.18 + index * 0.06) });
    });

    const positions = new Float32Array(220 * 3);
    for (let index = 0; index < 220; index += 1) {
      const radius = 4 + Math.random() * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: color('--accent'), size: 0.06, transparent: true, opacity: 0.7 }),
    );
    scene.add(particles);

    const resize = () => {
      const { clientWidth, clientHeight } = stage;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };
    const repaint = () => {
      wireMaterial.color.set(color('--accent'));
      nodeMaterial.color.set(color('--hot'));
      particles.material.color.set(color('--accent'));
      ringMaterials.forEach((material) => material.color.set(color('--accent2')));
    };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const themeObserver = new MutationObserver(repaint);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const clock = new THREE.Clock();
    let rotationY = 0;
    let rotationX = 0.2;
    let frameId;
    const renderFrame = () => {
      const time = reducedMotion ? 0 : clock.getElapsedTime();
      rotationY += (time * 0.12 - rotationY) * 0.08;
      rotationX += (0.2 - rotationX) * 0.08;
      root.rotation.y = rotationY;
      root.rotation.x = rotationX;
      rings.forEach(({ group, speed }) => { group.rotation.y = time * speed; });
      particles.rotation.y = time * 0.03;
      renderer.render(scene, camera);
      if (!reducedMotion) frameId = window.requestAnimationFrame(renderFrame);
    };

    resize();
    renderFrame();
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      themeObserver.disconnect();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          (Array.isArray(object.material) ? object.material : [object.material])
            .forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, [stageRef]);

  return <canvas ref={canvasRef} id="scene" aria-hidden="true" />;
}

function App() {
  const stageRef = useRef(null);
  const tiltRef = useRef(null);
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('portfolio-theme')
    || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  ));
  const [formStatus, setFormStatus] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#080519' : '#f3f0ff',
    );
  }, [theme]);

  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    if (!stage || !tilt || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const onPointerMove = (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      tilt.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 18}deg)`;
    };
    const onPointerLeave = () => { tilt.style.transform = ''; };
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
    return () => {
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const sendViaEmail = (data) => {
    const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    if (data.website) return;
    if (!contactApi) {
      sendViaEmail(data);
      return;
    }

    setSending(true);
    setFormStatus('Sending…');
    try {
      const response = await fetch(contactApi, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setFormStatus(result.error || 'Could not send your message. Please try again.');
        return;
      }
      setFormStatus('Thank you. Your message was sent and I’ll reply soon.');
      form.reset();
    } catch {
      setFormStatus('Could not reach the server. Opening your email app instead.');
      sendViaEmail(data);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="wrap">
      <nav aria-label="Sections">
        <a className="logo" href="#top"><b>DE</b>Dhanusu</a>
        <div className="links">
          <a href="#top">Home</a><a href="#idea">About</a><a href="#journey">Experience</a>
          <a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </div>
        <div className="navr">
          <button
            className="btn theme-toggle"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {theme === 'dark'
                ? <path d="M12 3v2m0 14v2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42M3 12h2m14 0h2M5.64 18.36l1.42-1.42m9.88-9.88 1.42-1.42M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
                : <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />}
            </svg>
          </button>
          <a className="btn dl" href={resume} download="Dhanusu_E_Resume.pdf">Save resume</a>
          <a className="btn p" href="#contact">Hire me</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div>
          <div className="hi">Hello, welcome to my portfolio</div>
          <h1>Hi, I’m <span>Dhanusu</span></h1>
          <div className="role">Full Stack Developer (MERN)</div>
          <p className="lead">I build responsive web apps with React, Node.js and MongoDB, from the interface to the API and database. I’m looking for an entry-level developer role.</p>
          <div className="row">
            <a className="btn p" href="#projects">View my work</a>
            <a className="btn" href="#contact">Contact me</a>
            <a className="btn dl" href={resume} download="Dhanusu_E_Resume.pdf">Save resume (PDF)</a>
            <a className="btn dlfb" href={`mailto:${emailAddress}?subject=Resume%20request`}>Request my resume</a>
          </div>
          <div className="row soc">
            <a className="btn" href="https://github.com/Dhanusu2004" target="_blank" rel="noopener noreferrer">
              <img className="github-icon" src="https://cdn.simpleicons.org/github/181717" alt="" />GitHub
            </a>
            <a className="btn" href="https://www.linkedin.com/in/dhanusu-e-9a04023a3" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@2.18.0/icons/linkedin/linkedin-original.svg" alt="" />LinkedIn
            </a>
            <a className="btn" href={`mailto:${emailAddress}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>Email
            </a>
          </div>
        </div>
        <div className="stage" id="stage" ref={stageRef}>
          <PortfolioScene stageRef={stageRef} />
          <div className="tilt" id="tilt" ref={tiltRef}>
            <div className="ph"><img alt="Dhanusu E at his desk with a laptop and a dashboard on the monitor" src={portrait} /></div>
            <span className="chip chip-react"><i />React</span>
            <span className="chip chip-node"><i />Node.js</span>
            <span className="chip chip-mongo"><i />MongoDB</span>
            <span className="chip chip-express"><i />Express</span>
          </div>
        </div>
      </header>

      <section className="sec" id="idea">
        <h2>Turning ideas into <span>digital reality</span></h2>
        <div className="idea">
          <div className="card">
            <h3>About me</h3>
            <p>I’m a final-year B.Tech Information Technology student with internship experience building MERN stack applications. I write responsive interfaces, RESTful APIs and database-driven features with JWT authentication, and I’ve also worked in Python and in UI/UX design with Figma.</p>
          </div>
          <div className="nums">
            <div className="num"><b>4</b><span>Internships</span></div>
            <div className="num"><b>7+</b><span>Projects</span></div>
            <div className="num"><b>8.0</b><span>CGPA</span></div>
          </div>
        </div>
      </section>

      <section className="sec" id="journey">
        <h2>Experience &amp; <span>education</span></h2>
        <div className="grid4">
          {experience.map(([initials, role, organization, description]) => (
            <article className="card badge" key={role}>
              <div className="ic">{initials}</div>
              <div><h3>{role}</h3><small>{organization}</small><p>{description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec" id="skills">
        <h2>Skills &amp; <span>technologies</span></h2>
        <div className="skills">
          {skills.map(([initials, name, category, logo, color]) => (
            <div className="card sk" key={name}>
              <div className="skill-logo">
                <img
                  src={logo === 'visualstudiocode'
                    ? 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.18.0/icons/vscode/vscode-original.svg'
                    : `https://cdn.simpleicons.org/${logo}/${color}`}
                  alt=""
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                    event.currentTarget.parentElement.classList.add('logo-fallback');
                  }}
                />
                <span aria-hidden="true">{initials}</span>
              </div>
              <b>{name}</b><span>{category}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="projects">
        <h2>My creative <span>projects</span></h2>
        <div className="projects">
          {projects.map(({ name, description, image, imageAlt, imageFit, tags, liveUrl, liveLinkLabel }) => (
            <article className="card proj" key={name}>
              <div className={`thumb${imageFit ? ` ${imageFit}` : ''}`}>
                <img
                  src={image.startsWith('photo-')
                    ? `https://images.unsplash.com/${image}?auto=format&fit=crop&w=960&q=80`
                    : image}
                  alt={imageAlt}
                  loading="lazy"
                />
              </div>
              <div className="bd">
                <h3>{name}</h3><p>{description}</p>
                <div className="tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                {liveUrl && (
                  <a className="btn p project-link" href={liveUrl} target="_blank" rel="noopener noreferrer">
                    {liveLinkLabel || 'View live project'}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec" id="contact">
        <div className="card cta">
          <div>
            <h2>Let’s build something together</h2>
            <p>I’m open to Software Developer and Full Stack Developer roles. Send a message and I’ll reply by email.</p>
            <p className="contact-details">{emailAddress}<br />+91 63693 18281</p>
            <div className="row contact-socials">
              <a className="btn" href="https://www.linkedin.com/in/dhanusu-e-9a04023a3" target="_blank" rel="noopener noreferrer">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@2.18.0/icons/linkedin/linkedin-original.svg" alt="" />LinkedIn
              </a>
              <a className="btn" href="https://github.com/Dhanusu2004" target="_blank" rel="noopener noreferrer">
                <img className="github-icon" src="https://cdn.simpleicons.org/github/181717" alt="" />GitHub
              </a>
              <a className="btn" href={`mailto:${emailAddress}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>Email
              </a>
            </div>
          </div>
          <form onSubmit={handleContactSubmit}>
            <input name="name" placeholder="Your name" aria-label="Your name" required />
            <input name="email" type="email" placeholder="Your email" aria-label="Your email" required />
            <textarea name="message" rows="3" placeholder="How can I help?" aria-label="Message" required />
            <input className="honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <button className="btn p" type="submit" disabled={sending}>Send message</button>
            <span className="form-status" role="status">{formStatus}</span>
          </form>
        </div>
      </section>
      <footer><span>© 2026 Dhanusu E</span><span>Cuddalore, India</span></footer>
    </div>
  );
}

export default App;
