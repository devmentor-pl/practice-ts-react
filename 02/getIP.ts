export async function getIp(): Promise<string> {
    try {
      const res = await fetch("https://api.ipify.org?format=json");
  
      if (!res.ok) {
        throw new Error("Błąd pobierania IP");
      }
  
      const data = await res.json();
  
      return data.ip; 
    } catch (error) {
      console.error(error);
      return "Nie udało się pobrać IP";
    }
  }
  