// ที่เก็บข้อมูล (จาก Lab 2 ให้ไว้ ไม่ต้องแก้ ยกเว้นทำข้อเสริมของ CP4)
// สัปดาห์ 5 จะเปลี่ยนไฟล์นี้ไปดึงข้อมูลจาก API แทน ไฟล์อื่นไม่ต้องแก้ตาม
import type { Equipment } from "../types";

const STORAGE_KEY = "items";

// ข้อมูลชุดเดียวกับ public/data.json ของ Lab 1
const lab1Data = [
  { id: 1, name: "กล้อง", available: true },
  { id: 2, name: "โปรเจกเตอร์", available: false },
  { id: 3, name: "ไมโครโฟน", available: true },
  { id: 4, name: "ขาตั้งกล้อง", available: false },
];

// แปลงจากรูปแบบของ Lab 1 เป็น Equipment ของ Lab 2
// ชิ้นที่ถูกยืมอยู่แล้วให้ "อาจารย์" เป็นผู้ยืม
function fromLab1(row: { id: number; name: string; available: boolean }): Equipment {
  if (row.available) {
    return { id: row.id, name: row.name, status: "available" };
  }
  return { id: row.id, name: row.name, status: "borrowed", borrowedBy: "อาจารย์" };
}

// เก็บไว้ในหน่วยความจำ รีเฟรชหน้าแล้วกลับเป็นค่าเริ่มต้น (ตั้งใจ)
let saved: Equipment[] = lab1Data.map(fromLab1);

function isEquipment(value: unknown): value is Equipment {
  if (typeof value !== "object" || value === null) return false;
  if (!("id" in value) || !("name" in value) || !("status" in value)) return false;

  return (
    typeof value.id === "number" &&
    Number.isInteger(value.id) &&
    typeof value.name === "string" &&
    (value.status === "available" || value.status === "borrowed") &&
    (!("borrowedBy" in value) || typeof value.borrowedBy === "string")
  );
}

function isEquipmentList(value: unknown): value is Equipment[] {
  return Array.isArray(value) && value.every(isEquipment);
}

function loadStoredItems(): Equipment[] | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("ข้อมูลอุปกรณ์ใน localStorage ไม่ใช่ JSON ที่ถูกต้อง");
  }

  if (!isEquipmentList(parsed)) {
    throw new Error("ข้อมูลอุปกรณ์ใน localStorage มีรูปแบบไม่ถูกต้อง");
  }

  return parsed;
}

/** อ่านรายการอุปกรณ์ทั้งหมด (ได้ array ชุดใหม่ทุกครั้ง) */
export function loadItems(): Equipment[] {
  return [...(loadStoredItems() ?? saved)];
}

/** บันทึกรายการอุปกรณ์ทั้งชุด */
export function saveItems(items: readonly Equipment[]): void {
  saved = [...items];
}
