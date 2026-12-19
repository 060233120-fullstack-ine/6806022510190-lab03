import type { Equipment } from "../types";
import { EquipmentRow } from "./EquipmentRow";

interface ListProps {
  items:Equipment[]
}
// รายการอุปกรณ์ทั้งหมด
//
// CP1
//   - เขียน interface ListProps ที่มี items: Equipment[]
//   - คืน <ul> ที่ใช้ items.map สร้าง <EquipmentRow> ทีละชิ้น ใส่ key={item.id}
export function EquipmentList({items}:ListProps) {
  return (
    <ul>
      {items.map((item) => (
        <EquipmentRow key={item.id} item={item} />
      ))}
    </ul>
  );
}
//
// CP2
//   - รับ onBorrow, onReturn, onRemove จาก App แล้วส่งต่อให้ EquipmentRow




