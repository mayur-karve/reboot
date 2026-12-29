import { PHYSIO_PRICE_LABEL, PHYSIO_SESSION_MINUTES } from '@/lib/physio/pricing'

/** City-wide questions people ask Google and ChatGPT about physiotherapy. Clinic logistics live in the location FAQs. */
export const physiotherapyFaqs = [
  {
    question: 'How much does a physiotherapy session cost in Mumbai?',
    answer: `Clinic listings for Mumbai commonly show about ₹600 to ₹2,500 a session. The gap mostly comes down to session length, the physiotherapist's experience and whether you have them to yourself. At R3BOOT, ${PHYSIO_SESSION_MINUTES} minutes one to one is ${PHYSIO_PRICE_LABEL}, and the first visit includes both the assessment and your first treatment.`,
  },
  {
    question: 'How do I choose a good physiotherapist in Mumbai?',
    answer:
      'Ask four things before you book: who will treat you and what they are qualified in, how long you get with them, whether they assess before treating, and how they will measure progress. A good physiotherapist gives you an estimate of sessions, exercises to do at home, and a clear point at which you stop coming.',
  },
  {
    question: 'How many physiotherapy sessions will I need?',
    answer:
      'As a guide, recent back pain often takes 4 to 8 sessions, desk-related neck pain 4 to 6, knee pain 6 to 12, and shoulder problems 6 to 10 over 6 to 12 weeks. Long-standing pain and rehab after surgery take longer. You get an estimate for your own case at the first visit.',
  },
  {
    question: 'How long until physiotherapy starts to work?',
    answer:
      'Many people notice some change within the first few sessions, usually easier movement before the pain fully settles. Strength and tendon problems need weeks of steady loading. If nothing has changed after three or four sessions, your physiotherapist should reassess and change the plan, or refer you to a doctor.',
  },
  {
    question: 'Does physiotherapy hurt, and are there side effects?',
    answer:
      'It should not be severely painful. Some discomfort during hands-on work or exercise is common, and mild soreness for a day or two afterwards is normal. Dry needling can leave a small bruise. Tell your physiotherapist if pain is sharp, spreading or still worse after 48 hours, so the plan can be adjusted.',
  },
  {
    question: 'What should I tell my physiotherapist at the first visit?',
    answer:
      'When it started, what makes it better or worse, whether it wakes you at night, any numbness or weakness, past injuries and surgery, medicines you take, and what you want to get back to. Mention pregnancy, a pacemaker, blood thinners, osteoporosis or a history of cancer, because they change which treatments are safe.',
  },
  {
    question: 'What should I wear, and will I need to undress?',
    answer:
      'Wear something you can move in. Shorts help for knee, hip and ankle problems, and a sleeveless top or vest helps for the neck and shoulder. You only need to uncover the area being assessed, and you can say no or ask for a pause at any time.',
  },
  {
    question: 'What should I avoid after a physiotherapy session?',
    answer:
      'Skip very heavy training of the treated area for about 24 hours if it feels sore, and avoid adding new exercises beyond the plan you were given. Complete rest is rarely needed. Normal walking and light movement usually help the soreness settle.',
  },
  {
    question: 'Do I need a doctor referral or a scan before physiotherapy?',
    answer:
      'No referral is needed to book at R3BOOT, and most muscle and joint pain can be assessed without a scan. If you already have an MRI, X-ray or surgical notes, bring them. If the assessment suggests you need imaging or a specialist, we tell you.',
  },
  {
    question: 'Which R3BOOT clinic should I choose, Dadar or Lower Parel?',
    answer:
      'Choose Dadar East for evening or Sunday appointments and for rehab on the aqua treadmill. Choose Lower Parel for a slot before work from 7:15 AM, or if you are around Prabhadevi, Worli or Lower Parel. The session length and price are the same at both.',
  },
]
