import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { LogIn, Calendar, Shield } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { MyAppointmentsModal } from "./appointments/MyAppointmentsModal";
import { BookingWizard } from "./BookingWizard/BookingWizard";

interface HeaderProps {
  onOpenBookingModal?: () => void;
}

interface AccountLink {
  to: string;
  label: string;
}

const NAV_ITEMS = [
  { name: "Прайс", href: "#services" },
  { name: "Майстри", href: "#masters" },
  { name: "Простір & Ритуали", href: "#rituals" },
  { name: "Галерея", href: "#gallery" },
  { name: "Контакти", href: "#contacts" },
];

const ROLE_LINKS: Record<string, AccountLink> = {
  Admin: { to: "/admin", label: "Адмінка" },
  Master: { to: "/master/cabinet", label: "Кабінет" },
};

const GUEST_LINK: AccountLink = {
  to: "/auth?mode=register",
  label: "Вхід / Реєстрація",
};

const ACCOUNT_BUTTON_CLASS =
  "flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-medium text-[#F5F0EA] bg-transparent border border-[#3A332C] hover:border-[#C5A880] hover:text-[#C5A880] rounded-full transition-all duration-300";

/**
 * Returns a navigation link for guests, admins and masters.
 * Returns null for a regular authenticated client: they get a button
 * that opens the "My appointments" modal instead of a page navigation.
 */
const getAccountLink = (
  isAuthenticated: boolean,
  role?: string | null,
): AccountLink | null => {
  if (!isAuthenticated) return GUEST_LINK;
  return (role && ROLE_LINKS[role]) || null;
};

export const Header = ({ onOpenBookingModal }: HeaderProps) => {
  const { isAuthenticated, role } = useAppSelector((state) => state.auth);
  const accountLink = getAccountLink(isAuthenticated, role);

  const [isAppointmentsOpen, setIsAppointmentsOpen] = useState(false);
  const closeAppointments = useCallback(() => setIsAppointmentsOpen(false), []);

  const [isBookingWizard, setBookingWizard] = useState(false);
  const closeBookingWizard = useCallback(() => setBookingWizard(false), [])

  const handleOpenBooking = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal();
    } else {
      setBookingWizard(true);
    }
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 transition-all duration-300
      px-4 lg:px-8 py-5
      bg-[#0D0D0D]/60 backdrop-blur-xl 
      border-b border-[#C5A880]/20 
      shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] 
      before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/5 before:via-transparent before:to-white/5 before:pointer-events-none"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link to="/" className="flex flex-col group focus:outline-none">
            <span className="font-luxury text-2xl sm:text-3xl tracking-[0.25em] text-[#F5F0EA] group-hover:text-[#D4B08C] transition-colors uppercase font-medium">
              Aura
            </span>
            <span className="text-[9px] tracking-[0.35em] text-[#C5A880] uppercase -mt-1 font-sans font-medium">
              Beauty Salon &amp; SPA
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-xs lg:text-sm tracking-wider uppercase font-light text-[#D4C8BE] hover:text-[#C5A880] transition-colors duration-300
                        after:content-[''] after:absolute after:bottom-0 after:left-0 
                        after:w-full after:h-[1px] after:bg-[#C5A880] 
                        after:scale-x-0 hover:after:scale-x-100 
                        after:origin-left after:transition-transform after:duration-300"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="tel:+380674201188"
              className="hidden xl:block text-xs lg:text-sm tracking-wider text-[#E8DFD8] hover:text-[#C5A880] transition-colors font-medium"
            >
              +380 (67) 420-11-88
            </a>

            {accountLink ? (
              <Link to={accountLink.to} className={ACCOUNT_BUTTON_CLASS}>
                <LogIn className="w-3.5 h-3.5" />
                <span>{accountLink.label}</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setIsAppointmentsOpen(true)}
                className={ACCOUNT_BUTTON_CLASS}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Мої записи</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleOpenBooking}
              className="flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-widest font-semibold text-[#12100E] bg-gradient-to-r from-[#D4B08C] via-[#C5A880] to-[#B3936B] hover:brightness-110 active:scale-95 rounded-full shadow-[0_0_15px_rgba(197,168,128,0.25)] transition-all duration-300"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Записатися</span>
            </button>

            <div className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full border border-[#2A241E] text-[#9E8A70]">
              <Shield className="w-4 h-4" />
            </div>
          </div>
        </div>
      </header>

      {!accountLink && (
        <MyAppointmentsModal isOpen={isAppointmentsOpen} onClose={closeAppointments} />
      )}

      <BookingWizard 
        isOpen={isBookingWizard} 
        onClose={closeBookingWizard} 
      />
    </> 
  );
};