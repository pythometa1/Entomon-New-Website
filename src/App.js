import AOS from "aos";
import "aos/dist/aos.css";
import React, { useEffect } from "react";
import { Route, BrowserRouter as Router, Switch } from "react-router-dom";
import Ant from "./Pages/Ant";
import HowItsWork from "./Pages/HowItsWork";
import BedBug from "./Pages/BedBug";
import Client from "./Pages/Client";
import Cockroach from "./Pages/Cockroach";
import Contact from "./Pages/Contact";
import FAQSAntSpecifiLocation from "./Pages/FAQSAntSpecifiLocation";
import FAQSBedBugSpecifiLocation from "./Pages/FAQSBedBugSpecifiLocation";
import FAQSCockSpecifiLocation from "./Pages/FAQSCockSpecifiLocation";
import FAQSFlySpecifiLocation from "./Pages/FAQSFlySpecifiLocation";
import FAQSMosSpecifiLocation from "./Pages/FAQSMosSpecifiLocation";
import FAQSMouseSpecifiLocation from "./Pages/FAQSMouseSpecifiLocation";
import FAQSTermiteSpecificLocation from "./Pages/FAQSTermiteSpecificLocation";
import FAQSWoodBSpecifiLocation from "./Pages/FAQSWoodBSpecifiLocation";
import Fly from "./Pages/Fly";
import Footer from "./Pages/Footer";
import General from "./Pages/General";
import GlowingIcons from "./Pages/GlowingIcons";
import Header from "./Pages/Header";
import HomePage from "./Pages/HomePage";
import Mosquito from "./Pages/Mosquito";
import Mouse from "./Pages/Mouse";
import FAQSpecificLocationMumbai from "./Pages/Mumbai/FAQSpecificLocationMumbai";
import PestOptionsPage from "./Pages/PestOptionsPage";
import FAQSpecificLocationPune from "./Pages/Pune/FAQSpecificLocationPune";
import FAQsPune from "./Pages/Pune/FAQsPune";
import BanerPestControl from "./Pages/Pune/BanerPestControl";
import Sitemap from "./Pages/Sitemap";
import BookService from "./Pages/ServiceBook";
import Termite from "./Pages/Termite";
import Testimonial from "./Pages/Testimonial";
import ThankYou from "./Pages/ThankYou";
import Ticket from "./Pages/Ticket";


function App() {
  useEffect(() => {
    AOS.init({
      duration: 2000,
      delay: 400,
    });
  }, []);

  return (
    <div className="bg-gradient-to-br from-green-50  via-white to-green-100 min-h-[40vh] flex flex-col min-h-screen">
      <Router>
        <Header />
        
        <main className="flex-1">
          
          <Switch>
            <Route path="/contact" component={Contact} />
            <Route path="/thankYou" component={ThankYou} />
             <Route path="/ticket" component={Ticket} />
            <Route path="/" exact component={PestOptionsPage} />
            <Route path="/termite" component={Termite} />
            <Route path="/cockroach" component={Cockroach} />
            <Route path="/mosquito" component={Mosquito} />
            <Route path="/mouse" component={Mouse} />
            <Route path="/ant" component={Ant} />
            <Route path="/bedbug" component={BedBug} />
            <Route path="/sanitization" component={General} />
            <Route path="/fleafly" component={Fly} />
            <Route path="/pune/baner" component={BanerPestControl} />
            <Route path="/pune/:location" component={FAQSpecificLocationPune} />
            <Route path="/mumbai/:location" component={FAQSpecificLocationMumbai} />
            <Route path="/sitemap.xml" component={Sitemap} />
            <Route path="/ter/:location" component={FAQSTermiteSpecificLocation} />
            <Route path="/cock/:location" component={FAQSCockSpecifiLocation} />
            <Route path="/mos/:location" component={FAQSMosSpecifiLocation} />
            <Route path="/mousep/:location" component={FAQSMouseSpecifiLocation} />
            <Route path="/antp/:location" component={FAQSAntSpecifiLocation} />
            <Route path="/fly/:location" component={FAQSFlySpecifiLocation} />
            <Route
              path="/bedbugp/:location"
              component={FAQSBedBugSpecifiLocation}
            />
            <Route
              path="/woodborerp/:location"
              component={FAQSWoodBSpecifiLocation}
            />
          </Switch>
          <GlowingIcons />
          <Route
            render={({ location }) => {
              if (location.pathname === "/") {
                // Render the common components only on the home page
                return (
                  <>
                    <BookService />
                   
                    <HowItsWork />
                    <HomePage />
                    <Testimonial />
                    <Client />
                    <FAQsPune />        
                    <GlowingIcons />
                  </>
                );
              }
            }}
          />
        </main>
        <Footer />
      </Router>
      
    </div>
  );
}

export default App;
