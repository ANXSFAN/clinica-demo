"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { useFadeIn } from "@/lib/useFadeIn";

const doctorImages = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400&h=400&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
];

const clinicImages = [
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
  "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80",
];

export default function Equipo() {
  const { t } = useLanguage();
  const fadeRef = useFadeIn();

  return (
    <div ref={fadeRef}>
      {/* Header */}
      <section className="bg-gradient-to-br from-teal-50 to-white pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {t.team.title}
          </h1>
          <p className="text-gray-500 text-lg">{t.team.subtitle}</p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.team.members.map((member, i) => (
              <div key={i} className="fade-in text-center bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="relative w-36 h-36 mx-auto mb-5 rounded-full overflow-hidden ring-4 ring-teal-100">
                  <Image
                    src={doctorImages[i]}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                <p className="text-teal-600 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Story */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 fade-in">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
            {t.team.story.title}
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg text-center">
            {t.team.story.text}
          </p>
        </div>
      </section>

      {/* Clinic Photos */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10 fade-in">
            {t.team.clinicTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {clinicImages.map((img, i) => (
              <div key={i} className="fade-in relative h-64 rounded-2xl overflow-hidden">
                <Image src={img} alt={`Clinic ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
