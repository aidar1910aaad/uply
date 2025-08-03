import CasesBlock from "@/components/CasesBlock";
import ComparisonBlock from "@/components/ComparisonBlock";
import ContactUs from "@/components/ContactUs";
import DevelopmentProcess from "@/components/DevelopmentProcess";
import FAQ from "@/components/FAQ";
import FreeAuditBlock from "@/components/FreeAuditBlock";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import ProblemSolutionBlock from "@/components/ProblemSolutionBlock";
import ReviewsBlock from "@/components/ReviewsBlock";
import Services from "@/components/Services";
import StatementBlock from "@/components/StatementBlock";
import StatisticsBlock from "@/components/StatisticsBlock";
import Technologies from "@/components/Technologies";

export default function Home() {
  return (
    <main>
      <Hero />
      <StatementBlock/>
      <DevelopmentProcess/>
      <Services/>
      <CasesBlock/>
      <Technologies/>
      <Portfolio/>
      <ComparisonBlock/>
      <ReviewsBlock/>
      <ProblemSolutionBlock/>
      <StatisticsBlock/>
      <FreeAuditBlock/>
      <FAQ/>
      <ContactUs/>
    </main>
  );
}
