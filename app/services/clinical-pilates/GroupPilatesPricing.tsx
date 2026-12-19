const plans = [
    {
        label: 'Group class',
        price: '₹1,200',
        note: 'Per session. A class of up to four people, led by a certified Pilates instructor.',
        cta: 'Book a Group Class',
        text: 'Hi, I would like to book a group Pilates class at R3BOOT Dadar.',
    },
    {
        label: 'One-to-one',
        price: '₹2,000',
        note: '45-minute session with a physiotherapist. Private, not a group class.',
        cta: 'Book 1:1',
        text: 'Hi, I would like to book a one-to-one Pilates session at R3BOOT.',
    },
]

export function GroupPilatesPricing() {
    return (
        <section id="group-classes" className="py-16 lg:py-24 bg-white dark:bg-[#0A0A0A]">
            <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-4xl">
                <div className="text-center mb-10">
                    <span className="text-[11px] font-black tracking-[0.3em] text-[#513394] dark:text-[#A78BFA] uppercase mb-4 block">
                        GROUP CLASSES // DADAR
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">
                        Group Pilates <span className="text-[#513394] dark:text-[#8B5CF6]">Classes</span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed max-w-2xl mx-auto">
                        Group Pilates at R3BOOT Dadar is a small class of up to four people, led by a certified Pilates instructor. A group class is ₹1,200. A one-to-one session with a physiotherapist is ₹2,000. These are separate options.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {plans.map(plan => (
                        <div key={plan.label} className="flex flex-col rounded-3xl p-7 bg-[#F8F9FA] dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.08]">
                            <h3 className="text-sm font-black tracking-widest uppercase text-gray-500 dark:text-gray-400 mb-3">{plan.label}</h3>
                            <p className="text-4xl font-black text-gray-900 dark:text-white mb-2">{plan.price}</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{plan.note}</p>
                            <a
                                href={`https://wa.me/919702368612?text=${encodeURIComponent(plan.text)}`}
                                target="_blank"
                                rel="nofollow noopener noreferrer"
                                className="mt-auto block text-center bg-[#513394] hover:bg-[#603eb0] text-white font-black px-6 py-3.5 rounded-full transition-colors text-sm"
                            >
                                {plan.cta}
                            </a>
                        </div>
                    ))}
                </div>
                <div className="mt-6 rounded-3xl border border-gray-100 dark:border-white/[0.08] bg-[#F8F9FA] dark:bg-white/[0.04] px-6 py-5 text-center">
                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                        Want to try the group class first? Come in for a group trial at ₹700. That trial is for the group class only, not for a one-to-one session.
                    </p>
                    <a
                        href={`https://wa.me/919702368612?text=${encodeURIComponent('Hi, I would like to book a group Pilates trial class at R3BOOT Dadar.')}`}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="inline-block mt-4 text-sm font-black text-[#513394] dark:text-[#A78BFA] hover:underline"
                    >
                        Book a group trial
                    </a>
                </div>
                <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                    A month of 12 group classes is ₹14,400, which is ₹1,200 a class.
                </p>
            </div>
        </section>
    )
}
