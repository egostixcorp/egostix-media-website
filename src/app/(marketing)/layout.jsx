import Footer from "@/components/global/Footer";
import Header from "@/components/global/Header";
import React from "react";

const MarketingLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)] flex flex-col">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
};

export default MarketingLayout;
