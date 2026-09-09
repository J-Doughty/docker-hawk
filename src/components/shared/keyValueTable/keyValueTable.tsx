import { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";

interface KeyValueItem {
  key: string;
  value: ReactNode;
}

interface KeyValueTableProps {
  items: KeyValueItem[];
}

function KeyValueTable({ items }: KeyValueTableProps) {
  const cellStyle = "px-2! align-top! border-none!";

  return (
    <TableContainer className="overflow-hidden rounded-lg">
      <Table className="rounded-lg px-2!">
        <TableBody>
          {items.map((item, index) => (
            <TableRow
              key={item.key}
              sx={(theme) => ({
                backgroundColor:
                  index % 2 === 0
                    ? alpha(theme.palette.primary.main, 0.12)
                    : alpha(theme.palette.primary.main, 0.2),
              })}
            >
              <TableCell className={`pl-4! ${cellStyle}`}>
                <Typography className="font-bold!">{item.key}:</Typography>
              </TableCell>

              <TableCell className={`w-100 pr-4! ${cellStyle}`}>
                <Typography className="break-all">{item.value}</Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default KeyValueTable;
