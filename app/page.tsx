"use client";

import { motion } from "motion/react";
import CustomCursor from "./CustomCursor";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const services = [
  {
    number: "01",
    tag: "Strategy & direction",
    title: "Digital strategy",
    description:
      "Clear thinking, thoughtful planning and a focused digital direction to help your brand move forward.",
    icon: "✳",
  },
  {
    number: "02",
    tag: "Design & experience",
    title: "Web design",
    description:
      "Distinctive, user-friendly websites designed to make a memorable first impression.",
    icon: "◇",
  },
  {
    number: "03",
    tag: "Build & development",
    title: "Development",
    description:
      "Fast, responsive digital experiences built with care, detail and modern technology.",
    icon: "⌘",
  },
  {
    number: "04",
    tag: "Growth & visibility",
    title: "Digital marketing",
    description:
      "Creative campaigns and useful insights that help your business reach the right audience.",
    icon: "↗",
  },
];

export default function Home() {
  return (
  <>
    <CustomCursor />

    <main className="min-h-screen overflow-hidden bg-[#f8f7f4] text-[#171717]">
      {/* NAVIGATION */}
      <header className="absolute left-0 right-0 top-0 z-50 px-6 py-6 md:px-10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="#home" className="text-sm font-bold tracking-[0.18em]">
            AURORA<span className="text-[#9a8062]">.</span>
          </a>
          <div className="hidden items-center gap-9 text-xs text-neutral-600 md:flex">
            <a className="transition hover:text-black" href="#about">About</a>
            <a className="transition hover:text-black" href="#services">Services</a>
            <a className="transition hover:text-black" href="#work">Our work</a>
            <a className="transition hover:text-black" href="#contact">Contact</a>
          </div>
          <a
            href="#contact"
            className="rounded-full border border-neutral-300 px-5 py-3 text-xs transition hover:border-black hover:bg-black hover:text-white"
          >
            Let's talk ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="relative flex min-h-[760px] items-center px-6 pb-24 pt-36 md:min-h-[850px] md:px-10">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="mb-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#9a8062]">
              Independent digital creative studio
            </p>
            <h1 className="max-w-4xl text-6xl font-medium leading-[0.98] tracking-[-0.075em] sm:text-7xl lg:text-[104px]">
              We create
              <br />
              <span className="font-serif italic text-[#9a8062]">digital</span>
              <br />
              that matters.
            </h1>
            <p className="mt-9 max-w-md text-sm leading-7 text-neutral-500">
              We help ambitious brands shape meaningful digital experiences
              through strategy, design and technology.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#work"
                className="rounded-full bg-[#171717] px-7 py-4 text-xs font-semibold text-white transition hover:-translate-y-1 hover:bg-[#9a8062]"
              >
                Explore our work ↗
              </a>
              <a href="#about" className="text-xs text-neutral-600 transition hover:text-black">
                Discover Aurora
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[430px] overflow-hidden rounded-[2rem] bg-[#ded8ce]"
          >
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
              alt="Bright contemporary creative studio"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/75">Ideas into impact</p>
              <p className="mt-2 font-serif text-3xl italic">Make it meaningful.</p>
            </div>
            <div className="absolute right-6 top-6 rounded-full border border-white/60 px-4 py-2 text-[10px] uppercase tracking-widest text-white">
              Est. 2026
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-6 right-6 mx-auto flex max-w-7xl justify-between border-t border-neutral-200 pt-5 text-[10px] uppercase tracking-[0.18em] text-neutral-400 md:left-10 md:right-10">
          <span>Strategy · Design · Development</span>
          <span>Scroll to explore ↓</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24 md:px-10 md:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{
  duration: 0.9,
  ease: "easeOut",
}}
          className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-20"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8062]">
              01 / About Aurora
            </p>
            <h2 className="mt-5 text-5xl font-medium leading-[1.05] tracking-[-0.06em] sm:text-6xl">
              Thoughtful ideas.
              <br />
              <span className="font-serif italic text-[#9a8062]">Lasting impact.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-neutral-600">
              Aurora Digital is an independent creative studio focused on
              building clear, considered and memorable online experiences. We
              bring strategy, creativity and technology together to help brands
              stand out with purpose.
            </p>
            <a href="#contact" className="mt-8 w-fit border-b border-[#9a8062] pb-2 text-xs font-semibold">
              Get to know us ↗
            </a>
          </div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8062]">
                02 / What we do
              </p>
              <h2 className="mt-5 text-5xl font-medium tracking-[-0.06em] sm:text-6xl">
                Our expertise<span className="text-[#9a8062]">.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-7 text-neutral-500">
              Everything you need to build, launch and grow your digital presence.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <motion.article
                key={service.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{
  duration: 0.8,
  delay: index * 0.15,
  ease: "easeOut",
}}
                whileHover={{ y: -8 }}
                className="group rounded-2xl border border-[#e9e5de] bg-[#fbfaf8] p-8 transition-all duration-300 hover:border-[#b9a58d] hover:bg-white hover:shadow-xl hover:shadow-black/[0.04] md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-neutral-400">{service.number}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eeece6] font-serif text-2xl text-[#9a8062] transition duration-300 group-hover:rotate-12 group-hover:bg-[#171717] group-hover:text-white">
                    {service.icon}
                  </span>
                </div>
                <p className="mt-10 text-[10px] uppercase tracking-[0.2em] text-[#9a8062]">
                  {service.tag}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <h3 className="text-2xl font-semibold tracking-tight">{service.title}</h3>
                  <span className="text-xl transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </div>
                <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-500">
                  {service.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK - PREMIUM BENTO GRID */}
      <section id="work" className="bg-[#eeece6] px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mb-14"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8062]">
              03 / Selected projects
            </p>
            <h2 className="mt-5 text-5xl font-medium tracking-[-0.06em] sm:text-6xl">
              Work that speaks.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-neutral-500">
              A selection of creative ideas, digital experiences and brands.
            </p>
          </motion.div>

          <div className="grid auto-rows-[260px] gap-5 md:grid-cols-3 md:auto-rows-[280px]">
            <motion.article
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl bg-neutral-900 md:col-span-2 md:row-span-2"
            >
              <img
               src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400"
                alt="Modern creative studio interior"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
              <span className="absolute left-8 top-8 text-xs uppercase tracking-widest text-white/80">
                01 / Brand identity
              </span>
              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-white">
                <div>
                  <h3 className="text-3xl font-semibold">MONO Studio</h3>
                  <p className="mt-2 text-sm text-white/75">A bold creative identity</p>
                </div>
                <span className="text-3xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl bg-neutral-900"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
                alt="Elegant contemporary living room"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
              <span className="absolute left-8 top-8 text-xs uppercase tracking-widest text-white/80">
                02 / E-commerce
              </span>
              <div className="absolute bottom-7 left-8 right-8 flex items-end justify-between text-white">
                <h3 className="text-xl font-semibold">FORMA Living</h3>
                <span className="text-2xl">↗</span>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl bg-neutral-900"
            >
              <img
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1400"
                alt="Modern digital product displayed on a phone"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />
              <span className="absolute left-8 top-8 text-xs uppercase tracking-widest text-white/80">
                03 / Digital product
              </span>
              <div className="absolute bottom-7 left-8 right-8 flex items-end justify-between text-white">
                <h3 className="text-xl font-semibold">NOVA Finance</h3>
                <span className="text-2xl">↗</span>
              </div>
            </motion.article>


          </div>

          <p className="mt-8 text-xs text-neutral-500">
            Concept projects shown as design demonstrations.
          </p>
        </div>
      </section>

      
{/* CONTACT */}
<section id="contact" className="px-6 py-28 md:px-10 md:py-36">
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    className="mx-auto max-w-7xl rounded-[2rem] bg-[#171717] px-7 py-16 text-white md:px-16 md:py-24"
  >
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c5a989]">
      04 / Start a project
    </p>

    <div className="mt-10 grid gap-12 md:grid-cols-2">
      <div>
        <h2 className="text-5xl font-medium leading-tight tracking-[-0.06em] sm:text-7xl">
          Have an idea?
          <br />
          Let's make it
          <span className="font-serif italic text-[#c5a989]"> happen.</span>
        </h2>

        <p className="mt-7 max-w-md text-sm leading-7 text-neutral-400">
          Tell us about your next big idea. We'd love to hear what you're building.
        </p>

        <p className="mt-10 text-xs uppercase tracking-widest text-[#c5a989]">
          Let's create something meaningful.
        </p>
      </div>

      <form
        action="mailto:hello@example.com"
        method="post"
        encType="text/plain"
        className="flex flex-col gap-6"
      >
        <div>
          <label htmlFor="name" className="mb-2 block text-xs text-neutral-300">
            Your name
          </label>
          <input
            id="name"
            name="Name"
            type="text"
            placeholder="Enter your name"
            required
            className="w-full border-b border-neutral-600 bg-transparent py-3 text-sm outline-none transition focus:border-[#c5a989]"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-xs text-neutral-300">
            Email address
          </label>
          <input
            id="email"
            name="Email"
            type="email"
            placeholder="Enter your email"
            required
            className="w-full border-b border-neutral-600 bg-transparent py-3 text-sm outline-none transition focus:border-[#c5a989]"
          />
        </div>

        <div>
          <label htmlFor="project" className="mb-2 block text-xs text-neutral-300">
            Project type
          </label>
          <select
            id="project"
            name="Project type"
            required
            defaultValue=""
            className="w-full border-b border-neutral-600 bg-[#171717] py-3 text-sm text-neutral-300 outline-none focus:border-[#c5a989]"
          >
            <option value="" disabled>Select a project type</option>
            <option value="Web Design">Web Design</option>
            <option value="Development">Development</option>
            <option value="Brand Identity">Brand Identity</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-xs text-neutral-300">
            Tell us about your project
          </label>
          <textarea
            id="message"
            name="Message"
            rows={4}
            placeholder="Write your message..."
            required
            className="w-full resize-none border-b border-neutral-600 bg-transparent py-3 text-sm outline-none transition focus:border-[#c5a989]"
          />
        </div>

        <button
          type="submit"
          className="mt-3 w-fit rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-[#c5a989]"
        >
          Send Message ↗
        </button>
      </form>
    </div>
  </motion.div>
</section>


      {/* FOOTER */}
      <footer className="border-t border-[#e9e5de] px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-xs text-neutral-500 sm:flex-row">
          <p className="font-bold tracking-widest text-black">AURORA DIGITAL.</p>
          <p>© 2026 Aurora Digital. All rights reserved.</p>
          <a href="#home" className="transition hover:text-black">Back to top ↑</a>
        </div>
      </footer>
    </main>
    </>
  );
}
