import React from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { OrganizationChart } from 'primereact/organizationchart';
import { path } from '../../practice';

const nodes = [
  {
    label: path[0],
    expanded: true,
    children: [
      { label: path[1], expanded: true, children: [{ label: path[2] }] },
    ],
  },
];
export function Flow({ onOpen }: { onOpen: () => void }) {
  return (
    <Card className="flow">
      <h3>Trilha atual</h3>
      <OrganizationChart value={nodes} nodeTemplate={node => node.label} />
      <Button
        label="Abrir missão"
        icon="pi pi-arrow-right"
        iconPos="right"
        onClick={onOpen}
      />
    </Card>
  );
}
