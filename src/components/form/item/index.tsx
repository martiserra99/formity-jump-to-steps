import { ColumnsView, type Columns } from "./columns";
import { DividerView, type Divider } from "./divider";
import { InputView, type Input } from "./input";
import { TextareaView, type Textarea } from "./textarea";
import { PasswordView, type Password } from "./password";
import { SelectView, type Select } from "./select";
import { SwitchView, type Switch } from "./switch";

export type Item =
  | Columns
  | Divider
  | Input
  | Textarea
  | Password
  | Select
  | Switch;

export function ItemView(item: Item) {
  switch (item.type) {
    case "columns": {
      return <ColumnsView {...item} />;
    }
    case "divider": {
      return <DividerView {...item} />;
    }
    case "input": {
      return <InputView {...item} />;
    }
    case "textarea": {
      return <TextareaView {...item} />;
    }
    case "password": {
      return <PasswordView {...item} />;
    }
    case "select": {
      return <SelectView {...item} />;
    }
    case "switch": {
      return <SwitchView {...item} />;
    }
  }
}
