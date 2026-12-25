import React from "react";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mail, ArrowRight, Award, Users, Rocket, Target, Building2, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const About = () => {
  const products = [
    { name: "Black Wall OS", description: "A privacy-first operating system.", to: "/blackwall" },
    { name: "Black Link", description: "A browser dashboard for managing Linux servers. In final development.", to: "/blacklink" },
    { name: "Aegis", description: "An AI security engineer for code and servers. In development.", to: "/aegis" },
  ];

  const values = [
    { title: "Innovation First", icon: Rocket, description: "We push boundaries, experiment boldly, and embrace emerging technologies to solve tomorrow's problems today." },
    { title: "Open Collaboration", icon: Users, description: "We work in the open and welcome contributors." },
    { title: "Quality & Security", icon: Award, description: "Security comes first in how we design and build." },
    { title: "Impact Driven", icon: Target, description: "We measure success by the real-world impact our solutions create for people and organizations." },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen">
        {/* Hero */}
        <section className="relative py-24 sm:py-32 px-4">
          <div className="container mx-auto max-w-6xl relative z-10 text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <Badge className="mb-6 bg-white/[0.06] border-white/[0.1] text-white/80">
                <Building2 className="w-3 h-3 mr-1" /> About Anoneurx
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Small, early and honest about it
              </h1>
              <p className="text-lg text-white/60 max-w-2xl mx-auto mb-12">
                Anoneurx is an independent software company founded by Muhammad Qasim. We build privacy-first software and security tools.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <Card className="bg-white/[0.03] backdrop-blur-2xl border-white/[0.08] p-8 sm:p-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                      <Target className="w-5 h-5 text-white/40" /> Our Mission
                    </h2>
                    <p className="text-white/60 leading-relaxed">
                      To give small organizations and students software they can trust: secure, private and easy to use.
                    </p>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                      <Rocket className="w-5 h-5 text-white/40" /> Our Vision
                    </h2>
                    <p className="text-white/60 leading-relaxed">
                      A world where good security doesn't need a big budget.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-10 flex items-center gap-3">
                <Heart className="w-6 h-6 text-white/40" /> Our Core Values
              </h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((val, i) => (
                <motion.div key={val.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.08 }}>
                  <Card className="bg-white/[0.03] backdrop-blur-2xl border-white/[0.08] h-full">
                    <CardContent className="p-6">
                      <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center mb-4">
                        <val.icon className="w-5 h-5 text-white/50" />
                      </div>
                      <h3 className="font-semibold text-white mb-2">{val.title}</h3>
                      <p className="text-sm text-white/50 leading-relaxed">{val.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-10">What we're building</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {products.map((p) => (
                <Link key={p.name} to={p.to} className="block h-full">
                  <Card className="bg-white/[0.03] backdrop-blur-2xl border-white/[0.08] h-full transition-colors hover:bg-white/[0.06]">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-white mb-2">{p.name}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{p.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4">
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <Card className="bg-white/[0.03] backdrop-blur-2xl border-white/[0.08] p-10">
                <h2 className="text-3xl font-bold text-white mb-4">Work with us</h2>
                <p className="text-white/50 mb-8 max-w-lg mx-auto">
                  Want to contribute, partner or try a product early? Get in touch.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact">
                    <Button variant="outline" className="gap-2 w-full border-white/[0.1] text-white/70 hover:bg-white/[0.06]">
                      <Mail className="w-4 h-4" /> Contact Us <ArrowRight className="w-3 h-3" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default About;
