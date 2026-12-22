import { motion } from 'framer-motion';
import { MapPin, MessageCircle } from 'lucide-react';

const officeName = '오투타워';
const officeAddress = '서울 영등포구 의사당대로 83';
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${officeAddress} ${officeName}`)}&output=embed`;

export default function Contact() {
  return (
    <section id="contact" className="bg-mint-300 py-24 text-ink sm:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="mb-10 max-w-4xl"
        >
          <p className="text-xs font-black uppercase tracking-[0.22em] text-ink/55">Contact</p>
          <h2 className="mt-4 text-balance text-4xl font-black leading-tight sm:text-6xl">
            기록하고 싶은 사람이 있다면, 도감 스튜디오와 이야기해보세요.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="overflow-hidden border border-ink/12 bg-white">
            <iframe
              title={`도감 스튜디오 위치 - ${officeName}`}
              src={mapSrc}
              className="h-[360px] w-full sm:h-[430px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="border border-ink/12 bg-ink p-6 text-white sm:p-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 shrink-0 text-mint-300" size={22} />
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-mint-300">Office</p>
                <p className="mt-3 text-2xl font-black">{officeName}</p>
                <p className="mt-2 text-sm leading-6 text-white/58">{officeAddress}</p>
              </div>
            </div>

            <p className="mt-10 text-lg font-bold leading-8">
              프로젝트 문의, 포맷 개발, 외주 제작, 판권 상담을 함께 논의합니다.
            </p>

            <button
              type="button"
              disabled
              className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-mint-300 px-5 py-4 text-sm font-black text-ink"
            >
              <MessageCircle size={18} />
              프로젝트 문의하기
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
