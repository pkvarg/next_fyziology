import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <section className="bg-primary-color text-white px-[5%] py-16 md:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto">
        {/* Logo */}
        <div className="mb-12">
          <Link href="/" className="flex items-center text-2xl uppercase gap-4">
            <Image
              src="/assets/images/logo.png"
              alt="logo"
              width={64}
              height={64}
              className="h-16 w-auto brightness-0 invert"
            />
            <div>
              <span
                className="block font-normal text-lg text-[#c5eaf4]"
                style={{ fontFamily: "'Coustard', serif", letterSpacing: '5px' }}
              >
                FYZIO
              </span>
              <span
                className="block text-[#c5eaf4] font-light -mt-2 ml-[3.2rem]"
                style={{ fontFamily: "'Charmonman', serif", textTransform: 'lowercase' }}
              >
                logy
              </span>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Kontaktujte nás</h2>

            {/* Email */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                <Image src="/assets/svg/Email icon.svg" alt="Email" width={32} height={32} />
              </div>
              <div>
                <p className="text-sm opacity-80">Email</p>
                <a
                  href="mailto:info@fyziology.sk"
                  className="text-lg hover:text-cyan-300 transition-colors text-[#c5eaf4]"
                >
                  info@fyziology.sk
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                <Image src="/assets/svg/Phone icon.svg" alt="Phone" width={32} height={32} />
              </div>
              <div>
                <p className="text-sm opacity-80">Telefón</p>
                <a
                  href="tel:+421918378781"
                  className="text-lg hover:text-cyan-300 transition-colors text-[#c5eaf4]"
                >
                  +421 918 378 781
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                <Image src="/assets/svg/Pin icon.svg" alt="Location" width={32} height={32} />
              </div>
              <div>
                <p className="text-sm opacity-80">Ambulancia</p>
                <a
                  href="https://maps.app.goo.gl/Kc8RaixEGxa46mCq6"
                  className="text-lg text-[#c5eaf4] hover:text-cyan-300 transition-colors flex flex-col gap-0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Námestie Martina Benku 12,</span>
                  <span>811 07 Bratislava, Staré Mesto</span>
                  <span className="text-sm opacity-80">(obchodná pasáž, prízemie)</span>
                </a>
              </div>
            </div>

            {/* Company Info */}
            <div className="flex items-start gap-4 mb-8">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                <Image src="/assets/svg/Card icon.svg" alt="ID Card" width={32} height={32} />
              </div>
              <div>
                <p className="text-sm opacity-80">Údaje</p>
                <p className="text-lg text-[#c5eaf4] flex flex-col gap-0">
                  <span>IČO: 56641605</span>
                  <span>DIČ: 1127841165</span>
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="pt-6">
              <h3 className="text-2xl font-bold mb-1">Otváracie hodiny</h3>
              <p className="text-lg text-[#c5eaf4]">Pon-Pia: 8:00 - 12:00 a 13:00 - 16:00</p>
            </div>
          </div>

          {/* Right Column - Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2661.7753978195897!2d17.120386276987766!3d48.15313517124525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476c89496c705da3%3A0x99c0081f3ae23f1c!2sN%C3%A1mestie%20Martina%20Benku%206302%2F12%2C%20811%2007%20Bratislava!5e0!3m2!1ssk!2ssk!4v1736283431680!5m2!1ssk!2ssk"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-100"
            />
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#c5eaf4]">
            <p>©{new Date().getFullYear()} Fyziology</p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/vseobecne-obchodne-podmienky" className="hover:text-cyan-300 transition-colors">
                Všeobecné obchodné podmienky
              </Link>
              <Link href="/reklamacne-podmienky" className="hover:text-cyan-300 transition-colors">
                Reklamačné podmienky
              </Link>
              <Link href="/ochrana-osobnych-udajov" className="hover:text-cyan-300 transition-colors">
                Ochrana osobných údajov
              </Link>
              <Link href="/cookies" className="hover:text-cyan-300 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
          <div className="mt-4 text-center text-xs text-[#c5eaf4]/80">
            <a
              href="https://pictusweb.sk"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              <span className="font-mono">&lt;/&gt;</span> PICTUSWEB
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
