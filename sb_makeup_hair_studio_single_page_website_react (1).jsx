import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Phone, Video } from "lucide-react";

export default function HomePage() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-pink-100 p-10 text-center">
        <motion.img
          src="/sb makeup hair.png"
          alt="SB Makeup Hair Studio Logo"
          className="mx-auto w-32 mb-4 rounded-full"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        />
        <h1 className="text-4xl font-bold mb-2">SB Makeup Hair Studio</h1>
        <p className="text-lg mb-4">Award-Winning Makeup Artist with 7+ Years of Experience</p>
        <Button className="bg-pink-500 text-white rounded-2xl px-6 py-2 shadow-lg">
          <a href="https://wa.me/916386585512" target="_blank">Book Now on WhatsApp</a>
        </Button>
      </section>

      {/* About Section */}
      <section className="p-10 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p>
            At SB Makeup Hair Studio, we specialize in bridal makeup, party makeup, and hairstyling. With over 7 years of professional experience, we have transformed countless clients for their big days. Our artist has also conducted a workshop in Lucknow in 2022 and is the proud recipient of a prestigious makeup award.
          </p>
        </div>
        <motion.img
          src="/sb makeup hair.png"
          alt="Makeup Studio Work"
          className="rounded-2xl shadow-lg"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
        />
      </section>

      {/* Services Section */}
      <section className="bg-gray-100 p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Bridal Makeup</h3>
              <p>Flawless and timeless bridal looks tailored to your big day.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Party Makeup</h3>
              <p>Glamorous makeup for parties, engagements, and special events.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Hairstyling</h3>
              <p>Elegant and trendy hairstyles that perfectly match your look.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Pricing Packages</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="shadow-lg rounded-2xl border-pink-200 border">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Bridal Package</h3>
              <p className="mb-4">Full bridal makeup & hairstyle for your wedding day.</p>
              <p className="text-pink-600 font-bold text-lg">₹15,000</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-2xl border-pink-200 border">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Party Package</h3>
              <p className="mb-4">Perfect makeup & styling for parties and special events.</p>
              <p className="text-pink-600 font-bold text-lg">₹5,000</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-2xl border-pink-200 border">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Hairstyle Package</h3>
              <p className="mb-4">Trendy and elegant hairstyles for any occasion.</p>
              <p className="text-pink-600 font-bold text-lg">₹3,000</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-gray-100 p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Gallery</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <img src="/sb makeup hair.png" alt="Gallery 1" className="rounded-2xl shadow-md" />
          <img src="/sb makeup hair.png" alt="Gallery 2" className="rounded-2xl shadow-md" />
          <img src="/sb makeup hair.png" alt="Gallery 3" className="rounded-2xl shadow-md" />
        </div>
      </section>

      {/* Video Section */}
      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Watch Our Work</h2>
        <Button className="bg-red-500 text-white rounded-2xl px-6 py-2 shadow-lg">
          <a href="https://instagram.com/sb_makeup_hair_studio" target="_blank" className="flex items-center gap-2">
            <Video size={20} /> Watch on Instagram
          </a>
        </Button>
      </section>

      {/* Contact Section */}
      <section className="bg-pink-100 p-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="mb-2">Phone: <a href="tel:+916386585512" className="text-pink-600 font-semibold">+91 63865 85512</a></p>
        <p className="mb-2">Instagram: <a href="https://instagram.com/sb_makeup_hair_studio" target="_blank" className="text-pink-600 font-semibold">@sb_makeup_hair_studio</a></p>
        <p>Location: Lucknow, India</p>
      </section>
    </div>
  );
}
