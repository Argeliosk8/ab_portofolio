import TopBanner from "@/app/ui/home/TopBanner";
import ProfileBanner from "../ui/home/ProfileBanner";
import PortfolioBanner from "../ui/home/PortfolioBanner";
import FooterBanner from "../ui/home/FooterBanner";
export default function HomeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
        <TopBanner />
        <ProfileBanner />
        <PortfolioBanner />
        <FooterBanner />
        <section>{children}</section>
    </div>
  
);
}