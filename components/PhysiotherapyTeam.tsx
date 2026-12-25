"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const teamMembers = [
    {
        name: "Dr. Hiral Parikh",
        role: "Senior Physiotherapist",
        image: "/images/trainer2/Trainers/HIRAL.webp",
        bio: "Bachelor of Physiotherapy graduate from Pad. Dr. D.Y. Patil College of Physiotherapy, Navi Mumbai, with 17 years of practice, including 11 in Canada. At R3BOOT, she focuses on sports rehabilitation and post-surgical recovery, helping athletes return to performance and patients rebuild function with structured, evidence-based protocols. Her approach is precise, patient-centred, and built on the belief that recovery done right the first time saves years of recurring injury."
    },
    {
        name: "Dr. Vaishali Vijay Rauniyar",
        role: "Physiotherapist | Dry Needling & Aquatic Rehab Certified",
        image: "/images/trainer2/Trainers/Dr. Vaishali Vijay Rauniyar.webp",
        bio: "Dr. Vaishali Vijay Rauniyar brings 4+ years of clinical experience across sports and orthopaedic rehabilitation. Her dual certification in Dry Needling and Aquatic Rehabilitation gives patients access to treatment approaches most physiotherapy clinics in Mumbai do not offer."
    },
    {
        name: "Rutvi Shah",
        role: "Physiotherapist",
        image: "/images/trainer2/Trainers/Rutvi Shah.webp",
        bio: "Physiotherapist at R3BOOT, delivering assessment-led, one-to-one physiotherapy."
    },
];

export default function PhysiotherapyTeam() {
    return (
        <section className="py-10 sm:py-14 lg:py-24 xl:py-32 bg-white dark:bg-[#0A0A0A]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 sm:mb-14 lg:mb-20 max-w-2xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#513394]/10 text-[#513394] dark:text-[#A78BFA] font-semibold text-xs tracking-widest uppercase mb-6">
                        Professional Team
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                        Meet the specialists behind{" "}
                        <span className="text-[#513394] dark:text-[#A78BFA]">your recovery.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-x-8 md:gap-y-16 max-w-5xl mx-auto">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-6 bg-gray-100 dark:bg-gray-800 shadow-xl group-hover:shadow-2xl transition-all duration-500">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-[#513394]/90 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm p-5 sm:p-6 md:p-8 flex flex-col justify-center text-white">
                                    <p className="text-white/90 text-sm leading-relaxed">
                                        {member.bio}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-gray-900 dark:text-white text-[10px] font-bold uppercase tracking-widest opacity-80">
                                    {member.role}
                                </p>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors">
                                    {member.name}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
