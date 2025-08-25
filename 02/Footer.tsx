import React, { useEffect, useState } from "react";
import { getIp } from "./getIP";

function Footer() {
  const [ip, setIp] = useState<string | null>(null);

  useEffect(() => {
    getIp().then(setIp);
  }, []);

  return <footer>{ip ? `Twój adres IP: ${ip}` : "Ładowanie..."}</footer>;
}

export default Footer;
