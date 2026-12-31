import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

function NavBar() {
  const [open, setOpen] = React.useState(false);
  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' }
  ];
  return (
    <header className="bg-primary text-white sticky top-0 z-10">
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <div className="text-xl font-semibold">f z gym and fitness</div>
        <button
          className="md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <ul className={`md:flex space-x-6 ${open ? 'block' : 'hidden'} absolute md:static left-0 w-full md:w-auto bg-primary md:bg-transparent top-full md:top-auto`}>
          {links.map(l => (
            <li key={l.to} className="border-b md:border-0 border-white md:hover:text-gray-200">
              <NavLink
                to={l.to}
                end
                className={({ isActive }) => (isActive ? 'block py-2 px-4 md:p-0 text-secondary' : 'block py-2 px-4 md:p-0')}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-surface text-gray-700 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="mb-2">f z gym and fitness</p>
        <p className="mb-2">1 st floor Motto Mohallo Gonawala House Motomohallo Rustampura, Surat, Gujarat 395002, India</p>
        <p className="mb-2">Phone: [Add verified phone number] | Email: [Add verified email]</p>
        <p>&copy; {new Date().getFullYear()} f z gym and fitness. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <section className="py-20 bg-cover bg-center" style={{ backgroundImage: "url('https://via.placeholder.com/1600x600')" }}>
      <div className="max-w-2xl mx-auto text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to f z gym and fitness</h1>
        <p className="text-lg md:text-xl mb-6">Your fitness journey starts here</p>
        <a href="#contact" className="inline-block bg-secondary text-white py-3 px-6 rounded hover:bg-primary transition">Book a Free Trial</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-12 max-w-4xl mx-auto px-4">
      <h2 className="text-3xl font-semibold mb-4">About f z gym and fitness</h2>
      <p className="mb-2">Location: 1 st floor Motto Mohallo Gonawala House Motomohallo Rustampura, Surat, Gujarat 395002, India</p>
      <p className="mb-2">[Add verified business description]</p>
    </section>
  );
}

function Services() {
  const placeholderServices = [
    { title: '[Add verified service name]', description: '[Add brief description]' },
    { title: '[Add verified service name]', description: '[Add brief description]' },
    { title: '[Add verified service name]', description: '[Add brief description]' },
    { title: '[Add verified service name]', description: '[Add brief description]' }
  ];
  return (
    <section className="py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-semibold mb-6">Our Services</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {placeholderServices.map((s, i) => (
          <div key={i} className="border rounded p-4 h-full flex flex-col">
            <h3 className="text-xl font-medium mb-2">{s.title}</h3>
            <p className="flex-grow mb-4">{s.description}</p>
            <a href="#" className="mt-auto text-primary hover:underline">Learn More</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-12 max-w-4xl mx-auto px-4">
      <h2 className="text-3xl font-semibold mb-6">Contact Us</h2>
      <p className="mb-4">Address: 1 st floor Motto Mohallo Gonawala House Motomohallo Rustampura, Surat, Gujarat 395002, India</p>
      <p className="mb-4">Phone: [Add verified phone number]</p>
      <p className="mb-4">Email: [Add verified email]</p>
      <div className="aspect-w-16 aspect-h-9 mb-6">
        <iframe
          src="https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=1+st+floor+Motto+Mohallo+Gonawala+House+Motomohallo+Rustampura+Surat+Gujarat+395002"
          allowFullScreen
          loading="lazy"
          className="w-full h-64 border-0"
        ></iframe>
      </div>
      <form className="grid gap-4">
        <input type="text" placeholder="Name" required className="border rounded p-2" />
        <input type="email" placeholder="Email" required className="border rounded p-2" />
        <input type="text" placeholder="Phone (optional)" className="border rounded p-2" />
        <textarea placeholder="Message (min 20 characters)" required minLength={20} className="border rounded p-2"></textarea>
        <button type="submit" className="bg-primary text-white py-2 rounded hover:bg-secondary transition">Send Message</button>
      </form>
    </section>
  );
}

function NotFound() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-bold mb-4">404 – Page Not Found</h2>
      <p className="mb-6">Sorry, the page you are looking for does not exist.</p>
      <NavLink to="/" className="text-primary hover:underline">Return Home</NavLink>
    </section>
  );
}

export default function App() {
  return (
    <>
      <NavBar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
