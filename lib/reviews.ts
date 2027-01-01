/**
 * Real Google reviews, pulled from both R3BOOT profiles on 25 Dec 2026.
 *
 * Every quote is the reviewer's exact words, typos included, or an unbroken excerpt of them.
 * Do not reword, merge or invent quotes here: add a new one only by copying it from Google.
 * `ago` is the month it was posted, so it never goes stale.
 * `avatar` is only ever the reviewer's own photo.
 */
export type Review = {
  name: string
  meta: string
  ago: string
  avatar?: string
  quote: string
  rating: number
}

/** Google review totals on 25 Dec 2026: Dadar 192, Lower Parel 55, both rated 5.0. */
export const REVIEW_COUNTS = { dadar: 192, lowerParel: 55 } as const
/** Rounded down on purpose so it stays true. */
export const REVIEW_TOTAL_LABEL = '240+'

const r = {
  murtuza: {
    name: "Murtuza Lehri",
    meta: 'Google User · 3 reviews',
    ago: 'Nov 2026',
    rating: 5,
    quote: "Excellent facilities and a very professional setup at Reboot Physiotherapy Centre, Dadar. I visited for a stiff shoulder and was thoroughly assessed by Dr. Pooja, who provided clear guidance and the right direction for my recovery. Truly impressed by her expertise and the centre’s overall standards. Highly recommended!",
  },
  siddh: {
    name: "ŞIDDH Acharya",
    meta: 'Google User · 10 reviews',
    ago: 'Apr 2026',
    rating: 5,
    quote: "I had an excellent experience with my physiotherapy session. The therapist took the time to thoroughly assess my condition and explained the root cause in a very simple way. The treatment was effective, and I started seeing improvement sooner than expected. The clinic was clean, well-maintained, and very professionally managed. Would definitely recommend to anyone looking for quality care.",
  },
  kashyap: {
    name: "Kashyap Kapasi",
    meta: 'Google User · 7 reviews',
    ago: 'Mar 2026',
    rating: 5,
    quote: "Modern immaculate place which is very functional to perform all types of physiotherapy exercises. Dr Nirmal took deep interest in evaluating my knee pain issue and recommended the best therapy plan",
  },
  pawan: {
    name: "Pawan Mistry",
    meta: 'Local Guide · 29 reviews',
    ago: 'Mar 2026',
    rating: 5,
    quote: "Recently visited R3boot in Dadar and had a great experience. I did a physio session for my lower back along with their contrast therapy which included a cold plunge and red light sauna. The setup is very professional and you can tell the team really understands recovery and sports science. Felt significantly better after the session. A great place for athletes, gym-goers, or anyone serious about recovery.",
  },
  aneesh: {
    name: "Aneesh Mitra",
    meta: 'Google User · 7 reviews',
    ago: 'Aug 2026',
    rating: 5,
    quote: "Excellent physio session for lower back muscle stiffness.",
  },
  harshita: {
    name: "Harshita Dugar",
    meta: 'Google User · 8 reviews',
    ago: 'Feb 2026',
    rating: 5,
    quote: "I really loved the variety of equipment and the way the therapy is structured here. It’s one place where you can take care of both pre and post workout recovery. The physiotherapists were excellent they took the time to listen to all my concerns and made me feel very comfortable throughout",
  },
  ritika: {
    name: "Ritika Thakkar",
    meta: 'Local Guide · 16 reviews',
    ago: 'May 2026',
    rating: 5,
    quote: "The Physio doctor - Dr. Vaishali, seems very good at her job and explains very well. Would definitely recommend them for knee injuries and general rehab.",
  },
  amisha: {
    name: "Amisha",
    meta: 'Google User · 6 reviews',
    ago: 'May 2026',
    rating: 5,
    quote: "I had a wonderful experience. The physiotherapist did my screening for injury prevention and recovery and has guided me to a great protocol for recovery and conditioning aligning with my goals. Really happy with the assessment and excited to use the full scope of recovery tools available at reboot maximise my performance!",
  },
  bhaveshC: {
    name: "Bhavesh Chheda",
    meta: 'Local Guide · 69 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "With my disc compression (slip disc between L4-L5), post doc’s suggestion, started rehab. The physiotherapist explained which exercise will help relieve the muscle and then gradually increase and improve upon strengthening.",
  },
  bhaveshP: {
    name: "Bhavesh Chheda",
    meta: 'Local Guide · 69 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "The reformed Pilates is amazing as it focuses on specific strengthening of muscles by keeping core engaged and it’s done wonders.",
  },
  deepali: {
    name: "Deepali Chheda",
    meta: 'Google User · 7 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "Physiotherapist Vaishali’s thorough assessment, along with Pooja’s guidance, helped create a recovery plan that worked around my training schedule, including sports massage and contrast therapy every alternate week.",
  },
  praveen: {
    name: "Praveen P Pillai",
    meta: 'Google User · 14 reviews',
    ago: 'Dec 2026',
    rating: 5,
    quote: "Indeed exceptional. New concept. Focused specially for athletes and alike. Impressed with their rehab set up. All over 10/10. Good staff. Neat and hygiene environment. All the best to Diyan Sir for taking it up to great heights. Must visit again !",
  },
  kyal: {
    name: "dev kyal",
    meta: 'Google User · 10 reviews',
    ago: 'Jan 2026',
    rating: 5,
    quote: "Excellent service and equipment. Perfect for recovery and sports rehabilitation.",
  },
  param: {
    name: "Param Sheth",
    meta: 'Google User · 4 reviews',
    ago: 'Aug 2026',
    rating: 5,
    quote: "Best recovery center in Mumbai, has all the facilities one would require. Recommend for injuries or even general health.",
  },
  ramesh: {
    name: "RAMESH DOSHI",
    meta: 'Google User · 5 reviews',
    ago: 'Jan 2026',
    rating: 5,
    quote: "It was a great experience . The staff navigated me to aqua treadmill service and all other service was excellent.",
  },
  om: {
    name: "Om Bhimjiyani",
    meta: 'Google User · 10 reviews',
    ago: 'Jan 2026',
    rating: 5,
    quote: "Absolutely Fantastic, I opted for a sports massage, I feel really good A lot of facilities available here including hydrotherapy that has a treadmill with half your body under water for recovery. Definitely worth it for any rehabilitation and recovery post surgery/ injury.",
  },
  rishi: {
    name: "Rishi Agarwal",
    meta: 'Google User · 2 reviews',
    ago: 'Aug 2026',
    rating: 5,
    quote: "Good facilities and people. Tried contrast therapy, looking forward to trying the underwater therapy.",
  },
  firdaus: {
    name: "Firdaus Variava",
    meta: 'Local Guide · 55 reviews',
    ago: 'Oct 2026',
    rating: 5,
    quote: "Had a great sports psychology session with Sakshi. She was really knowledgeable and gave me some practical and easily usable methods to improve my sports performance.",
  },
  ryan: {
    name: "Ryan Shah",
    meta: 'Google User · 7 reviews',
    ago: 'Jan 2026',
    avatar: '/images/Customer_Review/Ryan Shah.svg',
    rating: 5,
    quote: "A special mention to the founders, Diyan Kubadia and Alkesh Kubadia, whose vision and personal involvement clearly reflect in the quality of care and overall experience. R3boot stands out for its ethical approach and genuine focus on long-term recovery. Highly recommended.",
  },
  arjunLP: {
    name: "Arjun",
    meta: 'Local Guide · 53 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "OUTSTANDING!! What an experience! The contrast therapy made me feel energised. Would recommend it for anyone who has had a tiring day both mentally as well as physically.",
  },
  jahnavi: {
    name: "Jahnavi Dodai",
    meta: 'Google User · 2 reviews',
    ago: 'Nov 2026',
    rating: 5,
    quote: "Really enjoyed my Pilates class here. They are attentive, correct form without making you feel watched, and the sessions are well paced, challenging but never rushed. My core and posture already feel stronger. Highly recommend, especially if you want proper guidance over a generic workout.",
  },
  disha: {
    name: "Disha Shinde",
    meta: 'Google User · 12 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "I had a great experience with Dr Saanvi doing pilates for the 1st time in my life. She is very good with her skills and Reboot is a fun place to work out",
  },
  harshil: {
    name: "Harshil Vora",
    meta: 'Local Guide · 73 reviews',
    ago: 'Jun 2026',
    rating: 5,
    quote: "It's so much better than a regular studio pilates session! Mr. Alkesh and Dr. Vaishali are really fantastic at what they do!",
  },
  rashi: {
    name: "Rashi Muthukumar",
    meta: 'Google User · 5 reviews',
    ago: 'Jun 2026',
    rating: 5,
    quote: "I did their Pilates class with the founder Diyan, and it was fabulous. Vaishali was my instructor, and she guided me through the process in a professional manner. R3boot has advanced equipments, skilled physiotherapists, and a vibrant ambience. Definitely worth a visit!",
  },
  yogesh: {
    name: "Yogesh Bhatte",
    meta: 'Local Guide · 20 reviews',
    ago: 'Jul 2026',
    avatar: '/images/Customer_Review/Yogesh Bhatte.svg',
    rating: 5,
    quote: "R3boot offers an outstanding wellness experience. The Pilates sessions are expertly guided, and the contrast therapy is a fantastic addition for recovery and relaxation. The studio is clean, modern, and welcoming, with a team that genuinely cares about your wellbeing. I always leave feeling stronger, refreshed, and re-energized. Highly recommend!",
  },
  sonal: {
    name: "Sonal Malik",
    meta: 'Google User · 4 reviews',
    ago: 'Jan 2026',
    avatar: '/images/Customer_Review/Sonal Malik.png',
    rating: 5,
    quote: "The Pilates sessions were highly personalized, with clear focus on alignment, core strength, and correcting long-standing posture issues. The therapist took time to understand my problem areas rather than rushing through a routine. I’ve already noticed better posture and reduced stiffness.",
  },
  sonalLP: {
    name: "Sonal Malik",
    meta: 'Google User · 4 reviews',
    ago: 'Sep 2026',
    avatar: '/images/Customer_Review/Sonal Malik.png',
    rating: 5,
    quote: "The space is beautiful, the experience is thoughtfully done with great attention to detail, and I walked out feeling completely refreshed. Definitely recommend!",
  },
  manoj: {
    name: "Manoj yadav",
    meta: 'Google User · 1 review',
    ago: 'Nov 2026',
    rating: 5,
    quote: "Alkesh understands and personalizes your pilates workout as per your goals",
  },
  neha: {
    name: "Neha",
    meta: 'Google User · 7 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "Had a fantastic Pilates session at Reboot! The team is highly professional, experienced, and incredibly warm. They take the time to understand your body before recommending the right therapy or workout. Definitely coming back for contrast therapy. Kudos to the entire team!",
  },
  viral: {
    name: "Viral Doshi",
    meta: 'Google User · 1 review',
    ago: 'Aug 2026',
    rating: 5,
    quote: "Great experience at their new branch. I tried the sports massage with cupping and really enjoyed it. The therapist was professional and focused on the areas that needed attention. Felt much better after the session. They offer a great range of services including physiotherapy, contrast therapy, sports massage, cupping and reformer Pilates. Clean, modern space and definitely worth checking out for fitness and recovery.",
  },
  dashmesh: {
    name: "Dashmesh Singh",
    meta: 'Local Guide · 56 reviews',
    ago: 'Dec 2026',
    rating: 5,
    quote: "Got a one hour sports massage and the therapist was extremely knowledgeable, thorough and a fantastic job even w cupping to relieve and understand where my body needed it the most. Totally recommenddd",
  },
  abhishek: {
    name: "Abhishek",
    meta: 'Google User · 6 reviews',
    ago: 'Oct 2026',
    rating: 5,
    quote: "Sports massage at R3boot was excellent. Deep, focused massage that targeted every tight spot. Painful in the best way and thanks to Akshay I left feeling completely refreshed. Highly recommended!",
  },
  maitreyi: {
    name: "Maitreyi Parulekar",
    meta: 'Google User · 4 reviews',
    ago: 'Oct 2026',
    rating: 5,
    quote: "Had a great experience at Reboot Center! Got a sports massage and really liked the overall experience. The session was focused on recovery and muscle relief, which is exactly what an athlete needs. The atmosphere was relaxing and professional. Definitely recommend it to athletes and anyone looking for quality sports recovery.",
  },
  bhaveshD: {
    name: "Bhavesh Dhotre",
    meta: 'Google User · 7 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "Had a really good experience at R3BOOT Dadar for a sports massage. The therapist was professional, understood my training needs well, and the session was exactly what I needed for recovery. The overall centre is clean, well-equipped, and has a great recovery-focused vibe. Definitely recommend it if you’re into running, hyrox, or regular training.",
  },
  dhaval: {
    name: "Dhaval Sanchala",
    meta: 'Google User · 5 reviews',
    ago: 'Aug 2026',
    rating: 5,
    quote: "Fantastic sports massage by Askshay Nalavde at R3BOOT, Dadar. He understood my problem areas immediately and worked with perfect pressure and technique. Felt lighter, relaxed, and fully recovered after the session. Highly recommended.",
  },
  hemant: {
    name: "Hemant Kadam",
    meta: 'Local Guide · 6 reviews',
    ago: 'Jul 2026',
    avatar: '/images/Customer_Review/Hemant Kadam.svg',
    rating: 5,
    quote: "The therapist was extremely knowledgeable and skilled. Before starting, he took the time to assess my condition and understand where I was experiencing tightness and discomfort.",
  },
  anil: {
    name: "Anil Kale",
    meta: 'Google User · 8 reviews',
    ago: 'Dec 2026',
    rating: 5,
    quote: "The therapist was very professional, attentive, and understanding of my discomfort. The massage was excellent, and I felt a significant improvement in my neck pain afterward. The service was outstanding, and the overall experience was very satisfying",
  },
  dharmesh: {
    name: "Dharmesh Thakkar",
    meta: 'Google User · 2 reviews',
    ago: 'Jan 2026',
    rating: 5,
    quote: "The deep tissue massage, cupping therapy, and ice water treatment helped relieve my body stiffness tremendously, while the red sauna session left me feeling completely rejuvenated.",
  },
  manish: {
    name: "Manish Agrawal",
    meta: 'Google User · 2 reviews',
    ago: 'Jan 2026',
    rating: 5,
    quote: "I had significant body stiffness, and the deep tissue massage and cupping therapy at Reboot Treatment worked very well. The ice water therapy and red sauna treatment were also very helpful. Highly recommended.",
  },
  sony: {
    name: "Sony Patel",
    meta: 'Google User · 2 reviews',
    ago: 'Sep 2026',
    avatar: '/images/Customer_Review/Sony Patel.svg',
    rating: 5,
    quote: "Highly recommend! Went in with intense post-workout muscle soreness and left feeling completely relaxed. The therapist was an absolute expert and applied the perfect amount of pressure. The combination of sports massage and cupping completely released all my tension. Will definitely be back!",
  },
  nikeey: {
    name: "Nikeey Shah",
    meta: 'Google User · 3 reviews',
    ago: 'Aug 2026',
    avatar: '/images/Customer_Review/Nikeey Shah.svg',
    rating: 5,
    quote: "Amazing experience!I got sports cupping massage for my shoulders after heavy weight lifting and felt an immediate release of tension and better mobility. Totally worth it for the relief.",
  },
  sonia: {
    name: "Sonia Chhoda",
    meta: 'Local Guide · 55 reviews',
    ago: 'Jul 2026',
    avatar: '/images/Customer_Review/Sonia Chhoda.svg',
    rating: 4,
    quote: "Got the sports massage done .. very happy with the masseuse and with the overall experience - dry cupping and oil massage. The center is very clean and neat too. Looking forward to try the other therapies here.",
  },
  rishav: {
    name: "Rishav Rohan",
    meta: 'Google User · 11 reviews',
    ago: 'Nov 2026',
    rating: 5,
    quote: "I had an icebath recovery session today post my beginner Hyrox training session and it was absolutely amazing.",
  },
  tahir: {
    name: "Tahir Gorji",
    meta: 'Google User · 1 review',
    ago: 'Oct 2026',
    rating: 5,
    quote: "What a lovely experience. Brilliant from start to finish. Very welcoming. Booked in advance for a 1 hour contrast therapy. Helped me through the session. Great clean facilities. Excellent for recovery. Will be booking in for my regular maintenance. Well worth a try.",
  },
  juhi: {
    name: "Juhi Sureka",
    meta: 'Google User · 4 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "It was a lovely experience It was our first time doing an ice bath and it was super easy because we were guided very well. They made us super comfortable. Highly recommended.",
  },
  vaishaliM: {
    name: "Vaishali Matavkar",
    meta: 'Google User · 10 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "I really enjoyed the contrast session therapy. I tried it for the first time and had a very good experience. The staff is extremely friendly and professional. Ms. Sanvi attended to me and was very knowledgeable, patient, and explained the entire process clearly. She made sure I was comfortable throughout the session. Overall, a great experience and I would definitely recommend it!",
  },
  vivaan: {
    name: "Vivaan Turakhia",
    meta: 'Google User · 6 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "Extremely professional staff and services. As someone who just wanted recovery without being too active, I understood the differences because of the staffs’ expertise - and felt absolutely refreshed after the contrast therapy. Highly recommended for everyone!!",
  },
  haineel: {
    name: "Haineel Shah",
    meta: 'Local Guide · 23 reviews',
    ago: 'Jun 2026',
    rating: 5,
    quote: "Amazing Facilities. Personally Tried Ice Bath and Red Light Sauna and it was really effective. Ice Bath is a must try!",
  },
  chandrakant: {
    name: "Chandrakant Chande",
    meta: 'Google User · 1 review',
    ago: 'Jan 2026',
    rating: 5,
    quote: "Reboot team was wonderful. Navigated me through the entire contrast therapy experience with great insights. My body also feels lighter and better. Would definately recommend this place for someone looking for a good recovery and rehabilitation place. Team and entire set up is fantastic.",
  },
  akshay: {
    name: "akshay menon",
    meta: 'Local Guide · 32 reviews',
    ago: 'Sep 2026',
    rating: 5,
    quote: "Super professionally run place. Did the contrast therapy - ice plunge and sauna, followed by a sports massage and stretching, right after Hyrox. My first ice plunge experience and was v impressed by the patient staff, quality and overall cleanliness. Can't recommend highly enough. More strength to you, good folks at REBOOT !",
  },
  namrata: {
    name: "Namrata Doshi",
    meta: 'Local Guide · 17 reviews',
    ago: 'Jan 2026',
    avatar: '/images/Customer_Review/Namrata Doshi.png',
    rating: 5,
    quote: "I had an excellent experience at this sports recovery centre. The team is highly professional, knowledgeable, and genuinely caring. From the initial assessment to the recovery plan, everything was clearly explained and tailored to my needs.",
  },
} satisfies Record<string, Review>

export type ReviewService =
  | 'physio'
  | 'physioLowerParel'
  | 'shoulder'
  | 'disc'
  | 'screening'
  | 'aqua'
  | 'psychology'
  | 'pilates'
  | 'pilatesLowerParel'
  | 'massage'
  | 'cupping'
  | 'deepTissue'
  | 'contrast'
  | 'contrastLowerParel'
  | 'recovery'
  | 'mixed'

/** Reviews grouped by service. Aqua has few of its own, so physiotherapy reviews fill it. */
export const reviews: Record<ReviewService, Review[]> = {
  physio: [r.murtuza, r.siddh, r.kashyap, r.pawan, r.aneesh, r.harshita, r.ritika, r.deepali],
  physioLowerParel: [r.bhaveshC, r.deepali, r.nikeey, r.sony, r.viral, r.arjunLP],
  shoulder: [r.murtuza, r.nikeey, r.siddh, r.harshita, r.pawan, r.ritika],
  disc: [r.bhaveshC, r.pawan, r.aneesh, r.siddh, r.harshita, r.ritika],
  screening: [r.amisha, r.deepali, r.harshita, r.siddh, r.bhaveshD, r.rishav],
  aqua: [r.ramesh, r.om, r.rishi, r.murtuza, r.siddh, r.kashyap, r.pawan, r.ritika, r.harshita],
  psychology: [r.firdaus, r.ryan, r.arjunLP],
  pilates: [r.jahnavi, r.harshil, r.rashi, r.sonal, r.yogesh, r.disha],
  pilatesLowerParel: [r.neha, r.manoj, r.bhaveshP, r.sonalLP],
  massage: [r.dashmesh, r.abhishek, r.bhaveshD, r.dhaval, r.anil, r.maitreyi],
  cupping: [r.dashmesh, r.hemant, r.manish, r.sony, r.nikeey, r.sonia],
  deepTissue: [r.manish, r.dharmesh, r.abhishek, r.dhaval, r.anil],
  contrast: [r.tahir, r.vaishaliM, r.chandrakant, r.rishav, r.haineel, r.juhi, r.vivaan],
  contrastLowerParel: [r.arjunLP, r.sonalLP, r.viral, r.juhi, r.vaishaliM, r.vivaan],
  recovery: [r.param, r.kyal, r.namrata, r.maitreyi, r.akshay, r.praveen],
  mixed: [r.murtuza, r.jahnavi, r.abhishek, r.tahir, r.firdaus, r.bhaveshC, r.vaishaliM, r.pawan, r.ramesh, r.bhaveshD, r.rashi],
}
