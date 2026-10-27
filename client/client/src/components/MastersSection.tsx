import { getActiveMasters } from "@/api/masters";
import type { MasterResponseDto } from "@/types";
import { useQuery } from "@tanstack/react-query";

export const MastersSection = () => {
  const { data: masters, isLoading, isError } = useQuery<MasterResponseDto[]>({
    queryKey: ["masters-list"],
    queryFn: getActiveMasters,
  });

  if (isLoading) return <div>Завантаження даних...</div>;
  if (isError) return <div>Сталася помилка при завантаженні.</div>;

  return (
    <section
      id="masters"
      className="py-20 bg-[#0D0D0D] text-[#F5F0EA] border-t border-[#1E1914]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#C5A880] font-medium mb-2">
            Експерти краси та догляду <span className="mx-1 text-[#4A3E31]">·</span>{" "}
            Міжнародна кваліфікація
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl uppercase tracking-wider">
            Наші топ-майстри
          </h2>
          <div className="w-12 h-px bg-[#C5A880]/40 mx-auto my-4" />
          <p className="text-xs sm:text-sm text-[#8C7A6B] max-w-xl mx-auto font-light leading-relaxed">
            Команда талановитих стилістів, колористів та nail-майстрів з
            бездоганним відчуттям естетики, форми та колористики.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {masters?.map(({ id, fullName, title, services }) => (
            <div
              key={id}
              className="group bg-[#14110E] border border-[#2A241F] rounded-2xl p-4"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-xl mb-5">
                <img
                  src={`/images/${id}.jpg`}
                  alt={fullName}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold mb-1">
                {title}
              </p>
              <h3 className="font-serif text-xl font-medium mb-3">{fullName}</h3>

              <p className="text-[10px] uppercase tracking-widest text-[#8C7A6B] font-medium mb-2">
                Спеціалізація:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {services.map((service) => (
                  <span
                    key={service}
                    className="px-2.5 py-1 rounded-md bg-[#1E1914] border border-[#2A241F] text-[10px] text-[#A39282] font-light"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};