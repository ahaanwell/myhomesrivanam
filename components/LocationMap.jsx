import Link from "next/link";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d15547.55768557056!2d77.76006!3d13.04271!3m2!1i1024!2i768!4f13.1!2m1!1sMy%20Home%20Srivanam%20Codename%20Anandam%2C%20Konadasapura%20Village%2C%20Whitefield%E2%80%93Hoskote%20Road%2C%20Konadasapura%2C%20Budigere%20Cross!5e0!3m2!1sen!2sus!4v1798137476331!5m2!1sen!2sus";

export const MAP_LINK_URL = "https://maps.app.goo.gl/mgHt22xpDC33Br8B9";

export default function LocationMap() {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-8">
      <div className="w-full h-[380px] md:h-[460px]">
        <iframe
          src={MAP_EMBED_URL}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="My Home Srivanam location map — Konadasapura, Budigere Cross, on Whitefield–Hoskote Road, East Bengaluru"
          aria-label="Google Maps showing My Home Srivanam location on Konadasapura, Budigere Cross, on Whitefield–Hoskote Road, East Bengaluru"
        />
      </div>

      <Link
        href={MAP_LINK_URL}
        target="_blank"
        rel="nofollow noopener noreferrer"
        aria-label="Know more about My Home Srivanam location on Konadasapura, Budigere Cross, on Whitefield–Hoskote Road, East Bengaluru"
        className="block w-full bg-primary hover:bg-primary-dark text-white text-center font-semibold text-lg py-4 transition-colors duration-200"
      >
        Know More About Location
      </Link>
    </div>
  );
}
