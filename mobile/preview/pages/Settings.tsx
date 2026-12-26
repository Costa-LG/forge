import React from 'react';
import { Card } from 'primereact/card';
import { InputSwitch } from 'primereact/inputswitch';

export function Settings({
  show,
  onChange,
}: {
  show: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <Card>
      <div className="row">
        <label htmlFor="sketch">Exibir ilustração</label>
        <InputSwitch
          inputId="sketch"
          checked={show}
          onChange={e => onChange(e.value)}
        />
      </div>
    </Card>
  );
}
