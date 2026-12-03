import { getContent } from "@/lib/content/server";

export async function PartnersSection() {
  const partners = await getContent("partners");
  return (
    <section className="studio-detail-section">
      <h2>Where we distribute books</h2>
      <p>Our distribution network includes these reading platforms and library services.</p>
      <ul className="studio-partners">
        {partners.map((partner) => (
          <li key={partner.name}>
            <a href={partner.url} target="_blank" rel="noopener noreferrer">{partner.name}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
