const plans = [
    { label: 'Trial Class', price: '₹700', note: 'One group class, to try before you commit.', cta: 'Book a Trial', text: 'Hi, I would like to book a group Pilates trial class at R3BOOT Dadar.' },
    { label: '12 Sessions / Month', price: '₹14,400', note: '₹1,200 per session.', cta: 'Ask About This Plan', text: 'Hi, I would like to know about the 12-session group Pilates plan at R3BOOT Dadar.' },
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
                    <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                        Along with one-to-one sessions, R3BOOT now runs group Pilates classes at our Dadar centre.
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
            </div>
        </section>
    )
}
