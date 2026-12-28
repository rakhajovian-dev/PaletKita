import { hexToOklch } from './color-convert';
const DB = `Putih:FFFFFF,Putih Gading:FFFFF0,Krem:F5EFD6,Putih Mutiara:F1EEE9,Abu Perak:C8CBCE,Abu Batu:8E9294,Abu Baja:6B7681,Abu Arang:3C4043,Hitam Arang:1C1C1E,Hitam:000000,
Merah Muda Pucat:FADADD,Merah Muda Permen:F6A5C0,Merah Muda Terang:FF4F9A,Fuchsia:D81B8C,Raspberi:B0225E,Mawar Kusam:BC8089,Anggur Merah:6E1436,
Merah Cabai:D7261E,Merah Delima:A4161A,Merah Marun:6B0F14,Merah Bata:A8452F,Koral:FF7F66,Salmon:F4A08C,Persik:FFCBA4,Terakota:C8694A,
Jingga Terang:FF7A00,Jeruk Keprok:F28C28,Jingga Karat:B5541C,Aprikot:FBB774,Tembaga:B87333,Karamel:A9713D,Cokelat Susu:8B5E3C,Cokelat Tua:4E2F1D,Cokelat Kopi:2F1E14,
Ambar:FFB300,Kuning Emas:E6B422,Kuning Mustar:C99A1C,Kuning Lemon:FFF44F,Kuning Mentega:FBE89A,Vanila:F3E5AB,Pasir:D9C29A,Khaki:B5A671,Cokelat Zaitun:6E5F1E,
Hijau Zaitun:808A2E,Hijau Zaitun Tua:4A5220,Hijau Limau:A6D608,Hijau Pucuk Daun:8BC34A,Hijau Pistachio:BCD9A0,
Hijau Daun:3E9B3A,Hijau Rumput:5CB338,Hijau Hutan:1F5C2E,Hijau Lumut:6B7F4A,Hijau Embun:D3E8D7,Hijau Sage:8FB39E,Hijau Sage Tua:5F7F6A,
Hijau Mint:98E2C0,Hijau Zamrud:12A570,Hijau Giok:4B7A66,Hijau Pinus:244A3F,Hijau Botol:0F4D36,Hijau Rimba Gelap:102822,
Toska Pucat:CFF1EC,Toska Terang:2FD6C3,Toska:14A89D,Toska Tua:0B6E6A,Hijau Laut Gelap:0A3D3F,Biru Kehijauan:2A7F8E,Biru Petrol:12505E,Sian:00C8F0,
Biru Es:DCEFF7,Biru Langit:87CEEB,Biru Muda Cerah:4FB3FF,Biru Baja:4A7FB0,Biru Denim:3A5F8A,Biru Abu:7C93A8,Biru Azure:1877F2,Biru Kobalt:1F4FC4,
Biru Royal:4169E1,Biru Safir:123C8C,Biru Dongker:14234B,Biru Tengah Malam:0E1230,Biru Periwinkle:A5B0F3,
Nila:4B3FBF,Nila Tua:2B1E6B,Lavender:D9D2F5,Lilac:B9A3E3,Ungu Ametis:8E5CD9,Ungu Elektrik:7C3AED,Ungu Anggur:5B2A6F,Ungu Terong:341539,Ungu Kusam:7E6B8F,Orkid:C869C9,Plum:8E3A72,Magenta:E600C8`;
const lab = (hex: string) => { const { l, c, h } = hexToOklch(hex); return [l, c * Math.cos(h * Math.PI / 180), c * Math.sin(h * Math.PI / 180)]; };
const NAMES = DB.split(',').map(x => { const [name, hex] = x.trim().split(':'); return { name, lab: lab('#' + hex) }; });
/** Nama deskriptif terdekat di OKLab (perkiraan, bukan nama resmi). */
export function colorName(hex: string) {
  const a = lab(hex);
  const dist = (b: number[]) => Math.hypot(...b.map((v, i) => v - a[i]));
  return NAMES.reduce((best, n) => dist(n.lab) < dist(best.lab) ? n : best).name;
}
