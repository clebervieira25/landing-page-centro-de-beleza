window.CentroBeleza = window.CentroBeleza || {};

window.CentroBeleza.setupWhatsappLinks = function setupWhatsappLinks() {
  const { siteConfig } = window.CentroBeleza;
  const message = encodeURIComponent(siteConfig.whatsappMessage);
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;

  ["heroWhatsapp", "footerWhatsapp", "floatingWhatsapp"].forEach((id) => {
    const link = document.getElementById(id);
    if (link) {
      link.href = whatsappUrl;
    }
  });
};
