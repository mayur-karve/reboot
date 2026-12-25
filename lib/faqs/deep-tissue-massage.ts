import {
  MASSAGE_PRICE_LABEL,
  MASSAGE_SESSION_MINUTES,
} from '@/lib/massage/pricing'

/**
 * FAQs for /services/sports-massage/deep-tissue-massage.
 * Each answer is 40 to 70 words, starts with the answer and makes sense quoted alone.
 * Prices come from lib/massage/pricing.ts, never typed by hand.
 */
export const deepTissueMassageFaqs = [
  {
    question: 'What exactly is deep tissue massage?',
    answer:
      'Deep tissue massage is slow, firm pressure aimed at the deeper muscle layers and the fascia around them, usually on a few specific areas of chronic tightness. It is not a harder Swedish massage. The therapist uses slow strokes, sustained pressure on knots and cross-fibre friction, and checks how the tissue responds before going further.',
  },
  {
    question: 'Does deep tissue massage hurt, and how much pressure is right?',
    answer:
      'It should feel intense but tolerable, around 3 to 4 out of 10, and you should still be able to breathe out slowly. Sharp, burning, electric or travelling pain means stop and say so. At R3BOOT the working ceiling is 4 out of 10 unless a rehab plan says otherwise, and you can ask for lighter pressure at any point.',
  },
  {
    question: 'How long will I be sore after a deep tissue massage?',
    answer:
      'Mild soreness for 24 to 48 hours is normal, like the day after an unfamiliar workout. A warm shower, an easy walk and normal water intake help. Pain that is sharp, getting worse, still strong after about 72 hours, or that comes with numbness, swelling or large bruising is not normal. Message us and we will advise you.',
  },
  {
    question: 'What is the difference between deep tissue, sports and Swedish massage?',
    answer:
      'Swedish massage is light to moderate pressure aimed at relaxation. Deep tissue is a technique: slow, firm pressure on chronic knots and tight areas. Sports massage is an assessment-led approach timed to training, and it uses deep tissue when the tissue calls for it. If you sit most of the day and are not training for an event, deep tissue is usually the closer match.',
  },
  {
    question: 'Can I get a full body deep tissue massage in 60 minutes?',
    answer:
      'You can book a full body session, but it will not be deep everywhere. In 60 minutes we prefer deep, focused work on two or three areas, such as neck and upper back, or lower back and hips, with lighter work elsewhere. A rushed full body routine gives you pressure everywhere and lasting change nowhere.',
  },
  {
    question: 'How much does deep tissue massage cost at R3BOOT?',
    answer: `A ${MASSAGE_SESSION_MINUTES}-minute session costs ${MASSAGE_PRICE_LABEL}. That covers a short assessment, a certified therapist working on your specific areas, aftercare advice and a clinic setting rather than a spa menu. Spa prices vary by venue and add-ons, so compare what is included, not only the number.`,
  },
  {
    question: 'How often should I get deep tissue massage for desk tightness?',
    answer:
      'Most desk workers start with one session a week or a fortnight for 3 to 4 sessions, then move to every 2 to 4 weeks once the area stays loose. This is a typical range, not a promise. It will not hold if your desk stays the same, so pair it with a screen at eye level, regular breaks and the drills we show you.',
  },
  {
    question: 'Who should not have deep tissue massage?',
    answer:
      'Skip it, or get a doctor\'s clearance first, if you have a history of blood clots or DVT, take blood thinners, or have a recent fracture, surgery or injury, osteoporosis, a skin infection, a fever, or numbness or weakness in a limb. With varicose veins we avoid the affected area. If you are pregnant, tell us when booking.',
  },
  {
    question: 'Can deep tissue massage help a stiff neck, upper back knots or lower back pain?',
    answer:
      'Yes, when the cause is muscular: tight upper traps, knots between the shoulder blades and lower back tightness from sitting often respond well. See a physiotherapist first if pain shoots into an arm or leg, you have numbness or weakness, or the pain started after a fall. R3BOOT has both under one roof, so we can redirect you.',
  },
]
