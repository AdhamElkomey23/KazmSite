import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import Home from "@/pages/home";
import TermsOfService from "@/pages/terms-of-service";
import NorthCoast from "@/pages/north-coast";
import SiwaSanctuarySimple from "@/pages/siwa-sanctuary-simple";
import AdrereAmellal from "@/pages/adrere-amellal";
import TaziryEcolodge from "@/pages/taziry-ecolodge";
import SiwaShaliResort from "@/pages/siwa-shali-resort";
import SoleiOldTown from "@/pages/solei-old-town";
import SoleiRoyal from "@/pages/solei-royal";
import TalistSiwa from "@/pages/talist-siwa";
import AzadSiwaHotel from "@/pages/azad-siwa-hotel";
import GhalietEcolodgeSpa from "@/pages/ghaliet-ecolodge-spa";
import TheGHotelSeashell from "@/pages/the-g-hotel-seashell";
import VidaMarinaResortMarassi from "@/pages/vida-marina-resort-marassi";
import AlAlameinHotel from "@/pages/al-alamein-hotel";
import RixosPremiumAlamein from "@/pages/rixos-premium-alamein";
import AddressBeachResortMarassi from "@/pages/address-beach-resort-marassi";
import CasaCookNorthCoast from "@/pages/casa-cook-north-coast";
import JazAlmazaBeachResort from "@/pages/jaz-almaza-beach-resort";
import AddressMarassiGolfResort from "@/pages/address-marassi-golf-resort";

import SaltLakeFloatTherapy from "@/pages/salt-lake-float-therapy";
import SunsetSandSurfing from "@/pages/sunset-sand-surfing";
import CleopatraSpringRSoak from "@/pages/cleopatra-spring-soak";
import DesertBreathworkMeditation from "@/pages/desert-breathwork-meditation";
import SleepingUnderStars from "@/pages/sleeping-under-stars";
import SunsetHorsebackRide from "@/pages/sunset-horseback-ride";
import DesertStargazingExperience from "@/pages/desert-stargazing-experience";
import FlamingoWatchingExperience from "@/pages/flamingo-watching-experience";
import TraditionalSandBathHealing from "@/pages/traditional-sand-bath-healing";
import OracleTemplePilgrimage from "@/pages/oracle-temple-pilgrimage";
import ExperiencesArchive from "@/pages/ExperiencesArchive";
import NewExperiencesArchive from "@/pages/NewExperiencesArchive";
import ToursListing from "@/pages/ToursListing";
import AdminLogin from "@/pages/admin-login";
import AdminDashboard from "@/pages/admin-dashboard";
import PageBuilderPage from "@/pages/page-builder";
import PremiumExperienceSingle from "@/pages/premium-experience-single";
import GetQuote from "@/pages/get-quote";
import SiwaTravelTips from "@/pages/siwa-travel-tips";
import NorthCoastTravelTips from "@/pages/north-coast-travel-tips";
import SiwaFAQ from "@/pages/siwa-faq";
import NorthCoastFAQ from "@/pages/north-coast-faq";
import NotFound from "@/pages/not-found";

// Scroll Restoration Component
function ScrollRestoration() {
  const [location] = useLocation();

  useEffect(() => {
    // Scroll to top whenever the location changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // Use instant for immediate scroll, 'smooth' for animated
    });
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollRestoration />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/terms-of-service" component={TermsOfService} />
        <Route path="/north-coast" component={NorthCoast} />
        <Route path="/siwa-sanctuary" component={SiwaSanctuarySimple} />
        <Route path="/hotel/adrere-amellal" component={AdrereAmellal} />
        <Route path="/hotel/taziry-ecolodge" component={TaziryEcolodge} />
        <Route path="/hotel/siwa-shali-resort" component={SiwaShaliResort} />
        <Route path="/hotel/solei-old-town" component={SoleiOldTown} />
        <Route path="/hotel/solei-old-town-heritage" component={SoleiOldTown} />
        <Route path="/hotel/solei-royal" component={SoleiRoyal} />
        <Route path="/hotel/talist-siwa" component={TalistSiwa} />
        <Route path="/hotel/azad-siwa-hotel" component={AzadSiwaHotel} />
        <Route path="/hotel/solei-desert-retreat" component={GhalietEcolodgeSpa} />
        <Route path="/hotel/solei-salt-caves" component={TaziryEcolodge} />
        <Route path="/hotel/the-g-hotel-seashell" component={TheGHotelSeashell} />
        <Route path="/hotel/vida-marina-resort-marassi" component={VidaMarinaResortMarassi} />
        <Route path="/hotel/al-alamein-hotel" component={AlAlameinHotel} />
        <Route path="/hotel/rixos-premium-alamein" component={RixosPremiumAlamein} />
        <Route path="/hotel/address-beach-resort-marassi" component={AddressBeachResortMarassi} />
        <Route path="/hotel/casa-cook-north-coast" component={CasaCookNorthCoast} />
        <Route path="/hotel/jaz-almaza-beach-resort" component={JazAlmazaBeachResort} />
        <Route path="/hotel/address-marassi-golf-resort" component={AddressMarassiGolfResort} />
        <Route path="/experiences" component={ExperiencesArchive} />
        <Route path="/experiences-new" component={NewExperiencesArchive} />
        <Route path="/experience/salt-lake-float-therapy" component={SaltLakeFloatTherapy} />
        <Route path="/salt-lake-float-therapy" component={SaltLakeFloatTherapy} />
        <Route path="/experience/sunset-sand-surfing" component={SunsetSandSurfing} />
        <Route path="/experience/cleopatra-spring-soak" component={CleopatraSpringRSoak} />
        <Route path="/experience/desert-breathwork-meditation" component={DesertBreathworkMeditation} />
        <Route path="/experience/sleeping-under-stars" component={SleepingUnderStars} />
        <Route path="/sleeping-under-stars" component={SleepingUnderStars} />
        <Route path="/experience/sunset-horseback-ride" component={SunsetHorsebackRide} />
        <Route path="/experience/desert-stargazing-experience" component={DesertStargazingExperience} />
        <Route path="/experience/flamingo-watching-experience" component={FlamingoWatchingExperience} />
        <Route path="/experience/traditional-sand-bath-healing" component={TraditionalSandBathHealing} />
        <Route path="/traditional-sand-bath-healing" component={TraditionalSandBathHealing} />
        <Route path="/experience/oracle-temple-pilgrimage" component={OracleTemplePilgrimage} />
        <Route path="/oracle-temple-pilgrimage" component={OracleTemplePilgrimage} />
        <Route path="/tours" component={ToursListing} />
        <Route path="/siwa-travel-tips" component={SiwaTravelTips} />
        <Route path="/north-coast-travel-tips" component={NorthCoastTravelTips} />
        <Route path="/siwa-faq" component={SiwaFAQ} />
        <Route path="/north-coast-faq" component={NorthCoastFAQ} />
        <Route path="/get-quote" component={GetQuote} />
        <Route path="/experience/premium/cleopatra-sacred-soak" component={PremiumExperienceSingle} />
        <Route path="/admin/login" component={AdminLogin} />
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route path="/admin/page-builder/:pageId" component={PageBuilderPage} />
        <Route path="/admin" component={AdminDashboard} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
