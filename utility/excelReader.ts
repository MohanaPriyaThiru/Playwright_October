import XLSX from "xlsx";

export type dataRxed = {
  username: string;
  password: string;
};
export function reader() {
  const workbook = XLSX.readFile("testdata/utils.xlsx");
  const sheet = workbook.SheetNames[1];
  const worksheet = workbook.Sheets[sheet];
  const data: dataRxed[] = XLSX.utils.sheet_to_json(worksheet);
  return data;
}
