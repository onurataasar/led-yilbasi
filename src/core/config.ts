export interface Contestant {
  id: string;
  name: string;
  avatar: string; // Placeholder for now, can be a color or initial
}

export const CONTESTANTS: Contestant[] = [
  { id: "1", name: "Ahmet Yılmaz", avatar: "AY" },
  { id: "2", name: "Ayşe Demir", avatar: "AD" },
  { id: "3", name: "Mehmet Öz", avatar: "MÖ" },
  { id: "4", name: "Fatma Kaya", avatar: "FK" },
  { id: "5", name: "Ali Çelik", avatar: "AÇ" },
  { id: "6", name: "Zeynep Şahin", avatar: "ZŞ" },
  { id: "7", name: "Bilal Kılıç", avatar: "BK" },
  { id: "8", name: "Elif Yılmaz", avatar: "EY" },
  { id: "9", name: "Ahmet Kaya", avatar: "AK" },
  { id: "10", name: "Ayşe Kılıç", avatar: "AYK" },
  { id: "11", name: "Mehmet Yılmaz", avatar: "MY" },
  { id: "12", name: "Fatma Demir", avatar: "FD" },
  { id: "13", name: "Ali Çelik", avatar: "AC" },
  { id: "14", name: "Zeynep Şahin", avatar: "ZŞ" },
  { id: "15", name: "Temmuz Sahin", avatar: "TS" },
  { id: "16", name: "Fatma Sahin", avatar: "FS" },
];

// Giver ID -> Receiver ID
export const SECRET_MATCHES: Record<string, string> = {
  "1": "3",
  "2": "5",
  "3": "6",
  "4": "1",
  "5": "2",
  "6": "4",
};

// January 1st, 2026 00:00:00
export const REVEAL_DATE = new Date("2026-01-01T00:00:00");
