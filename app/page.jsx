import BCNavbar from "@/components/BC-Navbar";
import BCHero from "@/components/BC-Hero";
import BCServices from "@/components/BC-Services";
import BCAudience from "@/components/BC-Audience";
import BCBenefits from "@/components/BC-Benefits";
import BCProcess from "@/components/BC-Process";
import BCTeam from "@/components/BC-Team";
import BCTestimonials from "@/components/BC-Testimonials";
import BCFaq from "@/components/BC-Faq";
import BCFinalCta from "@/components/BC-FinalCta";
import BCContact from "@/components/BC-Contact";
import BCFooter from "@/components/BC-Footer";
import BCWhatsAppFloat from "@/components/BC-WhatsAppFloat";

export default function BalanceConsultoresPage() {
  return (
    <main className="min-h-screen bg-bc-paper">
      <BCNavbar />
      <BCHero />
      <BCServices />
      <BCAudience />
      <BCBenefits />
      <BCProcess />
      <BCTeam />
      <BCTestimonials />
      <BCFaq />
      <BCFinalCta />
      <BCContact />
      <BCFooter />
      <BCWhatsAppFloat />
    </main>
  );
}
