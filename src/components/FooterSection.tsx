const FooterSection = () => {
  return (
    <footer className="section-padding py-20 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-4 items-end">
        <div>
          <span className="font-display italic text-3xl text-foreground">Derik</span>
          <p className="text-label mt-3">Frisør · Horsens · Danmark</p>
        </div>

        <div className="md:text-center">
          <p className="text-label">Amaliegade 7, 8700 Horsens</p>
          <p className="text-label mt-2">+45 00 00 00 00</p>
          <p className="text-label mt-2">info@derikfrisor.dk</p>
        </div>

        <div className="md:text-right flex md:flex-col gap-4 md:gap-3">
          <a href="#" className="text-label hover:text-accent transition-colors duration-300">Instagram</a>
          <a href="#" className="text-label hover:text-accent transition-colors duration-300">Facebook</a>
          <a href="#" className="text-label hover:text-accent transition-colors duration-300">TikTok</a>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/20">
          Demo website concept created as a design example.
        </p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/20">
          ©2024 Derik Frisør. Alle rettigheder forbeholdes.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
